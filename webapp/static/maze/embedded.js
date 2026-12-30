var w_=(async function(i={}){var e,t=i,n=typeof window=="object",s=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!o&&!s;if(o){let{createRequire:r}=await import("module");var h=r(import.meta.url)}var d=[],f="./this.program",m=(r,a)=>{throw a},x=import.meta.url,g="";function y(r){return t.locateFile?t.locateFile(r,g):g+r}var w,P;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var S=process.versions.node,v=S.split(".").slice(0,3);if(v=v[0]*1e4+v[1]*100+v[2].split("-")[0]*1,v<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+S+")");var I=h("fs");x.startsWith("file:")&&(g=h("path").dirname(h("url").fileURLToPath(x))+"/"),P=a=>{a=q(a)?new URL(a):a;var c=I.readFileSync(a);return T(Buffer.isBuffer(c)),c},w=async(a,c=!0)=>{a=q(a)?new URL(a):a;var u=I.readFileSync(a,c?void 0:"utf8");return T(c?Buffer.isBuffer(u):typeof u=="string"),u},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(a,c)=>{throw process.exitCode=a,c}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||s){try{g=new URL(".",x).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");s&&(P=r=>{var a=new XMLHttpRequest;return a.open("GET",r,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),w=async r=>{if(q(r))return new Promise((c,u)=>{var p=new XMLHttpRequest;p.open("GET",r,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){c(p.response);return}u(p.status)},p.onerror=u,p.send(null)});var a=await fetch(r,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var k=console.log.bind(console),L=console.error.bind(console);T(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var O;typeof WebAssembly!="object"&&L("no native wasm support detected");var D=!1,M;function T(r,a){r||be("Assertion failed"+(a?": "+a:""))}var q=r=>r.startsWith("file://");function z(){var r=$l();T((r&3)==0),r==0&&(r+=4),Ue[r>>2]=34821223,Ue[r+4>>2]=2310721022,Ue[0]=1668509029}function Z(){if(!D){var r=$l();r==0&&(r+=4);var a=Ue[r>>2],c=Ue[r+4>>2];(a!=34821223||c!=2310721022)&&be(`Stack overflow! Stack cookie has been overwritten at ${_e(r)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${_e(c)} ${_e(a)}`),Ue[0]!=1668509029&&be("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class U extends Error{}class X extends U{}class te extends U{constructor(a){super(a),this.excPtr=a;let c=$h(a);this.name=c[0],this.message=c[1]}}var ie=!0;(()=>{var r=new Int16Array(1),a=new Int8Array(r.buffer);if(r[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function ue(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,set(){be(`Attempt to set \`Module.${r}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function Q(r){return()=>T(!1,`call to '${r}' via reference taken before Wasm module initialization`)}function pe(r){Object.getOwnPropertyDescriptor(t,r)&&be(`\`Module.${r}\` was supplied but \`${r}\` not included in INCOMING_MODULE_JS_API`)}function se(r){return r==="FS_createPath"||r==="FS_createDataFile"||r==="FS_createPreloadedFile"||r==="FS_unlink"||r==="addRunDependency"||r==="FS_createLazyFile"||r==="FS_createDevice"||r==="removeRunDependency"}function me(r,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,r)&&Object.defineProperty(globalThis,r,{configurable:!0,get(){a()}})}function Fe(r,a){me(r,()=>{Re(`\`${r}\` is not longer defined by emscripten. ${a}`)})}Fe("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Fe("asm","Please use wasmExports instead");function Ge(r){me(r,()=>{var a=`\`${r}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,c=r;c.startsWith("_")||(c="$"+r),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${c}')`,se(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Re(a)}),lt(r)}function lt(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,get(){var a=`'${r}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;se(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),be(a)}})}var de,De,Oe,Be,we,Ye,Rt,ge,Ue,Lt,ct,Ct,Bt,en=!1;function Ft(){var r=Oe.buffer;Be=new Int8Array(r),Ye=new Int16Array(r),we=new Uint8Array(r),Rt=new Uint16Array(r),ge=new Int32Array(r),Ue=new Uint32Array(r),Lt=new Float32Array(r),ct=new Float64Array(r),Ct=new BigInt64Array(r),Bt=new BigUint64Array(r)}T(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function bn(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)B(t.preRun.shift());ue("preRun"),oe(ze)}function Jt(){T(!en),en=!0,Z(),!t.noFSInit&&!b.initialized&&b.init(),ne.init(),Ji.__wasm_call_ctors(),b.ignorePermissions=!1}function gn(){if(Z(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ae(t.postRun.shift());ue("postRun"),oe(le)}var Xt=0,tn=null,V={},$t=null;function Pt(r){Xt++,t.monitorRunDependencies?.(Xt),r?(T(!V[r]),V[r]=1,$t===null&&typeof setInterval<"u"&&($t=setInterval(()=>{if(D){clearInterval($t),$t=null;return}var a=!1;for(var c in V)a||(a=!0,L("still waiting on run dependencies:")),L(`dependency: ${c}`);a&&L("(end of list)")},1e4))):L("warning: run dependency added without ID")}function At(r){if(Xt--,t.monitorRunDependencies?.(Xt),r?(T(V[r]),delete V[r]):L("warning: run dependency removed without ID"),Xt==0&&($t!==null&&(clearInterval($t),$t=null),tn)){var a=tn;tn=null,a()}}function be(r){t.onAbort?.(r),r="Aborted("+r+")",L(r),D=!0;var a=new WebAssembly.RuntimeError(r);throw De?.(a),a}function yt(r,a){return(...c)=>{T(en,`native function \`${r}\` called before runtime initialization`);var u=Ji[r];return T(u,`exported native function \`${r}\` not found`),T(c.length<=a,`native function \`${r}\` called with ${c.length} args but expects ${a}`),u(...c)}}var qe;function tt(){return t.locateFile?y("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function F(r){if(r==qe&&O)return new Uint8Array(O);if(P)return P(r);throw"both async and sync fetching of the wasm failed"}async function R(r){if(!O)try{var a=await w(r);return new Uint8Array(a)}catch{}return F(r)}async function ee(r,a){try{var c=await R(r),u=await WebAssembly.instantiate(c,a);return u}catch(p){L(`failed to asynchronously prepare wasm: ${p}`),q(qe)&&L(`warning: Loading from a file URI (${qe}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),be(p)}}async function xe(r,a,c){if(!r&&typeof WebAssembly.instantiateStreaming=="function"&&!q(a)&&!o)try{var u=fetch(a,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(u,c);return p}catch(_){L(`wasm streaming compile failed: ${_}`),L("falling back to ArrayBuffer instantiation")}return ee(a,c)}function fe(){return{env:ru,wasi_snapshot_preview1:ru}}async function Ee(){function r(E,A){return Ji=E.exports,Oe=Ji.memory,T(Oe,"memory not found in wasm exports"),Ft(),va=Ji.__indirect_function_table,T(va,"table not found in wasm exports"),Am(Ji),At("wasm-instantiate"),Ji}Pt("wasm-instantiate");var a=t;function c(E){return T(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,r(E.instance)}var u=fe();if(t.instantiateWasm)return new Promise((E,A)=>{try{t.instantiateWasm(u,(N,W)=>{E(r(N,W))})}catch(N){L(`Module.instantiateWasm callback failed with error: ${N}`),A(N)}});qe??=tt();var p=await xe(O,qe,u),_=c(p);return _}class Ce{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var oe=r=>{for(;r.length>0;)r.shift()(t)},le=[],Ae=r=>le.push(r),ze=[],B=r=>ze.push(r),ae=!0,_e=r=>(T(typeof r=="number"),r>>>=0,"0x"+r.toString(16).padStart(8,"0")),$=r=>jh(r),Y=()=>eu(),Re=r=>{Re.shown||={},Re.shown[r]||(Re.shown[r]=1,o&&(r="warning: "+r),L(r))},Ze=typeof TextDecoder<"u"?new TextDecoder:void 0,ve=(r,a=0,c=NaN)=>{for(var u=a+c,p=a;r[p]&&!(p>=u);)++p;if(p-a>16&&r.buffer&&Ze)return Ze.decode(r.subarray(a,p));for(var _="";a<p;){var E=r[a++];if(!(E&128)){_+=String.fromCharCode(E);continue}var A=r[a++]&63;if((E&224)==192){_+=String.fromCharCode((E&31)<<6|A);continue}var N=r[a++]&63;if((E&240)==224?E=(E&15)<<12|A<<6|N:((E&248)!=240&&Re("Invalid UTF-8 leading byte "+_e(E)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),E=(E&7)<<18|A<<12|N<<6|r[a++]&63),E<65536)_+=String.fromCharCode(E);else{var W=E-65536;_+=String.fromCharCode(55296|W>>10,56320|W&1023)}}return _},Ke=(r,a)=>(T(typeof r=="number",`UTF8ToString expects a number (got ${typeof r})`),r?ve(we,r,a):""),We=(r,a,c,u)=>be(`Assertion failed: ${Ke(r)}, at: `+[a?Ke(a):"unknown filename",c,u?Ke(u):"unknown function"]),Te=[],rt=0,Ht=r=>{var a=new fr(r);return a.get_caught()||(a.set_caught(!0),rt--),a.set_rethrown(!1),Te.push(a),wa(r),iu(r)},wn=()=>{if(!Te.length)return 0;var r=Te[Te.length-1];return wa(r.excPtr),r.excPtr},Dn=0,ts=()=>{Se(0,0),T(Te.length>0);var r=Te.pop();ql(r.excPtr),Dn=0};class fr{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){Ue[this.ptr+4>>2]=a}get_type(){return Ue[this.ptr+4>>2]}set_destructor(a){Ue[this.ptr+8>>2]=a}get_destructor(){return Ue[this.ptr+8>>2]}set_caught(a){a=a?1:0,Be[this.ptr+12]=a}get_caught(){return Be[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,Be[this.ptr+13]=a}get_rethrown(){return Be[this.ptr+13]!=0}init(a,c){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(c)}set_adjusted_ptr(a){Ue[this.ptr+16>>2]=a}get_adjusted_ptr(){return Ue[this.ptr+16>>2]}}var Xi=r=>Jh(r),pr=r=>{var a=Dn?.excPtr;if(!a)return Xi(0),0;var c=new fr(a);c.set_adjusted_ptr(a);var u=c.get_type();if(!u)return Xi(0),a;for(var p of r){if(p===0||p===u)break;var _=c.ptr+16;if(nu(p,u,_))return Xi(p),a}return Xi(u),a},mi=()=>pr([]),ns=r=>pr([r]),aa=(r,a)=>pr([r,a]),is=()=>{var r=Te.pop();r||be("no exception to throw");var a=r.excPtr;throw r.get_rethrown()||(Te.push(r),r.set_rethrown(!0),r.set_caught(!1),rt++),Dn=new te(a),Dn},mr=r=>{if(r){var a=new fr(r);Te.push(a),a.set_rethrown(!0),is()}},oa=(r,a,c)=>{var u=new fr(r);throw u.init(a,c),Dn=new te(r),rt++,Dn},la=()=>rt,$i=r=>{throw Dn||(Dn=new te(r)),Dn},wt={isAbs:r=>r.charAt(0)==="/",splitPath:r=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(r).slice(1)},normalizeArray:(r,a)=>{for(var c=0,u=r.length-1;u>=0;u--){var p=r[u];p==="."?r.splice(u,1):p===".."?(r.splice(u,1),c++):c&&(r.splice(u,1),c--)}if(a)for(;c;c--)r.unshift("..");return r},normalize:r=>{var a=wt.isAbs(r),c=r.slice(-1)==="/";return r=wt.normalizeArray(r.split("/").filter(u=>!!u),!a).join("/"),!r&&!a&&(r="."),r&&c&&(r+="/"),(a?"/":"")+r},dirname:r=>{var a=wt.splitPath(r),c=a[0],u=a[1];return!c&&!u?".":(u&&(u=u.slice(0,-1)),c+u)},basename:r=>r&&r.match(/([^\/]+|\/)\/*$/)[1],join:(...r)=>wt.normalize(r.join("/")),join2:(r,a)=>wt.normalize(r+"/"+a)},ca=()=>{if(o){var r=h("crypto");return a=>r.randomFillSync(a)}return a=>crypto.getRandomValues(a)},rs=r=>{(rs=ca())(r)},Ci={resolve:(...r)=>{for(var a="",c=!1,u=r.length-1;u>=-1&&!c;u--){var p=u>=0?r[u]:b.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";a=p+"/"+a,c=wt.isAbs(p)}return a=wt.normalizeArray(a.split("/").filter(_=>!!_),!c).join("/"),(c?"/":"")+a||"."},relative:(r,a)=>{r=Ci.resolve(r).slice(1),a=Ci.resolve(a).slice(1);function c(W){for(var K=0;K<W.length&&W[K]==="";K++);for(var re=W.length-1;re>=0&&W[re]==="";re--);return K>re?[]:W.slice(K,re-K+1)}for(var u=c(r.split("/")),p=c(a.split("/")),_=Math.min(u.length,p.length),E=_,A=0;A<_;A++)if(u[A]!==p[A]){E=A;break}for(var N=[],A=E;A<u.length;A++)N.push("..");return N=N.concat(p.slice(E)),N.join("/")}},ss=[],Pi=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.charCodeAt(c);u<=127?a++:u<=2047?a+=2:u>=55296&&u<=57343?(a+=4,++c):a+=3}return a},as=(r,a,c,u)=>{if(T(typeof r=="string",`stringToUTF8Array expects a string (got ${typeof r})`),!(u>0))return 0;for(var p=c,_=c+u-1,E=0;E<r.length;++E){var A=r.codePointAt(E);if(A<=127){if(c>=_)break;a[c++]=A}else if(A<=2047){if(c+1>=_)break;a[c++]=192|A>>6,a[c++]=128|A&63}else if(A<=65535){if(c+2>=_)break;a[c++]=224|A>>12,a[c++]=128|A>>6&63,a[c++]=128|A&63}else{if(c+3>=_)break;A>1114111&&Re("Invalid Unicode code point "+_e(A)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[c++]=240|A>>18,a[c++]=128|A>>12&63,a[c++]=128|A>>6&63,a[c++]=128|A&63,E++}}return a[c]=0,c-p},C=(r,a,c)=>{var u=c>0?c:Pi(r)+1,p=new Array(u),_=as(r,p,0,p.length);return a&&(p.length=_),p},G=()=>{if(!ss.length){var r=null;if(o){var a=256,c=Buffer.alloc(a),u=0,p=process.stdin.fd;try{u=I.readSync(p,c,0,a)}catch(_){if(_.toString().includes("EOF"))u=0;else throw _}u>0&&(r=c.slice(0,u).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(r=window.prompt("Input: "),r!==null&&(r+=`
`));if(!r)return null;ss=C(r,!0)}return ss.shift()},ne={ttys:[],init(){},shutdown(){},register(r,a){ne.ttys[r]={input:[],output:[],ops:a},b.registerDevice(r,ne.stream_ops)},stream_ops:{open(r){var a=ne.ttys[r.node.rdev];if(!a)throw new b.ErrnoError(43);r.tty=a,r.seekable=!1},close(r){r.tty.ops.fsync(r.tty)},fsync(r){r.tty.ops.fsync(r.tty)},read(r,a,c,u,p){if(!r.tty||!r.tty.ops.get_char)throw new b.ErrnoError(60);for(var _=0,E=0;E<u;E++){var A;try{A=r.tty.ops.get_char(r.tty)}catch{throw new b.ErrnoError(29)}if(A===void 0&&_===0)throw new b.ErrnoError(6);if(A==null)break;_++,a[c+E]=A}return _&&(r.node.atime=Date.now()),_},write(r,a,c,u,p){if(!r.tty||!r.tty.ops.put_char)throw new b.ErrnoError(60);try{for(var _=0;_<u;_++)r.tty.ops.put_char(r.tty,a[c+_])}catch{throw new b.ErrnoError(29)}return u&&(r.node.mtime=r.node.ctime=Date.now()),_}},default_tty_ops:{get_char(r){return G()},put_char(r,a){a===null||a===10?(k(ve(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(k(ve(r.output)),r.output=[])},ioctl_tcgets(r){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(r,a,c){return 0},ioctl_tiocgwinsz(r){return[24,80]}},default_tty1_ops:{put_char(r,a){a===null||a===10?(L(ve(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(L(ve(r.output)),r.output=[])}}},j=r=>{be("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},H={ops_table:null,mount(r){return H.createNode(null,"/",16895,0)},createNode(r,a,c,u){if(b.isBlkdev(c)||b.isFIFO(c))throw new b.ErrnoError(63);H.ops_table||={dir:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr,lookup:H.node_ops.lookup,mknod:H.node_ops.mknod,rename:H.node_ops.rename,unlink:H.node_ops.unlink,rmdir:H.node_ops.rmdir,readdir:H.node_ops.readdir,symlink:H.node_ops.symlink},stream:{llseek:H.stream_ops.llseek}},file:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr},stream:{llseek:H.stream_ops.llseek,read:H.stream_ops.read,write:H.stream_ops.write,mmap:H.stream_ops.mmap,msync:H.stream_ops.msync}},link:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr,readlink:H.node_ops.readlink},stream:{}},chrdev:{node:{getattr:H.node_ops.getattr,setattr:H.node_ops.setattr},stream:b.chrdev_stream_ops}};var p=b.createNode(r,a,c,u);return b.isDir(p.mode)?(p.node_ops=H.ops_table.dir.node,p.stream_ops=H.ops_table.dir.stream,p.contents={}):b.isFile(p.mode)?(p.node_ops=H.ops_table.file.node,p.stream_ops=H.ops_table.file.stream,p.usedBytes=0,p.contents=null):b.isLink(p.mode)?(p.node_ops=H.ops_table.link.node,p.stream_ops=H.ops_table.link.stream):b.isChrdev(p.mode)&&(p.node_ops=H.ops_table.chrdev.node,p.stream_ops=H.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),r&&(r.contents[a]=p,r.atime=r.mtime=r.ctime=p.atime),p},getFileDataAsTypedArray(r){return r.contents?r.contents.subarray?r.contents.subarray(0,r.usedBytes):new Uint8Array(r.contents):new Uint8Array(0)},expandFileStorage(r,a){var c=r.contents?r.contents.length:0;if(!(c>=a)){var u=1024*1024;a=Math.max(a,c*(c<u?2:1.125)>>>0),c!=0&&(a=Math.max(a,256));var p=r.contents;r.contents=new Uint8Array(a),r.usedBytes>0&&r.contents.set(p.subarray(0,r.usedBytes),0)}},resizeFileStorage(r,a){if(r.usedBytes!=a)if(a==0)r.contents=null,r.usedBytes=0;else{var c=r.contents;r.contents=new Uint8Array(a),c&&r.contents.set(c.subarray(0,Math.min(a,r.usedBytes))),r.usedBytes=a}},node_ops:{getattr(r){var a={};return a.dev=b.isChrdev(r.mode)?r.id:1,a.ino=r.id,a.mode=r.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=r.rdev,b.isDir(r.mode)?a.size=4096:b.isFile(r.mode)?a.size=r.usedBytes:b.isLink(r.mode)?a.size=r.link.length:a.size=0,a.atime=new Date(r.atime),a.mtime=new Date(r.mtime),a.ctime=new Date(r.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(r,a){for(let c of["mode","atime","mtime","ctime"])a[c]!=null&&(r[c]=a[c]);a.size!==void 0&&H.resizeFileStorage(r,a.size)},lookup(r,a){throw new b.ErrnoError(44)},mknod(r,a,c,u){return H.createNode(r,a,c,u)},rename(r,a,c){var u;try{u=b.lookupNode(a,c)}catch{}if(u){if(b.isDir(r.mode))for(var p in u.contents)throw new b.ErrnoError(55);b.hashRemoveNode(u)}delete r.parent.contents[r.name],a.contents[c]=r,r.name=c,a.ctime=a.mtime=r.parent.ctime=r.parent.mtime=Date.now()},unlink(r,a){delete r.contents[a],r.ctime=r.mtime=Date.now()},rmdir(r,a){var c=b.lookupNode(r,a);for(var u in c.contents)throw new b.ErrnoError(55);delete r.contents[a],r.ctime=r.mtime=Date.now()},readdir(r){return[".","..",...Object.keys(r.contents)]},symlink(r,a,c){var u=H.createNode(r,a,41471,0);return u.link=c,u},readlink(r){if(!b.isLink(r.mode))throw new b.ErrnoError(28);return r.link}},stream_ops:{read(r,a,c,u,p){var _=r.node.contents;if(p>=r.node.usedBytes)return 0;var E=Math.min(r.node.usedBytes-p,u);if(T(E>=0),E>8&&_.subarray)a.set(_.subarray(p,p+E),c);else for(var A=0;A<E;A++)a[c+A]=_[p+A];return E},write(r,a,c,u,p,_){if(T(!(a instanceof ArrayBuffer)),a.buffer===Be.buffer&&(_=!1),!u)return 0;var E=r.node;if(E.mtime=E.ctime=Date.now(),a.subarray&&(!E.contents||E.contents.subarray)){if(_)return T(p===0,"canOwn must imply no weird position inside the file"),E.contents=a.subarray(c,c+u),E.usedBytes=u,u;if(E.usedBytes===0&&p===0)return E.contents=a.slice(c,c+u),E.usedBytes=u,u;if(p+u<=E.usedBytes)return E.contents.set(a.subarray(c,c+u),p),u}if(H.expandFileStorage(E,p+u),E.contents.subarray&&a.subarray)E.contents.set(a.subarray(c,c+u),p);else for(var A=0;A<u;A++)E.contents[p+A]=a[c+A];return E.usedBytes=Math.max(E.usedBytes,p+u),u},llseek(r,a,c){var u=a;if(c===1?u+=r.position:c===2&&b.isFile(r.node.mode)&&(u+=r.node.usedBytes),u<0)throw new b.ErrnoError(28);return u},mmap(r,a,c,u,p){if(!b.isFile(r.node.mode))throw new b.ErrnoError(43);var _,E,A=r.node.contents;if(!(p&2)&&A&&A.buffer===Be.buffer)E=!1,_=A.byteOffset;else{if(E=!0,_=j(a),!_)throw new b.ErrnoError(48);A&&((c>0||c+a<A.length)&&(A.subarray?A=A.subarray(c,c+a):A=Array.prototype.slice.call(A,c,c+a)),Be.set(A,_))}return{ptr:_,allocated:E}},msync(r,a,c,u,p){return H.stream_ops.write(r,a,0,u,c,!1),0}}},Pe=async r=>{var a=await w(r);return T(a,`Loading data file "${r}" failed (no arrayBuffer).`),new Uint8Array(a)},He=(...r)=>b.createDataFile(...r),Ie=r=>{for(var a=r;;){if(!V[r])return r;r=a+Math.random()}},Le=[],Xe=(r,a,c,u)=>{typeof Browser<"u"&&Browser.init();var p=!1;return Le.forEach(_=>{p||_.canHandle(a)&&(_.handle(r,a,c,u),p=!0)}),p},je=(r,a,c,u,p,_,E,A,N,W)=>{var K=a?Ci.resolve(wt.join2(r,a)):r,re=Ie(`cp ${K}`);function ce(he){function ye($e){W?.(),A||He(r,a,$e,u,p,N),_?.(),At(re)}Xe(he,K,ye,()=>{E?.(),At(re)})||ye(he)}Pt(re),typeof c=="string"?Pe(c).then(ce,E):ce(c)},ft=r=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=a[r];if(typeof c>"u")throw new Error(`Unknown file open mode: ${r}`);return c},Ve=(r,a)=>{var c=0;return r&&(c|=365),a&&(c|=146),c},ht=r=>Ke(Zh(r)),kt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},b={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(r){super(en?ht(r):""),this.errno=r;for(var a in kt)if(kt[a]===r){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(r){this.node=r}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(r){this.shared.flags=r}get position(){return this.shared.position}set position(r){this.shared.position=r}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(r,a,c,u){r||(r=this),this.parent=r,this.mount=r.mount,this.id=b.nextInode++,this.name=a,this.mode=c,this.rdev=u,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(r){r?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(r){r?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return b.isDir(this.mode)}get isDevice(){return b.isChrdev(this.mode)}},lookupPath(r,a={}){if(!r)throw new b.ErrnoError(44);a.follow_mount??=!0,wt.isAbs(r)||(r=b.cwd()+"/"+r);e:for(var c=0;c<40;c++){for(var u=r.split("/").filter(W=>!!W),p=b.root,_="/",E=0;E<u.length;E++){var A=E===u.length-1;if(A&&a.parent)break;if(u[E]!=="."){if(u[E]===".."){if(_=wt.dirname(_),b.isRoot(p)){r=_+"/"+u.slice(E+1).join("/");continue e}else p=p.parent;continue}_=wt.join2(_,u[E]);try{p=b.lookupNode(p,u[E])}catch(W){if(W?.errno===44&&A&&a.noent_okay)return{path:_};throw W}if(b.isMountpoint(p)&&(!A||a.follow_mount)&&(p=p.mounted.root),b.isLink(p.mode)&&(!A||a.follow)){if(!p.node_ops.readlink)throw new b.ErrnoError(52);var N=p.node_ops.readlink(p);wt.isAbs(N)||(N=wt.dirname(_)+"/"+N),r=N+"/"+u.slice(E+1).join("/");continue e}}}return{path:_,node:p}}throw new b.ErrnoError(32)},getPath(r){for(var a;;){if(b.isRoot(r)){var c=r.mount.mountpoint;return a?c[c.length-1]!=="/"?`${c}/${a}`:c+a:c}a=a?`${r.name}/${a}`:r.name,r=r.parent}},hashName(r,a){for(var c=0,u=0;u<a.length;u++)c=(c<<5)-c+a.charCodeAt(u)|0;return(r+c>>>0)%b.nameTable.length},hashAddNode(r){var a=b.hashName(r.parent.id,r.name);r.name_next=b.nameTable[a],b.nameTable[a]=r},hashRemoveNode(r){var a=b.hashName(r.parent.id,r.name);if(b.nameTable[a]===r)b.nameTable[a]=r.name_next;else for(var c=b.nameTable[a];c;){if(c.name_next===r){c.name_next=r.name_next;break}c=c.name_next}},lookupNode(r,a){var c=b.mayLookup(r);if(c)throw new b.ErrnoError(c);for(var u=b.hashName(r.id,a),p=b.nameTable[u];p;p=p.name_next){var _=p.name;if(p.parent.id===r.id&&_===a)return p}return b.lookup(r,a)},createNode(r,a,c,u){T(typeof r=="object");var p=new b.FSNode(r,a,c,u);return b.hashAddNode(p),p},destroyNode(r){b.hashRemoveNode(r)},isRoot(r){return r===r.parent},isMountpoint(r){return!!r.mounted},isFile(r){return(r&61440)===32768},isDir(r){return(r&61440)===16384},isLink(r){return(r&61440)===40960},isChrdev(r){return(r&61440)===8192},isBlkdev(r){return(r&61440)===24576},isFIFO(r){return(r&61440)===4096},isSocket(r){return(r&49152)===49152},flagsToPermissionString(r){var a=["r","w","rw"][r&3];return r&512&&(a+="w"),a},nodePermissions(r,a){return b.ignorePermissions?0:a.includes("r")&&!(r.mode&292)||a.includes("w")&&!(r.mode&146)||a.includes("x")&&!(r.mode&73)?2:0},mayLookup(r){if(!b.isDir(r.mode))return 54;var a=b.nodePermissions(r,"x");return a||(r.node_ops.lookup?0:2)},mayCreate(r,a){if(!b.isDir(r.mode))return 54;try{var c=b.lookupNode(r,a);return 20}catch{}return b.nodePermissions(r,"wx")},mayDelete(r,a,c){var u;try{u=b.lookupNode(r,a)}catch(_){return _.errno}var p=b.nodePermissions(r,"wx");if(p)return p;if(c){if(!b.isDir(u.mode))return 54;if(b.isRoot(u)||b.getPath(u)===b.cwd())return 10}else if(b.isDir(u.mode))return 31;return 0},mayOpen(r,a){return r?b.isLink(r.mode)?32:b.isDir(r.mode)&&(b.flagsToPermissionString(a)!=="r"||a&576)?31:b.nodePermissions(r,b.flagsToPermissionString(a)):44},checkOpExists(r,a){if(!r)throw new b.ErrnoError(a);return r},MAX_OPEN_FDS:4096,nextfd(){for(var r=0;r<=b.MAX_OPEN_FDS;r++)if(!b.streams[r])return r;throw new b.ErrnoError(33)},getStreamChecked(r){var a=b.getStream(r);if(!a)throw new b.ErrnoError(8);return a},getStream:r=>b.streams[r],createStream(r,a=-1){return T(a>=-1),r=Object.assign(new b.FSStream,r),a==-1&&(a=b.nextfd()),r.fd=a,b.streams[a]=r,r},closeStream(r){b.streams[r]=null},dupStream(r,a=-1){var c=b.createStream(r,a);return c.stream_ops?.dup?.(c),c},doSetAttr(r,a,c){var u=r?.stream_ops.setattr,p=u?r:a;u??=a.node_ops.setattr,b.checkOpExists(u,63),u(p,c)},chrdev_stream_ops:{open(r){var a=b.getDevice(r.node.rdev);r.stream_ops=a.stream_ops,r.stream_ops.open?.(r)},llseek(){throw new b.ErrnoError(70)}},major:r=>r>>8,minor:r=>r&255,makedev:(r,a)=>r<<8|a,registerDevice(r,a){b.devices[r]={stream_ops:a}},getDevice:r=>b.devices[r],getMounts(r){for(var a=[],c=[r];c.length;){var u=c.pop();a.push(u),c.push(...u.mounts)}return a},syncfs(r,a){typeof r=="function"&&(a=r,r=!1),b.syncFSRequests++,b.syncFSRequests>1&&L(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=b.getMounts(b.root.mount),u=0;function p(E){return T(b.syncFSRequests>0),b.syncFSRequests--,a(E)}function _(E){if(E)return _.errored?void 0:(_.errored=!0,p(E));++u>=c.length&&p(null)}c.forEach(E=>{if(!E.type.syncfs)return _(null);E.type.syncfs(E,r,_)})},mount(r,a,c){if(typeof r=="string")throw r;var u=c==="/",p=!c,_;if(u&&b.root)throw new b.ErrnoError(10);if(!u&&!p){var E=b.lookupPath(c,{follow_mount:!1});if(c=E.path,_=E.node,b.isMountpoint(_))throw new b.ErrnoError(10);if(!b.isDir(_.mode))throw new b.ErrnoError(54)}var A={type:r,opts:a,mountpoint:c,mounts:[]},N=r.mount(A);return N.mount=A,A.root=N,u?b.root=N:_&&(_.mounted=A,_.mount&&_.mount.mounts.push(A)),N},unmount(r){var a=b.lookupPath(r,{follow_mount:!1});if(!b.isMountpoint(a.node))throw new b.ErrnoError(28);var c=a.node,u=c.mounted,p=b.getMounts(u);Object.keys(b.nameTable).forEach(E=>{for(var A=b.nameTable[E];A;){var N=A.name_next;p.includes(A.mount)&&b.destroyNode(A),A=N}}),c.mounted=null;var _=c.mount.mounts.indexOf(u);T(_!==-1),c.mount.mounts.splice(_,1)},lookup(r,a){return r.node_ops.lookup(r,a)},mknod(r,a,c){var u=b.lookupPath(r,{parent:!0}),p=u.node,_=wt.basename(r);if(!_)throw new b.ErrnoError(28);if(_==="."||_==="..")throw new b.ErrnoError(20);var E=b.mayCreate(p,_);if(E)throw new b.ErrnoError(E);if(!p.node_ops.mknod)throw new b.ErrnoError(63);return p.node_ops.mknod(p,_,a,c)},statfs(r){return b.statfsNode(b.lookupPath(r,{follow:!0}).node)},statfsStream(r){return b.statfsNode(r.node)},statfsNode(r){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:b.nextInode,ffree:b.nextInode-1,fsid:42,flags:2,namelen:255};return r.node_ops.statfs&&Object.assign(a,r.node_ops.statfs(r.mount.opts.root)),a},create(r,a=438){return a&=4095,a|=32768,b.mknod(r,a,0)},mkdir(r,a=511){return a&=1023,a|=16384,b.mknod(r,a,0)},mkdirTree(r,a){var c=r.split("/"),u="";for(var p of c)if(p){(u||wt.isAbs(r))&&(u+="/"),u+=p;try{b.mkdir(u,a)}catch(_){if(_.errno!=20)throw _}}},mkdev(r,a,c){return typeof c>"u"&&(c=a,a=438),a|=8192,b.mknod(r,a,c)},symlink(r,a){if(!Ci.resolve(r))throw new b.ErrnoError(44);var c=b.lookupPath(a,{parent:!0}),u=c.node;if(!u)throw new b.ErrnoError(44);var p=wt.basename(a),_=b.mayCreate(u,p);if(_)throw new b.ErrnoError(_);if(!u.node_ops.symlink)throw new b.ErrnoError(63);return u.node_ops.symlink(u,p,r)},rename(r,a){var c=wt.dirname(r),u=wt.dirname(a),p=wt.basename(r),_=wt.basename(a),E,A,N;if(E=b.lookupPath(r,{parent:!0}),A=E.node,E=b.lookupPath(a,{parent:!0}),N=E.node,!A||!N)throw new b.ErrnoError(44);if(A.mount!==N.mount)throw new b.ErrnoError(75);var W=b.lookupNode(A,p),K=Ci.relative(r,u);if(K.charAt(0)!==".")throw new b.ErrnoError(28);if(K=Ci.relative(a,c),K.charAt(0)!==".")throw new b.ErrnoError(55);var re;try{re=b.lookupNode(N,_)}catch{}if(W!==re){var ce=b.isDir(W.mode),he=b.mayDelete(A,p,ce);if(he)throw new b.ErrnoError(he);if(he=re?b.mayDelete(N,_,ce):b.mayCreate(N,_),he)throw new b.ErrnoError(he);if(!A.node_ops.rename)throw new b.ErrnoError(63);if(b.isMountpoint(W)||re&&b.isMountpoint(re))throw new b.ErrnoError(10);if(N!==A&&(he=b.nodePermissions(A,"w"),he))throw new b.ErrnoError(he);b.hashRemoveNode(W);try{A.node_ops.rename(W,N,_),W.parent=N}catch(ye){throw ye}finally{b.hashAddNode(W)}}},rmdir(r){var a=b.lookupPath(r,{parent:!0}),c=a.node,u=wt.basename(r),p=b.lookupNode(c,u),_=b.mayDelete(c,u,!0);if(_)throw new b.ErrnoError(_);if(!c.node_ops.rmdir)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.rmdir(c,u),b.destroyNode(p)},readdir(r){var a=b.lookupPath(r,{follow:!0}),c=a.node,u=b.checkOpExists(c.node_ops.readdir,54);return u(c)},unlink(r){var a=b.lookupPath(r,{parent:!0}),c=a.node;if(!c)throw new b.ErrnoError(44);var u=wt.basename(r),p=b.lookupNode(c,u),_=b.mayDelete(c,u,!1);if(_)throw new b.ErrnoError(_);if(!c.node_ops.unlink)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.unlink(c,u),b.destroyNode(p)},readlink(r){var a=b.lookupPath(r),c=a.node;if(!c)throw new b.ErrnoError(44);if(!c.node_ops.readlink)throw new b.ErrnoError(28);return c.node_ops.readlink(c)},stat(r,a){var c=b.lookupPath(r,{follow:!a}),u=c.node,p=b.checkOpExists(u.node_ops.getattr,63);return p(u)},fstat(r){var a=b.getStreamChecked(r),c=a.node,u=a.stream_ops.getattr,p=u?a:c;return u??=c.node_ops.getattr,b.checkOpExists(u,63),u(p)},lstat(r){return b.stat(r,!0)},doChmod(r,a,c,u){b.doSetAttr(r,a,{mode:c&4095|a.mode&-4096,ctime:Date.now(),dontFollow:u})},chmod(r,a,c){var u;if(typeof r=="string"){var p=b.lookupPath(r,{follow:!c});u=p.node}else u=r;b.doChmod(null,u,a,c)},lchmod(r,a){b.chmod(r,a,!0)},fchmod(r,a){var c=b.getStreamChecked(r);b.doChmod(c,c.node,a,!1)},doChown(r,a,c){b.doSetAttr(r,a,{timestamp:Date.now(),dontFollow:c})},chown(r,a,c,u){var p;if(typeof r=="string"){var _=b.lookupPath(r,{follow:!u});p=_.node}else p=r;b.doChown(null,p,u)},lchown(r,a,c){b.chown(r,a,c,!0)},fchown(r,a,c){var u=b.getStreamChecked(r);b.doChown(u,u.node,!1)},doTruncate(r,a,c){if(b.isDir(a.mode))throw new b.ErrnoError(31);if(!b.isFile(a.mode))throw new b.ErrnoError(28);var u=b.nodePermissions(a,"w");if(u)throw new b.ErrnoError(u);b.doSetAttr(r,a,{size:c,timestamp:Date.now()})},truncate(r,a){if(a<0)throw new b.ErrnoError(28);var c;if(typeof r=="string"){var u=b.lookupPath(r,{follow:!0});c=u.node}else c=r;b.doTruncate(null,c,a)},ftruncate(r,a){var c=b.getStreamChecked(r);if(a<0||(c.flags&2097155)===0)throw new b.ErrnoError(28);b.doTruncate(c,c.node,a)},utime(r,a,c){var u=b.lookupPath(r,{follow:!0}),p=u.node,_=b.checkOpExists(p.node_ops.setattr,63);_(p,{atime:a,mtime:c})},open(r,a,c=438){if(r==="")throw new b.ErrnoError(44);a=typeof a=="string"?ft(a):a,a&64?c=c&4095|32768:c=0;var u,p;if(typeof r=="object")u=r;else{p=r.endsWith("/");var _=b.lookupPath(r,{follow:!(a&131072),noent_okay:!0});u=_.node,r=_.path}var E=!1;if(a&64)if(u){if(a&128)throw new b.ErrnoError(20)}else{if(p)throw new b.ErrnoError(31);u=b.mknod(r,c|511,0),E=!0}if(!u)throw new b.ErrnoError(44);if(b.isChrdev(u.mode)&&(a&=-513),a&65536&&!b.isDir(u.mode))throw new b.ErrnoError(54);if(!E){var A=b.mayOpen(u,a);if(A)throw new b.ErrnoError(A)}a&512&&!E&&b.truncate(u,0),a&=-131713;var N=b.createStream({node:u,path:b.getPath(u),flags:a,seekable:!0,position:0,stream_ops:u.stream_ops,ungotten:[],error:!1});return N.stream_ops.open&&N.stream_ops.open(N),E&&b.chmod(u,c&511),t.logReadFiles&&!(a&1)&&(r in b.readFiles||(b.readFiles[r]=1)),N},close(r){if(b.isClosed(r))throw new b.ErrnoError(8);r.getdents&&(r.getdents=null);try{r.stream_ops.close&&r.stream_ops.close(r)}catch(a){throw a}finally{b.closeStream(r.fd)}r.fd=null},isClosed(r){return r.fd===null},llseek(r,a,c){if(b.isClosed(r))throw new b.ErrnoError(8);if(!r.seekable||!r.stream_ops.llseek)throw new b.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new b.ErrnoError(28);return r.position=r.stream_ops.llseek(r,a,c),r.ungotten=[],r.position},read(r,a,c,u,p){if(T(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===1)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.read)throw new b.ErrnoError(28);var _=typeof p<"u";if(!_)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var E=r.stream_ops.read(r,a,c,u,p);return _||(r.position+=E),E},write(r,a,c,u,p,_){if(T(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===0)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.write)throw new b.ErrnoError(28);r.seekable&&r.flags&1024&&b.llseek(r,0,2);var E=typeof p<"u";if(!E)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var A=r.stream_ops.write(r,a,c,u,p,_);return E||(r.position+=A),A},mmap(r,a,c,u,p){if((u&2)!==0&&(p&2)===0&&(r.flags&2097155)!==2)throw new b.ErrnoError(2);if((r.flags&2097155)===1)throw new b.ErrnoError(2);if(!r.stream_ops.mmap)throw new b.ErrnoError(43);if(!a)throw new b.ErrnoError(28);return r.stream_ops.mmap(r,a,c,u,p)},msync(r,a,c,u,p){return T(c>=0),r.stream_ops.msync?r.stream_ops.msync(r,a,c,u,p):0},ioctl(r,a,c){if(!r.stream_ops.ioctl)throw new b.ErrnoError(59);return r.stream_ops.ioctl(r,a,c)},readFile(r,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var c=b.open(r,a.flags),u=b.stat(r),p=u.size,_=new Uint8Array(p);return b.read(c,_,0,p,0),a.encoding==="utf8"&&(_=ve(_)),b.close(c),_},writeFile(r,a,c={}){c.flags=c.flags||577;var u=b.open(r,c.flags,c.mode);if(typeof a=="string"&&(a=new Uint8Array(C(a,!0))),ArrayBuffer.isView(a))b.write(u,a,0,a.byteLength,void 0,c.canOwn);else throw new Error("Unsupported data type");b.close(u)},cwd:()=>b.currentPath,chdir(r){var a=b.lookupPath(r,{follow:!0});if(a.node===null)throw new b.ErrnoError(44);if(!b.isDir(a.node.mode))throw new b.ErrnoError(54);var c=b.nodePermissions(a.node,"x");if(c)throw new b.ErrnoError(c);b.currentPath=a.path},createDefaultDirectories(){b.mkdir("/tmp"),b.mkdir("/home"),b.mkdir("/home/web_user")},createDefaultDevices(){b.mkdir("/dev"),b.registerDevice(b.makedev(1,3),{read:()=>0,write:(u,p,_,E,A)=>E,llseek:()=>0}),b.mkdev("/dev/null",b.makedev(1,3)),ne.register(b.makedev(5,0),ne.default_tty_ops),ne.register(b.makedev(6,0),ne.default_tty1_ops),b.mkdev("/dev/tty",b.makedev(5,0)),b.mkdev("/dev/tty1",b.makedev(6,0));var r=new Uint8Array(1024),a=0,c=()=>(a===0&&(rs(r),a=r.byteLength),r[--a]);b.createDevice("/dev","random",c),b.createDevice("/dev","urandom",c),b.mkdir("/dev/shm"),b.mkdir("/dev/shm/tmp")},createSpecialDirectories(){b.mkdir("/proc");var r=b.mkdir("/proc/self");b.mkdir("/proc/self/fd"),b.mount({mount(){var a=b.createNode(r,"fd",16895,73);return a.stream_ops={llseek:H.stream_ops.llseek},a.node_ops={lookup(c,u){var p=+u,_=b.getStreamChecked(p),E={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>_.path},id:p+1};return E.parent=E,E},readdir(){return Array.from(b.streams.entries()).filter(([c,u])=>u).map(([c,u])=>c.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(r,a,c){r?b.createDevice("/dev","stdin",r):b.symlink("/dev/tty","/dev/stdin"),a?b.createDevice("/dev","stdout",null,a):b.symlink("/dev/tty","/dev/stdout"),c?b.createDevice("/dev","stderr",null,c):b.symlink("/dev/tty1","/dev/stderr");var u=b.open("/dev/stdin",0),p=b.open("/dev/stdout",1),_=b.open("/dev/stderr",1);T(u.fd===0,`invalid handle for stdin (${u.fd})`),T(p.fd===1,`invalid handle for stdout (${p.fd})`),T(_.fd===2,`invalid handle for stderr (${_.fd})`)},staticInit(){b.nameTable=new Array(4096),b.mount(H,{},"/"),b.createDefaultDirectories(),b.createDefaultDevices(),b.createSpecialDirectories(),b.filesystems={MEMFS:H}},init(r,a,c){T(!b.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),b.initialized=!0,r??=t.stdin,a??=t.stdout,c??=t.stderr,b.createStandardStreams(r,a,c)},quit(){b.initialized=!1,Xl(0);for(var r of b.streams)r&&b.close(r)},findObject(r,a){var c=b.analyzePath(r,a);return c.exists?c.object:null},analyzePath(r,a){try{var c=b.lookupPath(r,{follow:!a});r=c.path}catch{}var u={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=b.lookupPath(r,{parent:!0});u.parentExists=!0,u.parentPath=c.path,u.parentObject=c.node,u.name=wt.basename(r),c=b.lookupPath(r,{follow:!a}),u.exists=!0,u.path=c.path,u.object=c.node,u.name=c.node.name,u.isRoot=c.path==="/"}catch(p){u.error=p.errno}return u},createPath(r,a,c,u){r=typeof r=="string"?r:b.getPath(r);for(var p=a.split("/").reverse();p.length;){var _=p.pop();if(_){var E=wt.join2(r,_);try{b.mkdir(E)}catch(A){if(A.errno!=20)throw A}r=E}}return E},createFile(r,a,c,u,p){var _=wt.join2(typeof r=="string"?r:b.getPath(r),a),E=Ve(u,p);return b.create(_,E)},createDataFile(r,a,c,u,p,_){var E=a;r&&(r=typeof r=="string"?r:b.getPath(r),E=a?wt.join2(r,a):r);var A=Ve(u,p),N=b.create(E,A);if(c){if(typeof c=="string"){for(var W=new Array(c.length),K=0,re=c.length;K<re;++K)W[K]=c.charCodeAt(K);c=W}b.chmod(N,A|146);var ce=b.open(N,577);b.write(ce,c,0,c.length,0,_),b.close(ce),b.chmod(N,A)}},createDevice(r,a,c,u){var p=wt.join2(typeof r=="string"?r:b.getPath(r),a),_=Ve(!!c,!!u);b.createDevice.major??=64;var E=b.makedev(b.createDevice.major++,0);return b.registerDevice(E,{open(A){A.seekable=!1},close(A){u?.buffer?.length&&u(10)},read(A,N,W,K,re){for(var ce=0,he=0;he<K;he++){var ye;try{ye=c()}catch{throw new b.ErrnoError(29)}if(ye===void 0&&ce===0)throw new b.ErrnoError(6);if(ye==null)break;ce++,N[W+he]=ye}return ce&&(A.node.atime=Date.now()),ce},write(A,N,W,K,re){for(var ce=0;ce<K;ce++)try{u(N[W+ce])}catch{throw new b.ErrnoError(29)}return K&&(A.node.mtime=A.node.ctime=Date.now()),ce}}),b.mkdev(p,_,E)},forceLoadFile(r){if(r.isDevice||r.isFolder||r.link||r.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{r.contents=P(r.url),r.usedBytes=r.contents.length}catch{throw new b.ErrnoError(29)}},createLazyFile(r,a,c,u,p){class _{lengthKnown=!1;chunks=[];get(he){if(!(he>this.length-1||he<0)){var ye=he%this.chunkSize,$e=he/this.chunkSize|0;return this.getter($e)[ye]}}setDataGetter(he){this.getter=he}cacheLength(){var he=new XMLHttpRequest;if(he.open("HEAD",c,!1),he.send(null),!(he.status>=200&&he.status<300||he.status===304))throw new Error("Couldn't load "+c+". Status: "+he.status);var ye=Number(he.getResponseHeader("Content-length")),$e,ot=($e=he.getResponseHeader("Accept-Ranges"))&&$e==="bytes",at=($e=he.getResponseHeader("Content-Encoding"))&&$e==="gzip",It=1024*1024;ot||(It=ye);var vt=(Wt,an)=>{if(Wt>an)throw new Error("invalid range ("+Wt+", "+an+") or no bytes requested!");if(an>ye-1)throw new Error("only "+ye+" bytes available! programmer error!");var Et=new XMLHttpRequest;if(Et.open("GET",c,!1),ye!==It&&Et.setRequestHeader("Range","bytes="+Wt+"-"+an),Et.responseType="arraybuffer",Et.overrideMimeType&&Et.overrideMimeType("text/plain; charset=x-user-defined"),Et.send(null),!(Et.status>=200&&Et.status<300||Et.status===304))throw new Error("Couldn't load "+c+". Status: "+Et.status);return Et.response!==void 0?new Uint8Array(Et.response||[]):C(Et.responseText||"",!0)},sn=this;sn.setDataGetter(Wt=>{var an=Wt*It,Et=(Wt+1)*It-1;if(Et=Math.min(Et,ye-1),typeof sn.chunks[Wt]>"u"&&(sn.chunks[Wt]=vt(an,Et)),typeof sn.chunks[Wt]>"u")throw new Error("doXHR failed!");return sn.chunks[Wt]}),(at||!ye)&&(It=ye=1,ye=this.getter(0).length,It=ye,k("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=ye,this._chunkSize=It,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!s)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var E=new _,A={isDevice:!1,contents:E}}else var A={isDevice:!1,url:c};var N=b.createFile(r,a,A,u,p);A.contents?N.contents=A.contents:A.url&&(N.contents=null,N.url=A.url),Object.defineProperties(N,{usedBytes:{get:function(){return this.contents.length}}});var W={},K=Object.keys(N.stream_ops);K.forEach(ce=>{var he=N.stream_ops[ce];W[ce]=(...ye)=>(b.forceLoadFile(N),he(...ye))});function re(ce,he,ye,$e,ot){var at=ce.node.contents;if(ot>=at.length)return 0;var It=Math.min(at.length-ot,$e);if(T(It>=0),at.slice)for(var vt=0;vt<It;vt++)he[ye+vt]=at[ot+vt];else for(var vt=0;vt<It;vt++)he[ye+vt]=at.get(ot+vt);return It}return W.read=(ce,he,ye,$e,ot)=>(b.forceLoadFile(N),re(ce,he,ye,$e,ot)),W.mmap=(ce,he,ye,$e,ot)=>{b.forceLoadFile(N);var at=j(he);if(!at)throw new b.ErrnoError(48);return re(ce,Be,at,he,ye),{ptr:at,allocated:!0}},N.stream_ops=W,N},absolutePath(){be("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){be("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){be("FS.createLink has been removed; use FS.symlink instead")},joinPath(){be("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){be("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){be("FS.standardizePath has been removed; use PATH.normalize instead")}},Je={DEFAULT_POLLMASK:5,calculateAt(r,a,c){if(wt.isAbs(a))return a;var u;if(r===-100)u=b.cwd();else{var p=Je.getStreamFromFD(r);u=p.path}if(a.length==0){if(!c)throw new b.ErrnoError(44);return u}return u+"/"+a},writeStat(r,a){ge[r>>2]=a.dev,ge[r+4>>2]=a.mode,Ue[r+8>>2]=a.nlink,ge[r+12>>2]=a.uid,ge[r+16>>2]=a.gid,ge[r+20>>2]=a.rdev,Ct[r+24>>3]=BigInt(a.size),ge[r+32>>2]=4096,ge[r+36>>2]=a.blocks;var c=a.atime.getTime(),u=a.mtime.getTime(),p=a.ctime.getTime();return Ct[r+40>>3]=BigInt(Math.floor(c/1e3)),Ue[r+48>>2]=c%1e3*1e3*1e3,Ct[r+56>>3]=BigInt(Math.floor(u/1e3)),Ue[r+64>>2]=u%1e3*1e3*1e3,Ct[r+72>>3]=BigInt(Math.floor(p/1e3)),Ue[r+80>>2]=p%1e3*1e3*1e3,Ct[r+88>>3]=BigInt(a.ino),0},writeStatFs(r,a){ge[r+4>>2]=a.bsize,ge[r+40>>2]=a.bsize,ge[r+8>>2]=a.blocks,ge[r+12>>2]=a.bfree,ge[r+16>>2]=a.bavail,ge[r+20>>2]=a.files,ge[r+24>>2]=a.ffree,ge[r+28>>2]=a.fsid,ge[r+44>>2]=a.flags,ge[r+36>>2]=a.namelen},doMsync(r,a,c,u,p){if(!b.isFile(a.node.mode))throw new b.ErrnoError(43);if(u&2)return 0;var _=we.slice(r,r+c);b.msync(a,_,p,c,u)},getStreamFromFD(r){var a=b.getStreamChecked(r);return a},varargs:void 0,getStr(r){var a=Ke(r);return a}};function nn(r,a,c){try{var u=Je.getStreamFromFD(r);if(T(!c),u.fd===a)return-28;if(a<0||a>=b.MAX_OPEN_FDS)return-8;var p=b.getStream(a);return p&&b.close(p),b.dupStream(u,a).fd}catch(_){if(typeof b>"u"||_.name!=="ErrnoError")throw _;return-_.errno}}var ke=()=>{T(Je.varargs!=null);var r=ge[+Je.varargs>>2];return Je.varargs+=4,r},Vt=ke;function xt(r,a,c){Je.varargs=c;try{var u=Je.getStreamFromFD(r);switch(a){case 0:{var p=ke();if(p<0)return-28;for(;b.streams[p];)p++;var _;return _=b.dupStream(u,p),_.fd}case 1:case 2:return 0;case 3:return u.flags;case 4:{var p=ke();return u.flags|=p,0}case 12:{var p=Vt(),E=0;return Ye[p+E>>1]=2,0}case 13:case 14:return 0}return-28}catch(A){if(typeof b>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function gi(r,a){try{return Je.writeStat(a,b.fstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function rn(r,a,c){Je.varargs=c;try{var u=Je.getStreamFromFD(r);switch(a){case 21509:return u.tty?0:-59;case 21505:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcgets){var p=u.tty.ops.ioctl_tcgets(u),_=Vt();ge[_>>2]=p.c_iflag||0,ge[_+4>>2]=p.c_oflag||0,ge[_+8>>2]=p.c_cflag||0,ge[_+12>>2]=p.c_lflag||0;for(var E=0;E<32;E++)Be[_+E+17]=p.c_cc[E]||0;return 0}return 0}case 21510:case 21511:case 21512:return u.tty?0:-59;case 21506:case 21507:case 21508:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcsets){for(var _=Vt(),A=ge[_>>2],N=ge[_+4>>2],W=ge[_+8>>2],K=ge[_+12>>2],re=[],E=0;E<32;E++)re.push(Be[_+E+17]);return u.tty.ops.ioctl_tcsets(u.tty,a,{c_iflag:A,c_oflag:N,c_cflag:W,c_lflag:K,c_cc:re})}return 0}case 21519:{if(!u.tty)return-59;var _=Vt();return ge[_>>2]=0,0}case 21520:return u.tty?-28:-59;case 21531:{var _=Vt();return b.ioctl(u,a,_)}case 21523:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tiocgwinsz){var ce=u.tty.ops.ioctl_tiocgwinsz(u.tty),_=Vt();Ye[_>>1]=ce[0],Ye[_+2>>1]=ce[1]}return 0}case 21524:return u.tty?0:-59;case 21515:return u.tty?0:-59;default:return-28}}catch(he){if(typeof b>"u"||he.name!=="ErrnoError")throw he;return-he.errno}}function gr(r,a){try{return r=Je.getStr(r),Je.writeStat(a,b.lstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function Kn(r,a,c,u){try{a=Je.getStr(a);var p=u&256,_=u&4096;return u=u&-6401,T(!u,`unknown flags in __syscall_newfstatat: ${u}`),a=Je.calculateAt(r,a,_),Je.writeStat(c,p?b.lstat(a):b.stat(a))}catch(E){if(typeof b>"u"||E.name!=="ErrnoError")throw E;return-E.errno}}function _i(r,a,c,u){Je.varargs=u;try{a=Je.getStr(a),a=Je.calculateAt(r,a);var p=u?ke():0;return b.open(a,c,p).fd}catch(_){if(typeof b>"u"||_.name!=="ErrnoError")throw _;return-_.errno}}function _t(r,a){try{return r=Je.getStr(r),Je.writeStat(a,b.stat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var qt=()=>be("native code called abort()"),bt=r=>{for(var a="";;){var c=we[r++];if(!c)return a;a+=String.fromCharCode(c)}},Mt={},Nt={},_n={},Ii=class extends Error{constructor(a){super(a),this.name="BindingError"}},mt=r=>{throw new Ii(r)};function yf(r,a,c={}){var u=a.name;if(r||mt(`type "${u}" must have a positive integer typeid pointer`),Nt.hasOwnProperty(r)){if(c.ignoreDuplicateRegistrations)return;mt(`Cannot register type '${u}' twice`)}if(Nt[r]=a,delete _n[r],Mt.hasOwnProperty(r)){var p=Mt[r];delete Mt[r],p.forEach(_=>_())}}function Ln(r,a,c={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return yf(r,a,c)}var xh=(r,a,c)=>{switch(a){case 1:return c?u=>Be[u]:u=>we[u];case 2:return c?u=>Ye[u>>1]:u=>Rt[u>>1];case 4:return c?u=>ge[u>>2]:u=>Ue[u>>2];case 8:return c?u=>Ct[u>>3]:u=>Bt[u>>3];default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},qi=r=>{if(r===null)return"null";var a=typeof r;return a==="object"||a==="array"||a==="function"?r.toString():""+r},Sh=(r,a,c,u)=>{if(a<c||a>u)throw new TypeError(`Passing a number "${qi(a)}" from JS side to C/C++ side to an argument of type "${r}", which is outside the valid range [${c}, ${u}]!`)},xf=(r,a,c,u,p)=>{a=bt(a);let _=u===0n,E=A=>A;if(_){let A=c*8;E=N=>BigInt.asUintN(A,N),p=E(p)}Ln(r,{name:a,fromWireType:E,toWireType:(A,N)=>{if(typeof N=="number")N=BigInt(N);else if(typeof N!="bigint")throw new TypeError(`Cannot convert "${qi(N)}" to ${this.name}`);return Sh(a,N,u,p),N},argPackAdvance:jn,readValueFromPointer:xh(a,c,!_),destructorFunction:null})},jn=8,Sf=(r,a,c,u)=>{a=bt(a),Ln(r,{name:a,fromWireType:function(p){return!!p},toWireType:function(p,_){return _?c:u},argPackAdvance:jn,readValueFromPointer:function(p){return this.fromWireType(we[p])},destructorFunction:null})},Mf=r=>({count:r.count,deleteScheduled:r.deleteScheduled,preservePointerOnDelete:r.preservePointerOnDelete,ptr:r.ptr,ptrType:r.ptrType,smartPtr:r.smartPtr,smartPtrType:r.smartPtrType}),Fl=r=>{function a(c){return c.$$.ptrType.registeredClass.name}mt(a(r)+" instance already deleted")},Nl=!1,Mh=r=>{},bf=r=>{r.smartPtr?r.smartPtrType.rawDestructor(r.smartPtr):r.ptrType.registeredClass.rawDestructor(r.ptr)},bh=r=>{r.count.value-=1;var a=r.count.value===0;a&&bf(r)},wh=(r,a,c)=>{if(a===c)return r;if(c.baseClass===void 0)return null;var u=wh(r,a,c.baseClass);return u===null?null:c.downcast(u)},Eh={},wf={},Ef=(r,a)=>{for(a===void 0&&mt("ptr should not be undefined");r.baseClass;)a=r.upcast(a),r=r.baseClass;return a},Tf=(r,a)=>(a=Ef(r,a),wf[a]),Af=class extends Error{constructor(a){super(a),this.name="InternalError"}},ha=r=>{throw new Af(r)},ua=(r,a)=>{(!a.ptrType||!a.ptr)&&ha("makeClassHandle requires ptr and ptrType");var c=!!a.smartPtrType,u=!!a.smartPtr;return c!==u&&ha("Both smartPtrType and smartPtr must be specified"),a.count={value:1},os(Object.create(r,{$$:{value:a,writable:!0}}))};function Th(r){var a=this.getPointee(r);if(!a)return this.destructor(r),null;var c=Tf(this.registeredClass,a);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=a,c.$$.smartPtr=r,c.clone();var u=c.clone();return this.destructor(r),u}function p(){return this.isSmartPointer?ua(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:r}):ua(this.registeredClass.instancePrototype,{ptrType:this,ptr:r})}var _=this.registeredClass.getActualType(a),E=Eh[_];if(!E)return p.call(this);var A;this.isConst?A=E.constPointerType:A=E.pointerType;var N=wh(a,this.registeredClass,A.registeredClass);return N===null?p.call(this):this.isSmartPointer?ua(A.registeredClass.instancePrototype,{ptrType:A,ptr:N,smartPtrType:this,smartPtr:r}):ua(A.registeredClass.instancePrototype,{ptrType:A,ptr:N})}var os=r=>typeof FinalizationRegistry>"u"?(os=a=>a,r):(Nl=new FinalizationRegistry(a=>{console.warn(a.leakWarning),bh(a.$$)}),os=a=>{var c=a.$$,u=!!c.smartPtr;if(u){var p={$$:c},_=c.ptrType.registeredClass,E=new Error(`Embind found a leaked C++ instance ${_.name} <${_e(c.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(E,Th),p.leakWarning=E.stack.replace(/^Error: /,""),Nl.register(a,p,a)}return a},Mh=a=>Nl.unregister(a),os(r)),da=[],Rf=()=>{for(;da.length;){var r=da.pop();r.$$.deleteScheduled=!1,r.delete()}},Ah,Cf=()=>{let r=fa.prototype;Object.assign(r,{isAliasOf(c){if(!(this instanceof fa)||!(c instanceof fa))return!1;var u=this.$$.ptrType.registeredClass,p=this.$$.ptr;c.$$=c.$$;for(var _=c.$$.ptrType.registeredClass,E=c.$$.ptr;u.baseClass;)p=u.upcast(p),u=u.baseClass;for(;_.baseClass;)E=_.upcast(E),_=_.baseClass;return u===_&&p===E},clone(){if(this.$$.ptr||Fl(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=os(Object.create(Object.getPrototypeOf(this),{$$:{value:Mf(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||Fl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&mt("Object already scheduled for deletion"),Mh(this),bh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||Fl(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&mt("Object already scheduled for deletion"),da.push(this),da.length===1&&Ah&&Ah(Rf),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(r[a]=r.delete)};function fa(){}var pa=(r,a)=>Object.defineProperty(a,"name",{value:r}),Ul=(r,a,c)=>{if(r[a].overloadTable===void 0){var u=r[a];r[a]=function(...p){return r[a].overloadTable.hasOwnProperty(p.length)||mt(`Function '${c}' called with an invalid number of arguments (${p.length}) - expects one of (${r[a].overloadTable})!`),r[a].overloadTable[p.length].apply(this,p)},r[a].overloadTable=[],r[a].overloadTable[u.argCount]=u}},Ol=(r,a,c)=>{t.hasOwnProperty(r)?((c===void 0||t[r].overloadTable!==void 0&&t[r].overloadTable[c]!==void 0)&&mt(`Cannot register public name '${r}' twice`),Ul(t,r,r),t[r].overloadTable.hasOwnProperty(c)&&mt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),t[r].overloadTable[c]=a):(t[r]=a,t[r].argCount=c)},Pf=48,If=57,Df=r=>{T(typeof r=="string"),r=r.replace(/[^a-zA-Z0-9_]/g,"$");var a=r.charCodeAt(0);return a>=Pf&&a<=If?`_${r}`:r};function Lf(r,a,c,u,p,_,E,A){this.name=r,this.constructor=a,this.instancePrototype=c,this.rawDestructor=u,this.baseClass=p,this.getActualType=_,this.upcast=E,this.downcast=A,this.pureVirtualFunctions=[]}var ma=(r,a,c)=>{for(;a!==c;)a.upcast||mt(`Expected null or instance of ${c.name}, got an instance of ${a.name}`),r=a.upcast(r),a=a.baseClass;return r};function Ff(r,a){if(a===null)return this.isReference&&mt(`null is not a valid ${this.name}`),0;a.$$||mt(`Cannot pass "${qi(a)}" as a ${this.name}`),a.$$.ptr||mt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=ma(a.$$.ptr,c,this.registeredClass);return u}function Nf(r,a){var c;if(a===null)return this.isReference&&mt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),r!==null&&r.push(this.rawDestructor,c),c):0;(!a||!a.$$)&&mt(`Cannot pass "${qi(a)}" as a ${this.name}`),a.$$.ptr||mt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&mt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var u=a.$$.ptrType.registeredClass;if(c=ma(a.$$.ptr,u,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&mt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?c=a.$$.smartPtr:mt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)c=a.$$.smartPtr;else{var p=a.clone();c=this.rawShare(c,Yt.toHandle(()=>p.delete())),r!==null&&r.push(this.rawDestructor,c)}break;default:mt("Unsupporting sharing policy")}return c}function Uf(r,a){if(a===null)return this.isReference&&mt(`null is not a valid ${this.name}`),0;a.$$||mt(`Cannot pass "${qi(a)}" as a ${this.name}`),a.$$.ptr||mt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&mt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=ma(a.$$.ptr,c,this.registeredClass);return u}function ga(r){return this.fromWireType(Ue[r>>2])}var Of=()=>{Object.assign(_a.prototype,{getPointee(r){return this.rawGetPointee&&(r=this.rawGetPointee(r)),r},destructor(r){this.rawDestructor?.(r)},argPackAdvance:jn,readValueFromPointer:ga,fromWireType:Th})};function _a(r,a,c,u,p,_,E,A,N,W,K){this.name=r,this.registeredClass=a,this.isReference=c,this.isConst=u,this.isSmartPointer=p,this.pointeeType=_,this.sharingPolicy=E,this.rawGetPointee=A,this.rawConstructor=N,this.rawShare=W,this.rawDestructor=K,!p&&a.baseClass===void 0?u?(this.toWireType=Ff,this.destructorFunction=null):(this.toWireType=Uf,this.destructorFunction=null):this.toWireType=Nf}var Rh=(r,a,c)=>{t.hasOwnProperty(r)||ha("Replacing nonexistent public symbol"),t[r].overloadTable!==void 0&&c!==void 0?t[r].overloadTable[c]=a:(t[r]=a,t[r].argCount=c)},Ch=[],va,Me=r=>{var a=Ch[r];return a||(Ch[r]=a=va.get(r)),T(va.get(r)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},Qn=(r,a,c=!1)=>{T(!c,"Async bindings are only supported with JSPI."),r=bt(r);function u(){var _=Me(a);return _}var p=u();return typeof p!="function"&&mt(`unknown function pointer with signature ${r}: ${a}`),p};class Bf extends Error{}var Ph=r=>{var a=Yh(r),c=bt(a);return Gn(a),c},Yi=(r,a)=>{var c=[],u={};function p(_){if(!u[_]&&!Nt[_]){if(_n[_]){_n[_].forEach(p);return}c.push(_),u[_]=!0}}throw a.forEach(p),new Bf(`${r}: `+c.map(Ph).join([", "]))},zn=(r,a,c)=>{r.forEach(A=>_n[A]=a);function u(A){var N=c(A);N.length!==r.length&&ha("Mismatched type converter count");for(var W=0;W<r.length;++W)Ln(r[W],N[W])}var p=new Array(a.length),_=[],E=0;a.forEach((A,N)=>{Nt.hasOwnProperty(A)?p[N]=Nt[A]:(_.push(A),Mt.hasOwnProperty(A)||(Mt[A]=[]),Mt[A].push(()=>{p[N]=Nt[A],++E,E===_.length&&u(p)}))}),_.length===0&&u(p)},kf=(r,a,c,u,p,_,E,A,N,W,K,re,ce)=>{K=bt(K),_=Qn(p,_),A&&=Qn(E,A),W&&=Qn(N,W),ce=Qn(re,ce);var he=Df(K);Ol(he,function(){Yi(`Cannot construct ${K} due to unbound types`,[u])}),zn([r,a,c],u?[u]:[],ye=>{ye=ye[0];var $e,ot;u?($e=ye.registeredClass,ot=$e.instancePrototype):ot=fa.prototype;var at=pa(K,function(...Et){if(Object.getPrototypeOf(this)!==It)throw new Ii(`Use 'new' to construct ${K}`);if(vt.constructor_body===void 0)throw new Ii(`${K} has no accessible constructor`);var ti=vt.constructor_body[Et.length];if(ti===void 0)throw new Ii(`Tried to invoke ctor of ${K} with invalid number of parameters (${Et.length}) - expected (${Object.keys(vt.constructor_body).toString()}) parameters instead!`);return ti.apply(this,Et)}),It=Object.create(ot,{constructor:{value:at}});at.prototype=It;var vt=new Lf(K,at,It,ce,$e,_,A,W);vt.baseClass&&(vt.baseClass.__derivedClasses??=[],vt.baseClass.__derivedClasses.push(vt));var sn=new _a(K,vt,!0,!1,!1),Wt=new _a(K+"*",vt,!1,!1,!1),an=new _a(K+" const*",vt,!1,!0,!1);return Eh[r]={pointerType:Wt,constPointerType:an},Rh(he,at),[sn,Wt,an]})},Bl=r=>{for(;r.length;){var a=r.pop(),c=r.pop();c(a)}};function Ih(r){for(var a=1;a<r.length;++a)if(r[a]!==null&&r[a].destructorFunction===void 0)return!0;return!1}function zf(r,a,c,u,p){if(r<a||r>c){var _=a==c?a:`${a} to ${c}`;p(`function ${u} called with ${r} arguments, expected ${_}`)}}function Gf(r,a,c,u){var p=Ih(r),_=r.length-2,E=[],A=["fn"];a&&A.push("thisWired");for(var N=0;N<_;++N)E.push(`arg${N}`),A.push(`arg${N}Wired`);E=E.join(","),A=A.join(",");var W=`return function (${E}) {
`;W+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&(W+=`var destructors = [];
`);var K=p?"destructors":"null",re=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&(W+=`var thisWired = classParam['toWireType'](${K}, this);
`);for(var N=0;N<_;++N)W+=`var arg${N}Wired = argType${N}['toWireType'](${K}, arg${N});
`,re.push(`argType${N}`);if(W+=(c||u?"var rv = ":"")+`invoker(${A});
`,p)W+=`runDestructors(destructors);
`;else for(var N=a?1:2;N<r.length;++N){var ce=N===1?"thisWired":"arg"+(N-2)+"Wired";r[N].destructorFunction!==null&&(W+=`${ce}_dtor(${ce});
`,re.push(`${ce}_dtor`))}return c&&(W+=`var ret = retType['fromWireType'](rv);
return ret;
`),W+=`}
`,re.push("checkArgCount","minArgs","maxArgs"),W=`if (arguments.length !== ${re.length}){ throw new Error(humanName + "Expected ${re.length} closure arguments " + arguments.length + " given."); }
${W}`,[re,W]}function Hf(r){for(var a=r.length-2,c=r.length-1;c>=2&&r[c].optional;--c)a--;return a}function ya(r,a,c,u,p,_){var E=a.length;E<2&&mt("argTypes array size mismatch! Must at least get return value and 'this' types!"),T(!_,"Async bindings are only supported with JSPI.");for(var A=a[1]!==null&&c!==null,N=Ih(a),W=a[0].name!=="void",K=E-2,re=Hf(a),ce=[r,mt,u,p,Bl,a[0],a[1]],he=0;he<E-2;++he)ce.push(a[he+2]);if(!N)for(var he=A?1:2;he<a.length;++he)a[he].destructorFunction!==null&&ce.push(a[he].destructorFunction);ce.push(zf,re,K);let[ye,$e]=Gf(a,A,W,_);var ot=new Function(...ye,$e)(...ce);return pa(r,ot)}var xa=(r,a)=>{for(var c=[],u=0;u<r;u++)c.push(Ue[a+u*4>>2]);return c},kl=r=>{r=r.trim();let a=r.indexOf("(");return a===-1?r:(T(r.endsWith(")"),"Parentheses for argument names should match."),r.slice(0,a))},Vf=(r,a,c,u,p,_,E,A,N)=>{var W=xa(c,u);a=bt(a),a=kl(a),_=Qn(p,_,A),zn([],[r],K=>{K=K[0];var re=`${K.name}.${a}`;function ce(){Yi(`Cannot call ${re} due to unbound types`,W)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var he=K.registeredClass.constructor;return he[a]===void 0?(ce.argCount=c-1,he[a]=ce):(Ul(he,a,re),he[a].overloadTable[c-1]=ce),zn([],W,ye=>{var $e=[ye[0],null].concat(ye.slice(1)),ot=ya(re,$e,null,_,E,A);if(he[a].overloadTable===void 0?(ot.argCount=c-1,he[a]=ot):he[a].overloadTable[c-1]=ot,K.registeredClass.__derivedClasses)for(let at of K.registeredClass.__derivedClasses)at.constructor.hasOwnProperty(a)||(at.constructor[a]=ot);return[]}),[]})},Wf=(r,a,c,u,p,_)=>{T(a>0);var E=xa(a,c);p=Qn(u,p),zn([],[r],A=>{A=A[0];var N=`constructor ${A.name}`;if(A.registeredClass.constructor_body===void 0&&(A.registeredClass.constructor_body=[]),A.registeredClass.constructor_body[a-1]!==void 0)throw new Ii(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${A.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return A.registeredClass.constructor_body[a-1]=()=>{Yi(`Cannot construct ${A.name} due to unbound types`,E)},zn([],E,W=>(W.splice(1,0,null),A.registeredClass.constructor_body[a-1]=ya(N,W,null,p,_),[])),[]})},Xf=(r,a,c,u,p,_,E,A,N,W)=>{var K=xa(c,u);a=bt(a),a=kl(a),_=Qn(p,_,N),zn([],[r],re=>{re=re[0];var ce=`${re.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),A&&re.registeredClass.pureVirtualFunctions.push(a);function he(){Yi(`Cannot call ${ce} due to unbound types`,K)}var ye=re.registeredClass.instancePrototype,$e=ye[a];return $e===void 0||$e.overloadTable===void 0&&$e.className!==re.name&&$e.argCount===c-2?(he.argCount=c-2,he.className=re.name,ye[a]=he):(Ul(ye,a,ce),ye[a].overloadTable[c-2]=he),zn([],K,ot=>{var at=ya(ce,ot,re,_,E,N);return ye[a].overloadTable===void 0?(at.argCount=c-2,ye[a]=at):ye[a].overloadTable[c-2]=at,[]}),[]})},Dh=(r,a,c)=>(r instanceof Object||mt(`${c} with invalid "this": ${r}`),r instanceof a.registeredClass.constructor||mt(`${c} incompatible with "this" of type ${r.constructor.name}`),r.$$.ptr||mt(`cannot call emscripten binding method ${c} on deleted object`),ma(r.$$.ptr,r.$$.ptrType.registeredClass,a.registeredClass)),$f=(r,a,c,u,p,_,E,A,N,W)=>{a=bt(a),p=Qn(u,p),zn([],[r],K=>{K=K[0];var re=`${K.name}.${a}`,ce={get(){Yi(`Cannot access ${re} due to unbound types`,[c,E])},enumerable:!0,configurable:!0};return N?ce.set=()=>Yi(`Cannot access ${re} due to unbound types`,[c,E]):ce.set=he=>mt(re+" is a read-only property"),Object.defineProperty(K.registeredClass.instancePrototype,a,ce),zn([],N?[c,E]:[c],he=>{var ye=he[0],$e={get(){var at=Dh(this,K,re+" getter");return ye.fromWireType(p(_,at))},enumerable:!0};if(N){N=Qn(A,N);var ot=he[1];$e.set=function(at){var It=Dh(this,K,re+" setter"),vt=[];N(W,It,ot.toWireType(vt,at)),Bl(vt)}}return Object.defineProperty(K.registeredClass.instancePrototype,a,$e),[]}),[]})},qf=(r,a,c)=>{r=bt(r),zn([],[a],u=>(u=u[0],t[r]=u.fromWireType(c),[]))},Lh=[],ei=[0,1,,1,null,1,!0,1,!1,1],zl=r=>{r>9&&--ei[r+1]===0&&(T(ei[r]!==void 0,"Decref for unallocated handle."),ei[r]=void 0,Lh.push(r))},Yt={toValue:r=>(r||mt(`Cannot use deleted val. handle = ${r}`),T(r===2||ei[r]!==void 0&&r%2===0,`invalid handle: ${r}`),ei[r]),toHandle:r=>{switch(r){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=Lh.pop()||ei.length;return ei[a]=r,ei[a+1]=1,a}}}},Fh={name:"emscripten::val",fromWireType:r=>{var a=Yt.toValue(r);return zl(r),a},toWireType:(r,a)=>Yt.toHandle(a),argPackAdvance:jn,readValueFromPointer:ga,destructorFunction:null},Nh=r=>Ln(r,Fh),Yf=(r,a,c)=>{switch(a){case 1:return c?function(u){return this.fromWireType(Be[u])}:function(u){return this.fromWireType(we[u])};case 2:return c?function(u){return this.fromWireType(Ye[u>>1])}:function(u){return this.fromWireType(Rt[u>>1])};case 4:return c?function(u){return this.fromWireType(ge[u>>2])}:function(u){return this.fromWireType(Ue[u>>2])};default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},Zf=(r,a,c,u)=>{a=bt(a);function p(){}p.values={},Ln(r,{name:a,constructor:p,fromWireType:function(_){return this.constructor.values[_]},toWireType:(_,E)=>E.value,argPackAdvance:jn,readValueFromPointer:Yf(a,c,u),destructorFunction:null}),Ol(a,p)},ls=(r,a)=>{var c=Nt[r];return c===void 0&&mt(`${a} has unknown type ${Ph(r)}`),c},Jf=(r,a,c)=>{var u=ls(r,"enum");a=bt(a);var p=u.constructor,_=Object.create(u.constructor.prototype,{value:{value:c},constructor:{value:pa(`${u.name}_${a}`,function(){})}});p.values[c]=_,p[a]=_},Kf=(r,a)=>{switch(a){case 4:return function(c){return this.fromWireType(Lt[c>>2])};case 8:return function(c){return this.fromWireType(ct[c>>3])};default:throw new TypeError(`invalid float width (${a}): ${r}`)}},jf=(r,a,c)=>{a=bt(a),Ln(r,{name:a,fromWireType:u=>u,toWireType:(u,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${qi(p)} to ${this.name}`);return p},argPackAdvance:jn,readValueFromPointer:Kf(a,c),destructorFunction:null})},Qf=(r,a,c,u,p,_,E,A)=>{var N=xa(a,c);r=bt(r),r=kl(r),p=Qn(u,p,E),Ol(r,function(){Yi(`Cannot call ${r} due to unbound types`,N)},a-1),zn([],N,W=>{var K=[W[0],null].concat(W.slice(1));return Rh(r,ya(r,K,null,p,_,E),a-1),[]})},ep=(r,a,c,u,p)=>{a=bt(a);let _=u===0,E=N=>N;if(_){var A=32-8*c;E=N=>N<<A>>>A,p=E(p)}Ln(r,{name:a,fromWireType:E,toWireType:(N,W)=>{if(typeof W!="number"&&typeof W!="boolean")throw new TypeError(`Cannot convert "${qi(W)}" to ${a}`);return Sh(a,W,u,p),W},argPackAdvance:jn,readValueFromPointer:xh(a,c,u!==0),destructorFunction:null})},tp=(r,a,c)=>{var u=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=u[a];function _(E){var A=Ue[E>>2],N=Ue[E+4>>2];return new p(Be.buffer,N,A)}c=bt(c),Ln(r,{name:c,fromWireType:_,argPackAdvance:jn,readValueFromPointer:_},{ignoreDuplicateRegistrations:!0})},np=Object.assign({optional:!0},Fh),ip=(r,a)=>{Ln(r,np)},Zi=(r,a,c)=>(T(typeof c=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),as(r,we,a,c)),rp=(r,a)=>{a=bt(a);var c=!0;Ln(r,{name:a,fromWireType(u){var p=Ue[u>>2],_=u+4,E;if(c)for(var A=_,N=0;N<=p;++N){var W=_+N;if(N==p||we[W]==0){var K=W-A,re=Ke(A,K);E===void 0?E=re:(E+="\0",E+=re),A=W+1}}else{for(var ce=new Array(p),N=0;N<p;++N)ce[N]=String.fromCharCode(we[_+N]);E=ce.join("")}return Gn(u),E},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var _,E=typeof p=="string";E||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||mt("Cannot pass non-string to std::string"),c&&E?_=Pi(p):_=p.length;var A=Wl(4+_+1),N=A+4;if(Ue[A>>2]=_,E)if(c)Zi(p,N,_+1);else for(var W=0;W<_;++W){var K=p.charCodeAt(W);K>255&&(Gn(A),mt("String has UTF-16 code units that do not fit in 8 bits")),we[N+W]=K}else we.set(p,N);return u!==null&&u.push(Gn,A),A},argPackAdvance:jn,readValueFromPointer:ga,destructorFunction(u){Gn(u)}})},Uh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,sp=(r,a)=>{T(r%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var c=r>>1,u=c+a/2,p=c;!(p>=u)&&Rt[p];)++p;if(p-c>16&&Uh)return Uh.decode(Rt.subarray(c,p));for(var _="",E=c;!(E>=u);++E){var A=Rt[E];if(A==0)break;_+=String.fromCharCode(A)}return _},ap=(r,a,c)=>{if(T(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),T(typeof c=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<2)return 0;c-=2;for(var u=a,p=c<r.length*2?c/2:r.length,_=0;_<p;++_){var E=r.charCodeAt(_);Ye[a>>1]=E,a+=2}return Ye[a>>1]=0,a-u},op=r=>r.length*2,lp=(r,a)=>{T(r%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var c="",u=0;!(u>=a/4);u++){var p=ge[r+u*4>>2];if(!p)break;c+=String.fromCodePoint(p)}return c},cp=(r,a,c)=>{if(T(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),T(typeof c=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<4)return 0;for(var u=a,p=u+c-4,_=0;_<r.length;++_){var E=r.codePointAt(_);if(E>65535&&_++,ge[a>>2]=E,a+=4,a+4>p)break}return ge[a>>2]=0,a-u},hp=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.codePointAt(c);u>65535&&c++,a+=4}return a},up=(r,a,c)=>{c=bt(c);var u,p,_,E;a===2?(u=sp,p=ap,E=op,_=A=>Rt[A>>1]):a===4&&(u=lp,p=cp,E=hp,_=A=>Ue[A>>2]),Ln(r,{name:c,fromWireType:A=>{for(var N=Ue[A>>2],W,K=A+4,re=0;re<=N;++re){var ce=A+4+re*a;if(re==N||_(ce)==0){var he=ce-K,ye=u(K,he);W===void 0?W=ye:(W+="\0",W+=ye),K=ce+a}}return Gn(A),W},toWireType:(A,N)=>{typeof N!="string"&&mt(`Cannot pass non-string to C++ string type ${c}`);var W=E(N),K=Wl(4+W+a);return Ue[K>>2]=W/a,p(N,K+4,W+a),A!==null&&A.push(Gn,K),K},argPackAdvance:jn,readValueFromPointer:ga,destructorFunction(A){Gn(A)}})},dp=(r,a)=>{Nh(r)},fp=(r,a)=>{a=bt(a),Ln(r,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(c,u)=>{}})},pp=()=>{throw new X},Oh=(r,a,c)=>{var u=[],p=r.toWireType(u,c);return u.length&&(Ue[a>>2]=Yt.toHandle(u)),p},mp=(r,a,c)=>(r=Yt.toValue(r),a=ls(a,"emval::as"),Oh(a,c,r)),gp=(r,a)=>(r=Yt.toValue(r),a=ls(a,"emval::as"),a.toWireType(null,r)),Sa=[],_p=(r,a,c,u)=>(r=Sa[r],a=Yt.toValue(a),r(null,a,c,u)),vp={},Gl=r=>{var a=vp[r];return a===void 0?bt(r):a},yp=(r,a,c,u,p)=>(r=Sa[r],a=Yt.toValue(a),c=Gl(c),r(a,a[c],u,p)),Bh=()=>globalThis,xp=r=>r===0?Yt.toHandle(Bh()):(r=Gl(r),Yt.toHandle(Bh()[r])),Sp=r=>{var a=Sa.length;return Sa.push(r),a},Mp=(r,a)=>{for(var c=new Array(r),u=0;u<r;++u)c[u]=ls(Ue[a+u*4>>2],`parameter ${u}`);return c},bp=(r,a,c)=>{var u=Mp(r,a),p=u.shift();r--;var _=`return function (obj, func, destructorsRef, args) {
`,E=0,A=[];c===0&&A.push("obj");for(var N=["retType"],W=[p],K=0;K<r;++K)A.push(`arg${K}`),N.push(`argType${K}`),W.push(u[K]),_+=`  var arg${K} = argType${K}.readValueFromPointer(args${E?"+"+E:""});
`,E+=u[K].argPackAdvance;var re=c===1?"new func":"func.call";_+=`  var rv = ${re}(${A.join(", ")});
`,p.isVoid||(N.push("emval_returnValue"),W.push(Oh),_+=`  return emval_returnValue(retType, destructorsRef, rv);
`),_+=`};
`;var ce=new Function(...N,_)(...W),he=`methodCaller<(${u.map(ye=>ye.name).join(", ")}) => ${p.name}>`;return Sp(pa(he,ce))},wp=(r,a)=>(r=Yt.toValue(r),a=Yt.toValue(a),Yt.toHandle(r[a])),Ep=r=>{r>9&&(ei[r+1]+=1)},Tp=r=>(r=Yt.toValue(r),typeof r=="number"),Ap=r=>(r=Yt.toValue(r),typeof r=="string"),Rp=()=>Yt.toHandle([]),Cp=r=>Yt.toHandle(Gl(r)),Pp=r=>{var a=Yt.toValue(r);Bl(a),zl(r)},Ip=(r,a)=>{r=ls(r,"_emval_take_value");var c=r.readValueFromPointer(a);return Yt.toHandle(c)},Dp=r=>{throw r=Yt.toValue(r),r},Lp=r=>r%4===0&&(r%100!==0||r%400===0),Fp=[0,31,60,91,121,152,182,213,244,274,305,335],Np=[0,31,59,90,120,151,181,212,243,273,304,334],kh=r=>{var a=Lp(r.getFullYear()),c=a?Fp:Np,u=c[r.getMonth()]+r.getDate()-1;return u},Up=9007199254740992,Op=-9007199254740992,Hl=r=>r<Op||r>Up?NaN:Number(r);function Bp(r,a){r=Hl(r);var c=new Date(r*1e3);ge[a>>2]=c.getSeconds(),ge[a+4>>2]=c.getMinutes(),ge[a+8>>2]=c.getHours(),ge[a+12>>2]=c.getDate(),ge[a+16>>2]=c.getMonth(),ge[a+20>>2]=c.getFullYear()-1900,ge[a+24>>2]=c.getDay();var u=kh(c)|0;ge[a+28>>2]=u,ge[a+36>>2]=-(c.getTimezoneOffset()*60);var p=new Date(c.getFullYear(),0,1),_=new Date(c.getFullYear(),6,1).getTimezoneOffset(),E=p.getTimezoneOffset(),A=(_!=E&&c.getTimezoneOffset()==Math.min(E,_))|0;ge[a+32>>2]=A}var kp=function(r){var a=(()=>{var c=new Date(ge[r+20>>2]+1900,ge[r+16>>2],ge[r+12>>2],ge[r+8>>2],ge[r+4>>2],ge[r>>2],0),u=ge[r+32>>2],p=c.getTimezoneOffset(),_=new Date(c.getFullYear(),0,1),E=new Date(c.getFullYear(),6,1).getTimezoneOffset(),A=_.getTimezoneOffset(),N=Math.min(A,E);if(u<0)ge[r+32>>2]=+(E!=A&&N==p);else if(u>0!=(N==p)){var W=Math.max(A,E),K=u>0?N:W;c.setTime(c.getTime()+(K-p)*6e4)}ge[r+24>>2]=c.getDay();var re=kh(c)|0;ge[r+28>>2]=re,ge[r>>2]=c.getSeconds(),ge[r+4>>2]=c.getMinutes(),ge[r+8>>2]=c.getHours(),ge[r+12>>2]=c.getDate(),ge[r+16>>2]=c.getMonth(),ge[r+20>>2]=c.getYear();var ce=c.getTime();return isNaN(ce)?-1:ce/1e3})();return BigInt(a)},zp=(r,a,c,u)=>{var p=new Date().getFullYear(),_=new Date(p,0,1),E=new Date(p,6,1),A=_.getTimezoneOffset(),N=E.getTimezoneOffset(),W=Math.max(A,N);Ue[r>>2]=W*60,ge[a>>2]=+(A!=N);var K=he=>{var ye=he>=0?"-":"+",$e=Math.abs(he),ot=String(Math.floor($e/60)).padStart(2,"0"),at=String($e%60).padStart(2,"0");return`UTC${ye}${ot}${at}`},re=K(A),ce=K(N);T(re),T(ce),T(Pi(re)<=16,`timezone name truncated to fit in TZNAME_MAX (${re})`),T(Pi(ce)<=16,`timezone name truncated to fit in TZNAME_MAX (${ce})`),N<A?(Zi(re,c,17),Zi(ce,u,17)):(Zi(re,u,17),Zi(ce,c,17))},zh=()=>performance.now(),Gh=()=>Date.now(),Gp=1,Hp=r=>r>=0&&r<=3;function Vp(r,a,c){if(a=Hl(a),!Hp(r))return 28;var u;if(r===0)u=Gh();else if(Gp)u=zh();else return 52;var p=Math.round(u*1e3*1e3);return Ct[c>>3]=BigInt(p),0}var Ma=[],Wp=(r,a)=>{T(Array.isArray(Ma)),T(a%16==0),Ma.length=0;for(var c;c=we[r++];){var u=String.fromCharCode(c),p=["d","f","i","p"];p.push("j"),T(p.includes(u),`Invalid character ${c}("${u}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var _=c!=105;_&=c!=112,a+=_&&a%8?4:0,Ma.push(c==112?Ue[a>>2]:c==106?Ct[a>>3]:c==105?ge[a>>2]:ct[a>>3]),a+=_?8:4}return Ma},Xp=(r,a,c)=>{var u=Wp(a,c);return T(qh.hasOwnProperty(r),`No EM_ASM constant found at address ${r}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),qh[r](...u)},$p=(r,a,c)=>Xp(r,a,c),Hh=()=>2147483648,qp=()=>Hh(),Yp=(r,a)=>(T(a,"alignment argument is required"),Math.ceil(r/a)*a),Zp=r=>{var a=Oe.buffer,c=(r-a.byteLength+65535)/65536|0;try{return Oe.grow(c),Ft(),1}catch(u){L(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${r} bytes, but got error: ${u}`)}},Jp=r=>{var a=we.length;r>>>=0,T(r>a);var c=Hh();if(r>c)return L(`Cannot enlarge memory, requested ${r} bytes, but the limit is ${c} bytes!`),!1;for(var u=1;u<=4;u*=2){var p=a*(1+.2/u);p=Math.min(p,r+100663296);var _=Math.min(c,Yp(Math.max(r,p),65536)),E=Zp(_);if(E)return!0}return L(`Failed to grow the heap from ${a} bytes to ${_} bytes, not enough memory!`),!1},Vl={},Kp=()=>f||"./this.program",cs=()=>{if(!cs.strings){var r=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:r,_:Kp()};for(var c in Vl)Vl[c]===void 0?delete a[c]:a[c]=Vl[c];var u=[];for(var c in a)u.push(`${c}=${a[c]}`);cs.strings=u}return cs.strings},jp=(r,a)=>{var c=0,u=0;for(var p of cs()){var _=a+c;Ue[r+u>>2]=_,c+=Zi(p,_,1/0)+1,u+=4}return 0},Qp=(r,a)=>{var c=cs();Ue[r>>2]=c.length;var u=0;for(var p of c)u+=Pi(p)+1;return Ue[a>>2]=u,0},Vh=0,Wh=()=>ae||Vh>0,em=r=>{M=r,Wh()||(t.onExit?.(r),D=!0),m(r,new Ce(r))},tm=(r,a)=>{if(M=r,M_(),Wh()&&!a){var c=`program exited (with status: ${r}), but keepRuntimeAlive() is set (counter=${Vh}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;De?.(c),L(c)}em(r)},nm=tm;function im(r){try{var a=Je.getStreamFromFD(r);return b.close(a),0}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var rm=(r,a,c,u)=>{for(var p=0,_=0;_<c;_++){var E=Ue[a>>2],A=Ue[a+4>>2];a+=8;var N=b.read(r,Be,E,A,u);if(N<0)return-1;if(p+=N,N<A)break;typeof u<"u"&&(u+=N)}return p};function sm(r,a,c,u){try{var p=Je.getStreamFromFD(r),_=rm(p,a,c);return Ue[u>>2]=_,0}catch(E){if(typeof b>"u"||E.name!=="ErrnoError")throw E;return E.errno}}function am(r,a,c,u){a=Hl(a);try{if(isNaN(a))return 61;var p=Je.getStreamFromFD(r);return b.llseek(p,a,c),Ct[u>>3]=BigInt(p.position),p.getdents&&a===0&&c===0&&(p.getdents=null),0}catch(_){if(typeof b>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var om=(r,a,c,u)=>{for(var p=0,_=0;_<c;_++){var E=Ue[a>>2],A=Ue[a+4>>2];a+=8;var N=b.write(r,Be,E,A,u);if(N<0)return-1;if(p+=N,N<A)break;typeof u<"u"&&(u+=N)}return p};function lm(r,a,c,u){try{var p=Je.getStreamFromFD(r),_=om(p,a,c);return Ue[u>>2]=_,0}catch(E){if(typeof b>"u"||E.name!=="ErrnoError")throw E;return E.errno}}var cm=r=>r,hm=r=>{var a=t["_"+r];return T(a,"Cannot call unknown function "+r+", make sure it is exported"),a},um=(r,a)=>{T(r.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),Be.set(r,a)},ba=r=>Qh(r),dm=r=>{var a=Pi(r)+1,c=ba(a);return Zi(r,c,a),c},Xh=(r,a,c,u,p)=>{var _={string:ye=>{var $e=0;return ye!=null&&ye!==0&&($e=dm(ye)),$e},array:ye=>{var $e=ba(ye.length);return um(ye,$e),$e}};function E(ye){return a==="string"?Ke(ye):a==="boolean"?!!ye:ye}var A=hm(r),N=[],W=0;if(T(a!=="array",'Return type should not be "array".'),u)for(var K=0;K<u.length;K++){var re=_[c[K]];re?(W===0&&(W=Y()),N[K]=re(u[K])):N[K]=u[K]}var ce=A(...N);function he(ye){return W!==0&&$(W),E(ye)}return ce=he(ce),ce},fm=(r,a,c,u)=>(...p)=>Xh(r,a,c,p,u),pm=(...r)=>b.createPath(...r),mm=(...r)=>b.unlink(...r),gm=(...r)=>b.createLazyFile(...r),_m=(...r)=>b.createDevice(...r),vm=r=>wa(r),ym=r=>ql(r),xm=r=>{var a=Y(),c=ba(4),u=ba(4);tu(r,c,u);var p=Ue[c>>2],_=Ue[u>>2],E=Ke(p);Gn(p);var A;return _&&(A=Ke(_),Gn(_)),$(a),[E,A]},$h=r=>xm(r);b.createPreloadedFile=je,b.staticInit(),Cf(),Of(),T(ei.length===10),t.noExitRuntime&&(ae=t.noExitRuntime),t.preloadPlugins&&(Le=t.preloadPlugins),t.print&&(k=t.print),t.printErr&&(L=t.printErr),t.wasmBinary&&(O=t.wasmBinary),bm(),t.arguments&&(d=t.arguments),t.thisProgram&&(f=t.thisProgram),T(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),T(typeof t.read>"u","Module.read option was removed"),T(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),T(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),T(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),T(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),T(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),T(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),T(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),T(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Pt,t.removeRunDependency=At,t.ccall=Xh,t.cwrap=fm,t.FS_createPreloadedFile=je,t.FS_unlink=mm,t.FS_createPath=pm,t.FS_createDevice=_m,t.FS=b,t.FS_createDataFile=He,t.FS_createLazyFile=gm,t.MEMFS=H;var Sm=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];Sm.forEach(Ge);var Mm=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];Mm.forEach(lt),t.incrementExceptionRefcount=vm,t.decrementExceptionRefcount=ym,t.getExceptionMessage=$h;function bm(){pe("fetchSettings")}var qh={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(r){Object.defineProperty(t,r,{get:function(){return t["get_"+r]()},set:function(a){},enumerable:!0,configurable:!0})})}},Yh=Q("___getTypeName"),Wl=Q("_malloc"),wm=Q("___cxa_free_exception"),Xl=Q("_fflush"),Gn=Q("_free"),$l=Q("_emscripten_stack_get_end"),Em=Q("_emscripten_stack_get_base"),Zh=Q("_strerror"),Se=Q("_setThrew"),Jh=Q("__emscripten_tempret_set"),Kh=Q("_emscripten_stack_init"),Tm=Q("_emscripten_stack_get_free"),jh=Q("__emscripten_stack_restore"),Qh=Q("__emscripten_stack_alloc"),eu=Q("_emscripten_stack_get_current"),ql=Q("___cxa_decrement_exception_refcount"),wa=Q("___cxa_increment_exception_refcount"),tu=Q("___get_exception_message"),nu=Q("___cxa_can_catch"),iu=Q("___cxa_get_exception_ptr");function Am(r){Yh=yt("__getTypeName",1),Wl=yt("malloc",1),wm=yt("__cxa_free_exception",1),Xl=yt("fflush",1),Gn=yt("free",1),$l=r.emscripten_stack_get_end,Em=r.emscripten_stack_get_base,Zh=yt("strerror",1),Se=yt("setThrew",2),Jh=yt("_emscripten_tempret_set",1),Kh=r.emscripten_stack_init,Tm=r.emscripten_stack_get_free,jh=r._emscripten_stack_restore,Qh=r._emscripten_stack_alloc,eu=r.emscripten_stack_get_current,ql=yt("__cxa_decrement_exception_refcount",1),wa=yt("__cxa_increment_exception_refcount",1),tu=yt("__get_exception_message",3),nu=yt("__cxa_can_catch",3),iu=yt("__cxa_get_exception_ptr",1)}var ru={__assert_fail:We,__cxa_begin_catch:Ht,__cxa_current_primary_exception:wn,__cxa_end_catch:ts,__cxa_find_matching_catch_2:mi,__cxa_find_matching_catch_3:ns,__cxa_find_matching_catch_4:aa,__cxa_rethrow:is,__cxa_rethrow_primary_exception:mr,__cxa_throw:oa,__cxa_uncaught_exceptions:la,__resumeException:$i,__syscall_dup3:nn,__syscall_fcntl64:xt,__syscall_fstat64:gi,__syscall_ioctl:rn,__syscall_lstat64:gr,__syscall_newfstatat:Kn,__syscall_openat:_i,__syscall_stat64:_t,_abort_js:qt,_embind_register_bigint:xf,_embind_register_bool:Sf,_embind_register_class:kf,_embind_register_class_class_function:Vf,_embind_register_class_constructor:Wf,_embind_register_class_function:Xf,_embind_register_class_property:$f,_embind_register_constant:qf,_embind_register_emval:Nh,_embind_register_enum:Zf,_embind_register_enum_value:Jf,_embind_register_float:jf,_embind_register_function:Qf,_embind_register_integer:ep,_embind_register_memory_view:tp,_embind_register_optional:ip,_embind_register_std_string:rp,_embind_register_std_wstring:up,_embind_register_user_type:dp,_embind_register_void:fp,_emscripten_throw_longjmp:pp,_emval_as:mp,_emval_as_int64:gp,_emval_call:_p,_emval_call_method:yp,_emval_decref:zl,_emval_get_global:xp,_emval_get_method_caller:bp,_emval_get_property:wp,_emval_incref:Ep,_emval_is_number:Tp,_emval_is_string:Ap,_emval_new_array:Rp,_emval_new_cstring:Cp,_emval_run_destructors:Pp,_emval_take_value:Ip,_emval_throw:Dp,_localtime_js:Bp,_mktime_js:kp,_tzset_js:zp,clock_time_get:Vp,emscripten_asm_const_int:$p,emscripten_date_now:Gh,emscripten_get_heap_max:qp,emscripten_get_now:zh,emscripten_resize_heap:Jp,environ_get:jp,environ_sizes_get:Qp,exit:nm,fd_close:im,fd_read:sm,fd_seek:am,fd_write:lm,invoke_ddd:c_,invoke_dddi:yg,invoke_dddidi:xg,invoke_ddidi:vg,invoke_di:Sg,invoke_didd:Qg,invoke_dii:cg,invoke_diii:Hm,invoke_diiii:_g,invoke_diiiidd:mg,invoke_diiiidi:Xm,invoke_diiiii:Um,invoke_diiiiii:Km,invoke_diiiiiii:Mg,invoke_diiiiiiiii:Zm,invoke_diiiiiiiiiiii:Jm,invoke_fiii:v_,invoke_i:Om,invoke_id:Ug,invoke_ii:Pm,invoke_iid:Lg,invoke_iidiii:ag,invoke_iidiiid:rg,invoke_iidiiiiidi:og,invoke_iif:d_,invoke_iii:Rm,invoke_iiid:lg,invoke_iiididdddddd:sg,invoke_iiidiiiiiiii:ig,invoke_iiii:Lm,invoke_iiiidddiiiii:wg,invoke_iiiii:Gm,invoke_iiiiid:Kg,invoke_iiiiii:Gg,invoke_iiiiiii:Ng,invoke_iiiiiiii:Dg,invoke_iiiiiiiidd:Yg,invoke_iiiiiiiii:pg,invoke_iiiiiiiiid:l_,invoke_iiiiiiiiii:kg,invoke_iiiiiiiiiidddiiiiiiiii:tg,invoke_iiiiiiiiiidddiiiiiiiiii:ng,invoke_iiiiiiiiiii:Og,invoke_iiiiiiiiiiii:y_,invoke_iiiiiiiiiiiii:__,invoke_iiij:zg,invoke_iiji:Bg,invoke_j:m_,invoke_ji:o_,invoke_jiiii:Hg,invoke_jij:n_,invoke_v:Dm,invoke_vi:Im,invoke_vid:Fg,invoke_viddd:Vg,invoke_vidddd:Wg,invoke_vidi:gg,invoke_vidiii:Qm,invoke_vif:f_,invoke_vii:Nm,invoke_viid:dg,invoke_viiddii:bg,invoke_viidi:ug,invoke_viidii:Wm,invoke_viidiii:Pg,invoke_viidiiid:Rg,invoke_viidiiiii:eg,invoke_viidiiiiidi:Ig,invoke_viidiiiiiiii:jm,invoke_viii:Cm,invoke_viiid:qm,invoke_viiidd:$g,invoke_viiidi:hg,invoke_viiididdddddd:Cg,invoke_viiidiiiiiiii:Ag,invoke_viiii:km,invoke_viiiid:Zg,invoke_viiiiddddii:Jg,invoke_viiiidi:h_,invoke_viiiifi:u_,invoke_viiiii:Fm,invoke_viiiiid:$m,invoke_viiiiidd:jg,invoke_viiiiii:Bm,invoke_viiiiiii:Vm,invoke_viiiiiiii:fg,invoke_viiiiiiiii:qg,invoke_viiiiiiiiii:e_,invoke_viiiiiiiiiidddiiiiiiiii:Eg,invoke_viiiiiiiiiidddiiiiiiiiii:Tg,invoke_viiiiiiiiiiid:Ym,invoke_viiiiiiiiiiii:r_,invoke_viiiiiiiiiiiii:s_,invoke_viiiiiiiiiiiiii:i_,invoke_viiiiiiiiiiiiiii:x_,invoke_viiiiiiiiiiiiiiiiii:a_,invoke_viiij:zm,invoke_viij:p_,invoke_viijii:g_,invoke_vij:t_,invoke_vijji:Xg,llvm_eh_typeid_for:cm},Ji=await Ee();function Rm(r,a,c){var u=Y();try{return Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function Cm(r,a,c,u){var p=Y();try{Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function Pm(r,a){var c=Y();try{return Me(r)(a)}catch(u){if($(c),!(u instanceof U))throw u;Se(1,0)}}function Im(r,a){var c=Y();try{Me(r)(a)}catch(u){if($(c),!(u instanceof U))throw u;Se(1,0)}}function Dm(r){var a=Y();try{Me(r)()}catch(c){if($(a),!(c instanceof U))throw c;Se(1,0)}}function Lm(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function Fm(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Nm(r,a,c){var u=Y();try{Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function Um(r,a,c,u,p,_){var E=Y();try{return Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Om(r){var a=Y();try{return Me(r)()}catch(c){if($(a),!(c instanceof U))throw c;Se(1,0)}}function Bm(r,a,c,u,p,_,E){var A=Y();try{Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function km(r,a,c,u,p){var _=Y();try{Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function zm(r,a,c,u,p){var _=Y();try{Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function Gm(r,a,c,u,p){var _=Y();try{return Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function Hm(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function Vm(r,a,c,u,p,_,E,A){var N=Y();try{Me(r)(a,c,u,p,_,E,A)}catch(W){if($(N),!(W instanceof U))throw W;Se(1,0)}}function Wm(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Xm(r,a,c,u,p,_,E){var A=Y();try{return Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function $m(r,a,c,u,p,_,E){var A=Y();try{Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function qm(r,a,c,u,p){var _=Y();try{Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function Ym(r,a,c,u,p,_,E,A,N,W,K,re,ce){var he=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce)}catch(ye){if($(he),!(ye instanceof U))throw ye;Se(1,0)}}function Zm(r,a,c,u,p,_,E,A,N,W){var K=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W)}catch(re){if($(K),!(re instanceof U))throw re;Se(1,0)}}function Jm(r,a,c,u,p,_,E,A,N,W,K,re,ce){var he=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce)}catch(ye){if($(he),!(ye instanceof U))throw ye;Se(1,0)}}function Km(r,a,c,u,p,_,E){var A=Y();try{return Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function jm(r,a,c,u,p,_,E,A,N,W,K,re){var ce=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re)}catch(he){if($(ce),!(he instanceof U))throw he;Se(1,0)}}function Qm(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function eg(r,a,c,u,p,_,E,A,N){var W=Y();try{Me(r)(a,c,u,p,_,E,A,N)}catch(K){if($(W),!(K instanceof U))throw K;Se(1,0)}}function tg(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt){var an=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt)}catch(Et){if($(an),!(Et instanceof U))throw Et;Se(1,0)}}function ng(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt,an){var Et=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt,an)}catch(ti){if($(Et),!(ti instanceof U))throw ti;Se(1,0)}}function ig(r,a,c,u,p,_,E,A,N,W,K,re){var ce=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re)}catch(he){if($(ce),!(he instanceof U))throw he;Se(1,0)}}function rg(r,a,c,u,p,_,E){var A=Y();try{return Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function sg(r,a,c,u,p,_,E,A,N,W,K,re){var ce=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re)}catch(he){if($(ce),!(he instanceof U))throw he;Se(1,0)}}function ag(r,a,c,u,p,_){var E=Y();try{return Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function og(r,a,c,u,p,_,E,A,N,W){var K=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W)}catch(re){if($(K),!(re instanceof U))throw re;Se(1,0)}}function lg(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function cg(r,a,c){var u=Y();try{return Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function hg(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function ug(r,a,c,u,p){var _=Y();try{Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function dg(r,a,c,u){var p=Y();try{Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function fg(r,a,c,u,p,_,E,A,N){var W=Y();try{Me(r)(a,c,u,p,_,E,A,N)}catch(K){if($(W),!(K instanceof U))throw K;Se(1,0)}}function pg(r,a,c,u,p,_,E,A,N){var W=Y();try{return Me(r)(a,c,u,p,_,E,A,N)}catch(K){if($(W),!(K instanceof U))throw K;Se(1,0)}}function mg(r,a,c,u,p,_,E){var A=Y();try{return Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function gg(r,a,c,u){var p=Y();try{Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function _g(r,a,c,u,p){var _=Y();try{return Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function vg(r,a,c,u,p){var _=Y();try{return Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function yg(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function xg(r,a,c,u,p,_){var E=Y();try{return Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Sg(r,a){var c=Y();try{return Me(r)(a)}catch(u){if($(c),!(u instanceof U))throw u;Se(1,0)}}function Mg(r,a,c,u,p,_,E,A){var N=Y();try{return Me(r)(a,c,u,p,_,E,A)}catch(W){if($(N),!(W instanceof U))throw W;Se(1,0)}}function bg(r,a,c,u,p,_,E){var A=Y();try{Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function wg(r,a,c,u,p,_,E,A,N,W,K,re){var ce=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re)}catch(he){if($(ce),!(he instanceof U))throw he;Se(1,0)}}function Eg(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt,an){var Et=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt,an)}catch(ti){if($(Et),!(ti instanceof U))throw ti;Se(1,0)}}function Tg(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt,an,Et){var ti=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It,vt,sn,Wt,an,Et)}catch(au){if($(ti),!(au instanceof U))throw au;Se(1,0)}}function Ag(r,a,c,u,p,_,E,A,N,W,K,re,ce){var he=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce)}catch(ye){if($(he),!(ye instanceof U))throw ye;Se(1,0)}}function Rg(r,a,c,u,p,_,E,A){var N=Y();try{Me(r)(a,c,u,p,_,E,A)}catch(W){if($(N),!(W instanceof U))throw W;Se(1,0)}}function Cg(r,a,c,u,p,_,E,A,N,W,K,re,ce){var he=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce)}catch(ye){if($(he),!(ye instanceof U))throw ye;Se(1,0)}}function Pg(r,a,c,u,p,_,E){var A=Y();try{Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function Ig(r,a,c,u,p,_,E,A,N,W,K){var re=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K)}catch(ce){if($(re),!(ce instanceof U))throw ce;Se(1,0)}}function Dg(r,a,c,u,p,_,E,A){var N=Y();try{return Me(r)(a,c,u,p,_,E,A)}catch(W){if($(N),!(W instanceof U))throw W;Se(1,0)}}function Lg(r,a,c){var u=Y();try{return Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function Fg(r,a,c){var u=Y();try{Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function Ng(r,a,c,u,p,_,E){var A=Y();try{return Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function Ug(r,a){var c=Y();try{return Me(r)(a)}catch(u){if($(c),!(u instanceof U))throw u;Se(1,0)}}function Og(r,a,c,u,p,_,E,A,N,W,K){var re=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K)}catch(ce){if($(re),!(ce instanceof U))throw ce;Se(1,0)}}function Bg(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function kg(r,a,c,u,p,_,E,A,N,W){var K=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W)}catch(re){if($(K),!(re instanceof U))throw re;Se(1,0)}}function zg(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function Gg(r,a,c,u,p,_){var E=Y();try{return Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Hg(r,a,c,u,p){var _=Y();try{return Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;return Se(1,0),0n}}function Vg(r,a,c,u,p){var _=Y();try{Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function Wg(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Xg(r,a,c,u,p){var _=Y();try{Me(r)(a,c,u,p)}catch(E){if($(_),!(E instanceof U))throw E;Se(1,0)}}function $g(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function qg(r,a,c,u,p,_,E,A,N,W){var K=Y();try{Me(r)(a,c,u,p,_,E,A,N,W)}catch(re){if($(K),!(re instanceof U))throw re;Se(1,0)}}function Yg(r,a,c,u,p,_,E,A,N,W){var K=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W)}catch(re){if($(K),!(re instanceof U))throw re;Se(1,0)}}function Zg(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function Jg(r,a,c,u,p,_,E,A,N,W,K){var re=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K)}catch(ce){if($(re),!(ce instanceof U))throw ce;Se(1,0)}}function Kg(r,a,c,u,p,_){var E=Y();try{return Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function jg(r,a,c,u,p,_,E,A){var N=Y();try{Me(r)(a,c,u,p,_,E,A)}catch(W){if($(N),!(W instanceof U))throw W;Se(1,0)}}function Qg(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function e_(r,a,c,u,p,_,E,A,N,W,K){var re=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K)}catch(ce){if($(re),!(ce instanceof U))throw ce;Se(1,0)}}function t_(r,a,c){var u=Y();try{Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function n_(r,a,c){var u=Y();try{return Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;return Se(1,0),0n}}function i_(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye){var $e=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye)}catch(ot){if($($e),!(ot instanceof U))throw ot;Se(1,0)}}function r_(r,a,c,u,p,_,E,A,N,W,K,re,ce){var he=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce)}catch(ye){if($(he),!(ye instanceof U))throw ye;Se(1,0)}}function s_(r,a,c,u,p,_,E,A,N,W,K,re,ce,he){var ye=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he)}catch($e){if($(ye),!($e instanceof U))throw $e;Se(1,0)}}function a_(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It){var vt=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e,ot,at,It)}catch(sn){if($(vt),!(sn instanceof U))throw sn;Se(1,0)}}function o_(r,a){var c=Y();try{return Me(r)(a)}catch(u){if($(c),!(u instanceof U))throw u;return Se(1,0),0n}}function l_(r,a,c,u,p,_,E,A,N,W){var K=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W)}catch(re){if($(K),!(re instanceof U))throw re;Se(1,0)}}function c_(r,a,c){var u=Y();try{return Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function h_(r,a,c,u,p,_,E){var A=Y();try{Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function u_(r,a,c,u,p,_,E){var A=Y();try{Me(r)(a,c,u,p,_,E)}catch(N){if($(A),!(N instanceof U))throw N;Se(1,0)}}function d_(r,a,c){var u=Y();try{return Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function f_(r,a,c){var u=Y();try{Me(r)(a,c)}catch(p){if($(u),!(p instanceof U))throw p;Se(1,0)}}function p_(r,a,c,u){var p=Y();try{Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function m_(r){var a=Y();try{return Me(r)()}catch(c){if($(a),!(c instanceof U))throw c;return Se(1,0),0n}}function g_(r,a,c,u,p,_){var E=Y();try{Me(r)(a,c,u,p,_)}catch(A){if($(E),!(A instanceof U))throw A;Se(1,0)}}function __(r,a,c,u,p,_,E,A,N,W,K,re,ce){var he=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce)}catch(ye){if($(he),!(ye instanceof U))throw ye;Se(1,0)}}function v_(r,a,c,u){var p=Y();try{return Me(r)(a,c,u)}catch(_){if($(p),!(_ instanceof U))throw _;Se(1,0)}}function y_(r,a,c,u,p,_,E,A,N,W,K,re){var ce=Y();try{return Me(r)(a,c,u,p,_,E,A,N,W,K,re)}catch(he){if($(ce),!(he instanceof U))throw he;Se(1,0)}}function x_(r,a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e){var ot=Y();try{Me(r)(a,c,u,p,_,E,A,N,W,K,re,ce,he,ye,$e)}catch(at){if($(ot),!(at instanceof U))throw at;Se(1,0)}}var su;function S_(){Kh(),z()}function Yl(){if(Xt>0){tn=Yl;return}if(S_(),bn(),Xt>0){tn=Yl;return}function r(){T(!su),su=!0,t.calledRun=!0,!D&&(Jt(),de?.(t),t.onRuntimeInitialized?.(),ue("onRuntimeInitialized"),T(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),gn())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),r()},1)):r(),Z()}function M_(){var r=k,a=L,c=!1;k=L=u=>{c=!0};try{Xl(0),["stdout","stderr"].forEach(u=>{var p=b.analyzePath("/dev/"+u);if(p){var _=p.object,E=_.rdev,A=ne.ttys[E];A?.output?.length&&(c=!0)}})}catch{}k=r,L=a,c&&Re("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function b_(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();ue("preInit")}b_(),Yl(),en?e=t:e=new Promise((r,a)=>{de=r,De=a});for(let r of Object.keys(t))r in i||Object.defineProperty(i,r,{configurable:!0,get(){be(`Access to module property ('${r}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),ou=w_;var Ki="0.9 0.005 0.0001",_r={solid:{id:"solid",label:"\u666E\u901A\u5899",description:"\u6C89\u7A33\u7684\u5B9E\u4F53\u5899\uFF0C\u8F7B\u8F7B\u78B0\u4E00\u4E0B\u5C31\u4F1A\u6539\u53D8\u65B9\u5411\u3002",color:"#69d8ff",solref:"0.005 1",solimp:"0.95 0.99 0.001",friction:"0.9 0.005 0.0001",restitution:.16},bouncy:{id:"bouncy",label:"\u5F39\u6027\u5899",description:"\u5E26\u5F39\u6027\u7684\u7425\u73C0\u8272\u5899\uFF0C\u78B0\u649E\u540E\u4F1A\u628A\u5C0F\u7403\u5F39\u5F00\u3002",color:"#ffb347",solref:"-12000 -12",solimp:"0.95 0.99 0.001",friction:"0.9 0.005 0.0001",restitution:.86}},lu=[{id:"level-01",index:1,name:"\u6298\u7EBF\u6ED1\u9053",eyebrow:"\u5173\u5361 01 \xB7 \u5165\u95E8",halfSize:3,ballRadius:.17,start:{x:-2.25,y:-2.25},goal:{x:2.24,y:2.12,radius:.38},walls:[{id:"a",type:"solid",x:-1.35,y:-1.15,hx:1.65,hy:.07},{id:"b",type:"bouncy",x:1.36,y:-1.68,hx:.07,hy:1.32},{id:"c",type:"solid",x:1.5,y:.86,hx:1.5,hy:.07},{id:"d",type:"bouncy",x:-.92,y:2.27,hx:.07,hy:.73},{id:"e",type:"solid",x:1.58,y:2.32,hx:.07,hy:.68}]}];var T_=120,Aa=1/T_,cu=4,A_=Aa/cu,Ea=9.81;function St(i){return Number(i).toFixed(9).replace(/0+$/,"").replace(/\.$/,"")}function R_(i){let e=_r[i.type]??_r.solid;return`    <geom name="wall_${i.id}" type="box" size="${St(i.hx)} ${St(i.hy)} ${St(.34/2)}" pos="${St(i.x)} ${St(i.y)} ${St(.34/2)}" friction="${e.friction}" solref="${e.solref}" solimp="${e.solimp}"/>`}function C_(i){let e=i.halfSize,t=.08,n=.34,s=e+t,o=i.ballRadius,l=o+.004,h=[`    <geom name="border_top" type="box" size="${St(s)} ${St(t)} ${St(n/2)}" pos="0 ${St(s)} ${St(n/2)}" friction="${Ki}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,`    <geom name="border_bottom" type="box" size="${St(s)} ${St(t)} ${St(n/2)}" pos="0 ${St(-s)} ${St(n/2)}" friction="${Ki}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,`    <geom name="border_left" type="box" size="${St(t)} ${St(s)} ${St(n/2)}" pos="${St(-s)} 0 ${St(n/2)}" friction="${Ki}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,`    <geom name="border_right" type="box" size="${St(t)} ${St(s)} ${St(n/2)}" pos="${St(s)} 0 ${St(n/2)}" friction="${Ki}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`].join(`
`);return`<mujoco model="tilt-maze-${i.id}">
  <option timestep="${A_.toFixed(10)}" gravity="0 0 ${-Ea}" integrator="implicitfast" cone="elliptic" solver="Newton" iterations="80" tolerance="1e-9" impratio="1"/>
  <visual>
    <global offwidth="1280" offheight="720"/>
    <quality shadowsize="2048"/>
  </visual>
  <worldbody>
    <geom name="floor" type="box" size="${St(s+.02)} ${St(s+.02)} 0.1" pos="0 0 -0.1" friction="${Ki}" solref="0.005 1" solimp="0.9 0.95 0.001"/>
${h}
${i.walls.map(R_).join(`
`)}
    <body name="ball" pos="${St(i.start.x)} ${St(i.start.y)} ${St(l)}">
      <freejoint name="ball_free"/>
      <geom name="ball" type="sphere" size="${St(o)}" density="${St(800)}" friction="${Ki}" solref="0.005 1" solimp="0.95 0.99 0.001"/>
    </body>
  </worldbody>
</mujoco>`}var Ta=class{constructor(e,t){this.mujoco=e,this.level=t,this.xml=C_(t),this.model=e.MjModel.from_xml_string(this.xml),this.data=new e.MjData(this.model),this.ballBodyId=this.model.body("ball").id,this.ballGeomId=this.model.geom("ball").id,this.baseZ=t.ballRadius+.004,this.reset()}reset(){let{mujoco:e,model:t,data:n,level:s}=this;e.mj_resetData(t,n),n.qpos[0]=s.start.x,n.qpos[1]=s.start.y,n.qpos[2]=this.baseZ,n.qpos[3]=1,n.qpos[4]=0,n.qpos[5]=0,n.qpos[6]=0;for(let o=0;o<t.nv;o+=1)n.qvel[o]=0;this.setTilt(0,0),e.mj_forward(t,n)}setTilt(e,t){this.rx=e,this.ry=t;let n=Math.sin(e),s=Math.sin(t),o=Math.cos(e),l=Math.cos(t),h=this.model.opt.gravity;h[0]=Ea*s*o,h[1]=-Ea*n,h[2]=-Ea*o*l}tick(){for(let e=0;e<cu;e+=1)this.mujoco.mj_step(this.model,this.data)}getBallState(){let e=this.data.qpos,t=this.data.qvel;return{x:e[0],y:e[1],z:e[2],qw:e[3],qx:e[4],qy:e[5],qz:e[6],vx:t[0],vy:t[1],vz:t[2],speed:Math.hypot(t[0],t[1],t[2])}}teleportBall(e,t){let n=this.data;n.qpos[0]=e,n.qpos[1]=t,n.qpos[2]=this.baseZ,n.qpos[3]=1,n.qpos[4]=0,n.qpos[5]=0,n.qpos[6]=0;for(let s=0;s<this.model.nv;s+=1)n.qvel[s]=0;this.mujoco.mj_forward(this.model,n)}isAtGoal(){let e=this.data.qpos,t=e[0]-this.level.goal.x,n=e[1]-this.level.goal.y;return Math.hypot(t,n)<=this.level.goal.radius}dispose(){this.data&&this.data.delete(),this.model&&this.model.delete(),this.data=null,this.model=null}};var zu=0,Rc=1,Gu=2;var ar=1,Hu=2,$r=3,Hi=0,on=1,Sn=2,or=0,qr=1,hi=2,Cc=3,Pc=4,Vu=5;var lr=100,Wu=101,Xu=102,$u=103,qu=104,Yu=200,Zu=201,Ju=202,Ku=203,Ic=204,Dc=205,ju=206,Qu=207,ed=208,td=209,nd=210,id=211,rd=212,sd=213,ad=214,ro=0,so=1,ao=2,Fr=3,oo=4,lo=5,co=6,ho=7,Lo=0,od=1,ld=2,ui=0,Lc=1,Fc=2,Nc=3,Vs=4,Uc=5,Oc=6,Bc=7;var kc=300,Ai=301,Vi=302,Ws=303,Xs=304,rr=1e3,ri=1001,uo=1002,Gt=1003,Fo=1004;var zc=1005;var vn=1006,cd=1007;var cr=1008;var Mn=1009,Gc=1010,Hc=1011,Yr=1012,No=1013,Yn=1014,In=1015,Zn=1016,Uo=1017,Oo=1018,hr=1020,Vc=35902,Wc=35899,Xc=1021,$c=1022,Jn=1023,si=1026,di=1027,Bo=1028,ko=1029,Wi=1030,zo=1031;var Go=1033,$s=33776,qs=33777,Ys=33778,Zs=33779,Ho=35840,Vo=35841,Wo=35842,Xo=35843,$o=36196,qo=37492,Yo=37496,Zo=37488,Jo=37489,Js=37490,Ko=37491,jo=37808,Qo=37809,el=37810,tl=37811,nl=37812,il=37813,rl=37814,sl=37815,al=37816,ol=37817,ll=37818,cl=37819,hl=37820,ul=37821,dl=36492,fl=36494,pl=36495,ml=36283,gl=36284,Ks=36285,_l=36286;var gs=2300,fo=2301,no=2302,yc=2303,xc=2400,Sc=2401,Mc=2402;var hd=3200;var js=0,ud=1,Ri="",un="srgb",_s="srgb-linear",vs="linear",Tt="srgb";var io=7680;var dd=519,fd=512,pd=513,md=514,qc=515,gd=516,_d=517,Yc=518,Zc=519,vd=35044;var Jc="300 es",Nn=2e3,Nr=2001;function P_(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var I_={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(I_.Float16Array=Float16Array);function D_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yd(){let i=ys("canvas");return i.style.display="block",i}var hu={},Ur=null;function Kc(...i){let e="THREE."+i.shift();Ur?Ur("log",e,...i):console.log(e,...i)}function xd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=xd(i);let e="THREE."+i.shift();if(Ur)Ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Qe(...i){i=xd(i);let e="THREE."+i.shift();if(Ur)Ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Un(...i){let e=i.join(" ");e in hu||(hu[e]=!0,et(...i))}function Sd(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var Md={[ro]:ro,[ao]:co,[oo]:oo,[Fr]:lo,[so]:so,[co]:ao,[ho]:ho,[lo]:Fr},ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,e);e.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,po=180/Math.PI;function Qs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[e&255]+cn[e>>8&255]+"-"+cn[e>>16&15|64]+cn[e>>24&255]+"-"+cn[t&63|128]+cn[t>>8&255]+"-"+cn[t>>16&255]+cn[t>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function L_(i,e){return(i%e+e)%e}function Jl(i,e,t){return(1-t)*i+t*e}function vl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function F_(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function N_(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=jc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var st=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*s+e.x,this.y=o*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,l,h){let d=n[s+0],f=n[s+1],m=n[s+2],x=n[s+3],g=o[l+0],y=o[l+1],w=o[l+2],P=o[l+3];if(x!==P||d!==g||f!==y||m!==w){let S=d*g+f*y+m*w+x*P;S<0&&(g=-g,y=-y,w=-w,P=-P,S=-S);let v=1-h;if(S<.9995){let I=Math.acos(S),k=Math.sin(I);v=Math.sin(v*I)/k,h=Math.sin(h*I)/k,d=d*v+g*h,f=f*v+y*h,m=m*v+w*h,x=x*v+P*h}else{d=d*v+g*h,f=f*v+y*h,m=m*v+w*h,x=x*v+P*h;let I=1/Math.sqrt(d*d+f*f+m*m+x*x);d*=I,f*=I,m*=I,x*=I}}e[t]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x}static multiplyQuaternionsFlat(e,t,n,s,o,l){let h=n[s],d=n[s+1],f=n[s+2],m=n[s+3],x=o[l],g=o[l+1],y=o[l+2],w=o[l+3];return e[t]=h*w+m*x+d*y-f*g,e[t+1]=d*w+m*g+f*x-h*y,e[t+2]=f*w+m*y+h*g-d*x,e[t+3]=m*w-h*x-d*g-f*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,l=e._order,h=Math.cos,d=Math.sin,f=h(n/2),m=h(s/2),x=h(o/2),g=d(n/2),y=d(s/2),w=d(o/2);switch(l){case"XYZ":this._x=g*m*x+f*y*w,this._y=f*y*x-g*m*w,this._z=f*m*w+g*y*x,this._w=f*m*x-g*y*w;break;case"YXZ":this._x=g*m*x+f*y*w,this._y=f*y*x-g*m*w,this._z=f*m*w-g*y*x,this._w=f*m*x+g*y*w;break;case"ZXY":this._x=g*m*x-f*y*w,this._y=f*y*x+g*m*w,this._z=f*m*w+g*y*x,this._w=f*m*x-g*y*w;break;case"ZYX":this._x=g*m*x-f*y*w,this._y=f*y*x+g*m*w,this._z=f*m*w-g*y*x,this._w=f*m*x+g*y*w;break;case"YZX":this._x=g*m*x+f*y*w,this._y=f*y*x+g*m*w,this._z=f*m*w-g*y*x,this._w=f*m*x-g*y*w;break;case"XZY":this._x=g*m*x-f*y*w,this._y=f*y*x-g*m*w,this._z=f*m*w+g*y*x,this._w=f*m*x+g*y*w;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],l=t[1],h=t[5],d=t[9],f=t[2],m=t[6],x=t[10],g=n+h+x;if(g>0){let y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(m-d)*y,this._y=(o-f)*y,this._z=(l-s)*y}else if(n>h&&n>x){let y=2*Math.sqrt(1+n-h-x);this._w=(m-d)/y,this._x=.25*y,this._y=(s+l)/y,this._z=(o+f)/y}else if(h>x){let y=2*Math.sqrt(1+h-n-x);this._w=(o-f)/y,this._x=(s+l)/y,this._y=.25*y,this._z=(d+m)/y}else{let y=2*Math.sqrt(1+x-n-h);this._w=(l-s)/y,this._x=(o+f)/y,this._y=(d+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=t._x,d=t._y,f=t._z,m=t._w;return this._x=n*m+l*h+s*f-o*d,this._y=s*m+l*d+o*h-n*f,this._z=o*m+l*f+n*d-s*h,this._w=l*m-n*h-s*d-o*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=this.dot(e);h<0&&(n=-n,s=-s,o=-o,l=-l,h=-h);let d=1-t;if(h<.9995){let f=Math.acos(h),m=Math.sin(f);d=Math.sin(d*f)/m,t=Math.sin(t*f)/m,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,l=e.y,h=e.z,d=e.w,f=2*(l*s-h*n),m=2*(h*t-o*s),x=2*(o*n-l*t);return this.x=t+d*f+l*x-h*m,this.y=n+d*m+h*f-o*x,this.z=s+d*x+o*m-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,l=t.x,h=t.y,d=t.z;return this.x=s*d-o*h,this.y=o*l-n*d,this.z=n*h-s*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Kl.copy(this).projectOnVector(e),this.sub(Kl)}reflect(e){return this.sub(Kl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new J,uu=new Rn,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,o,l,h,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,d,f)}set(e,t,n,s,o,l,h,d,f){let m=this.elements;return m[0]=e,m[1]=s,m[2]=h,m[3]=t,m[4]=o,m[5]=d,m[6]=n,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[3],d=n[6],f=n[1],m=n[4],x=n[7],g=n[2],y=n[5],w=n[8],P=s[0],S=s[3],v=s[6],I=s[1],k=s[4],L=s[7],O=s[2],D=s[5],M=s[8];return o[0]=l*P+h*I+d*O,o[3]=l*S+h*k+d*D,o[6]=l*v+h*L+d*M,o[1]=f*P+m*I+x*O,o[4]=f*S+m*k+x*D,o[7]=f*v+m*L+x*M,o[2]=g*P+y*I+w*O,o[5]=g*S+y*k+w*D,o[8]=g*v+y*L+w*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8];return t*l*m-t*h*f-n*o*m+n*h*d+s*o*f-s*l*d}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],x=m*l-h*f,g=h*d-m*o,y=f*o-l*d,w=t*x+n*g+s*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=x*P,e[1]=(s*f-m*n)*P,e[2]=(h*n-s*l)*P,e[3]=g*P,e[4]=(m*t-s*d)*P,e[5]=(s*o-h*t)*P,e[6]=y*P,e[7]=(n*d-f*t)*P,e[8]=(l*t-n*o)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,l,h){let d=Math.cos(o),f=Math.sin(o);return this.set(n*d,n*f,-n*(d*l+f*h)+l+e,-s*f,s*d,-s*(-f*l+d*h)+h+t,0,0,1),this}scale(e,t){return Un("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jl.makeScale(e,t)),this}rotate(e){return Un("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jl.makeRotation(-e)),this}translate(e,t){return Un("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},jl=new it,du=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fu=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U_(){let i={enabled:!0,workingColorSpace:_s,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Tt&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Tt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?vs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_s]:{primaries:e,whitePoint:n,transfer:vs,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:du,fromXYZ:fu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var gt=U_();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,mo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=ys("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ys("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=bi(o[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bi(t[n]/255)*255):t[n]=bi(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},O_=0,Or=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O_++}),this.uuid=Qs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,h=s.length;l<h;l++)s[l].isDataTexture?o.push(Ql(s[l].image)):o.push(Ql(s[l]))}else o=Ql(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?mo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var B_=0,ec=new J,yn=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ri,s=ri,o=vn,l=cr,h=Jn,d=Mn,f=i.DEFAULT_ANISOTROPY,m=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=Qs(),this.name="",this.source=new Or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ec).x}get height(){return this.source.getSize(ec).y}get depth(){return this.source.getSize(ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rr:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rr:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=kc;yn.DEFAULT_ANISOTROPY=1;var Ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,d=e.elements,f=d[0],m=d[4],x=d[8],g=d[1],y=d[5],w=d[9],P=d[2],S=d[6],v=d[10];if(Math.abs(m-g)<.01&&Math.abs(x-P)<.01&&Math.abs(w-S)<.01){if(Math.abs(m+g)<.1&&Math.abs(x+P)<.1&&Math.abs(w+S)<.1&&Math.abs(f+y+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let k=(f+1)/2,L=(y+1)/2,O=(v+1)/2,D=(m+g)/4,M=(x+P)/4,T=(w+S)/4;return k>L&&k>O?k<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(k),s=D/n,o=M/n):L>O?L<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(L),n=D/s,o=T/s):O<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(O),n=M/o,s=T/o),this.set(n,s,o,t),this}let I=Math.sqrt((S-w)*(S-w)+(x-P)*(x-P)+(g-m)*(g-m));return Math.abs(I)<.001&&(I=1),this.x=(S-w)/I,this.y=(x-P)/I,this.z=(g-m)/I,this.w=Math.acos((f+y+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},go=class extends ai{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new yn({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],d=h.images?h.images[0]:h.image;d.width=e,d.height=t,d.depth=n,h.isData3DTexture!==!0&&(h.isArrayTexture=d.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Or(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends go{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xs=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _o=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Gt,this.minFilter=Gt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Dt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,o,l,h,d,f,m,x,g,y,w,P,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,d,f,m,x,g,y,w,P,S)}set(e,t,n,s,o,l,h,d,f,m,x,g,y,w,P,S){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=o,v[5]=l,v[9]=h,v[13]=d,v[2]=f,v[6]=m,v[10]=x,v[14]=g,v[3]=y,v[7]=w,v[11]=P,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),o=1/xr.setFromMatrixColumn(e,1).length(),l=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,l=Math.cos(n),h=Math.sin(n),d=Math.cos(s),f=Math.sin(s),m=Math.cos(o),x=Math.sin(o);if(e.order==="XYZ"){let g=l*m,y=l*x,w=h*m,P=h*x;t[0]=d*m,t[4]=-d*x,t[8]=f,t[1]=y+w*f,t[5]=g-P*f,t[9]=-h*d,t[2]=P-g*f,t[6]=w+y*f,t[10]=l*d}else if(e.order==="YXZ"){let g=d*m,y=d*x,w=f*m,P=f*x;t[0]=g+P*h,t[4]=w*h-y,t[8]=l*f,t[1]=l*x,t[5]=l*m,t[9]=-h,t[2]=y*h-w,t[6]=P+g*h,t[10]=l*d}else if(e.order==="ZXY"){let g=d*m,y=d*x,w=f*m,P=f*x;t[0]=g-P*h,t[4]=-l*x,t[8]=w+y*h,t[1]=y+w*h,t[5]=l*m,t[9]=P-g*h,t[2]=-l*f,t[6]=h,t[10]=l*d}else if(e.order==="ZYX"){let g=l*m,y=l*x,w=h*m,P=h*x;t[0]=d*m,t[4]=w*f-y,t[8]=g*f+P,t[1]=d*x,t[5]=P*f+g,t[9]=y*f-w,t[2]=-f,t[6]=h*d,t[10]=l*d}else if(e.order==="YZX"){let g=l*d,y=l*f,w=h*d,P=h*f;t[0]=d*m,t[4]=P-g*x,t[8]=w*x+y,t[1]=x,t[5]=l*m,t[9]=-h*m,t[2]=-f*m,t[6]=y*x+w,t[10]=g-P*x}else if(e.order==="XZY"){let g=l*d,y=l*f,w=h*d,P=h*f;t[0]=d*m,t[4]=-x,t[8]=f*m,t[1]=g*x+P,t[5]=l*m,t[9]=y*x-w,t[2]=w*x-y,t[6]=h*m,t[10]=P*x+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(k_,e,z_)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Di.crossVectors(n,En),Di.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Di.crossVectors(n,En)),Di.normalize(),Ra.crossVectors(En,Di),s[0]=Di.x,s[4]=Ra.x,s[8]=En.x,s[1]=Di.y,s[5]=Ra.y,s[9]=En.y,s[2]=Di.z,s[6]=Ra.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[4],d=n[8],f=n[12],m=n[1],x=n[5],g=n[9],y=n[13],w=n[2],P=n[6],S=n[10],v=n[14],I=n[3],k=n[7],L=n[11],O=n[15],D=s[0],M=s[4],T=s[8],q=s[12],z=s[1],Z=s[5],U=s[9],X=s[13],te=s[2],ie=s[6],ue=s[10],Q=s[14],pe=s[3],se=s[7],me=s[11],Fe=s[15];return o[0]=l*D+h*z+d*te+f*pe,o[4]=l*M+h*Z+d*ie+f*se,o[8]=l*T+h*U+d*ue+f*me,o[12]=l*q+h*X+d*Q+f*Fe,o[1]=m*D+x*z+g*te+y*pe,o[5]=m*M+x*Z+g*ie+y*se,o[9]=m*T+x*U+g*ue+y*me,o[13]=m*q+x*X+g*Q+y*Fe,o[2]=w*D+P*z+S*te+v*pe,o[6]=w*M+P*Z+S*ie+v*se,o[10]=w*T+P*U+S*ue+v*me,o[14]=w*q+P*X+S*Q+v*Fe,o[3]=I*D+k*z+L*te+O*pe,o[7]=I*M+k*Z+L*ie+O*se,o[11]=I*T+k*U+L*ue+O*me,o[15]=I*q+k*X+L*Q+O*Fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],l=e[1],h=e[5],d=e[9],f=e[13],m=e[2],x=e[6],g=e[10],y=e[14],w=e[3],P=e[7],S=e[11],v=e[15],I=d*y-f*g,k=h*y-f*x,L=h*g-d*x,O=l*y-f*m,D=l*g-d*m,M=l*x-h*m;return t*(P*I-S*k+v*L)-n*(w*I-S*O+v*D)+s*(w*k-P*O+v*M)-o*(w*L-P*D+S*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],l=e[5],h=e[9],d=e[2],f=e[6],m=e[10];return t*(l*m-h*f)-n*(o*m-h*d)+s*(o*f-l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],x=e[9],g=e[10],y=e[11],w=e[12],P=e[13],S=e[14],v=e[15],I=t*h-n*l,k=t*d-s*l,L=t*f-o*l,O=n*d-s*h,D=n*f-o*h,M=s*f-o*d,T=m*P-x*w,q=m*S-g*w,z=m*v-y*w,Z=x*S-g*P,U=x*v-y*P,X=g*v-y*S,te=I*X-k*U+L*Z+O*z-D*q+M*T;if(te===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ie=1/te;return e[0]=(h*X-d*U+f*Z)*ie,e[1]=(s*U-n*X-o*Z)*ie,e[2]=(P*M-S*D+v*O)*ie,e[3]=(g*D-x*M-y*O)*ie,e[4]=(d*z-l*X-f*q)*ie,e[5]=(t*X-s*z+o*q)*ie,e[6]=(S*L-w*M-v*k)*ie,e[7]=(m*M-g*L+y*k)*ie,e[8]=(l*U-h*z+f*T)*ie,e[9]=(n*z-t*U-o*T)*ie,e[10]=(w*D-P*L+v*I)*ie,e[11]=(x*L-m*D-y*I)*ie,e[12]=(h*q-l*Z-d*T)*ie,e[13]=(t*Z-n*q+s*T)*ie,e[14]=(P*k-w*O-S*I)*ie,e[15]=(m*O-x*k+g*I)*ie,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,l=e.x,h=e.y,d=e.z,f=o*l,m=o*h;return this.set(f*l+n,f*h-s*d,f*d+s*h,0,f*h+s*d,m*h+n,m*d-s*l,0,f*d-s*h,m*d+s*l,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,l){return this.set(1,n,o,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,l=t._y,h=t._z,d=t._w,f=o+o,m=l+l,x=h+h,g=o*f,y=o*m,w=o*x,P=l*m,S=l*x,v=h*x,I=d*f,k=d*m,L=d*x,O=n.x,D=n.y,M=n.z;return s[0]=(1-(P+v))*O,s[1]=(y+L)*O,s[2]=(w-k)*O,s[3]=0,s[4]=(y-L)*D,s[5]=(1-(g+v))*D,s[6]=(S+I)*D,s[7]=0,s[8]=(w+k)*M,s[9]=(S-I)*M,s[10]=(1-(g+P))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=xr.set(s[0],s[1],s[2]).length(),h=xr.set(s[4],s[5],s[6]).length(),d=xr.set(s[8],s[9],s[10]).length();o<0&&(l=-l),Hn.copy(this);let f=1/l,m=1/h,x=1/d;return Hn.elements[0]*=f,Hn.elements[1]*=f,Hn.elements[2]*=f,Hn.elements[4]*=m,Hn.elements[5]*=m,Hn.elements[6]*=m,Hn.elements[8]*=x,Hn.elements[9]*=x,Hn.elements[10]*=x,t.setFromRotationMatrix(Hn),n.x=l,n.y=h,n.z=d,this}makePerspective(e,t,n,s,o,l,h=Nn,d=!1){let f=this.elements,m=2*o/(t-e),x=2*o/(n-s),g=(t+e)/(t-e),y=(n+s)/(n-s),w,P;if(d)w=o/(l-o),P=l*o/(l-o);else if(h===Nn)w=-(l+o)/(l-o),P=-2*l*o/(l-o);else if(h===Nr)w=-l/(l-o),P=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=x,f[9]=y,f[13]=0,f[2]=0,f[6]=0,f[10]=w,f[14]=P,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,o,l,h=Nn,d=!1){let f=this.elements,m=2/(t-e),x=2/(n-s),g=-(t+e)/(t-e),y=-(n+s)/(n-s),w,P;if(d)w=1/(l-o),P=l/(l-o);else if(h===Nn)w=-2/(l-o),P=-(l+o)/(l-o);else if(h===Nr)w=-1/(l-o),P=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=x,f[9]=0,f[13]=y,f[2]=0,f[6]=0,f[10]=w,f[14]=P,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xr=new J,Hn=new Dt,k_=new J(0,0,0),z_=new J(1,1,1),Di=new J,Ra=new J,En=new J,pu=new Dt,mu=new Rn,oi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],l=s[4],h=s[8],d=s[1],f=s[5],m=s[9],x=s[2],g=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-x,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-pt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-x,o)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-m,y),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return pu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(pu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return mu.setFromEuler(this),this.setFromQuaternion(mu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},G_=0,gu=new J,Sr=new Rn,vi=new Dt,Ca=new J,hs=new J,H_=new J,V_=new Rn,_u=new J(1,0,0),vu=new J(0,1,0),yu=new J(0,0,1),xu={type:"added"},W_={type:"removed"},Mr={type:"childadded",child:null},tc={type:"childremoved",child:null},nc=!0,ic=!0,Kt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new oi,n=new Rn,s=new J(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new it}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=nc,this.matrixWorldAutoUpdate=ic,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return gu.copy(e).applyQuaternion(this.quaternion),this.position.add(gu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ca.copy(e):Ca.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(hs,Ca,this.up):vi.lookAt(Ca,hs,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(vi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xu),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W_),tc.child=e,this.dispatchEvent(tc),tc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xu),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,e,H_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(hs,V_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let f=0,m=d.length;f<m;f++){let x=d[f];o(e.shapes,x)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(o(e.materials,this.material[d]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];s.animations.push(o(e.animations,d))}}if(t){let h=l(e.geometries),d=l(e.materials),f=l(e.textures),m=l(e.images),x=l(e.shapes),g=l(e.skeletons),y=l(e.animations),w=l(e.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),f.length>0&&(n.textures=f),m.length>0&&(n.images=m),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),y.length>0&&(n.animations=y),w.length>0&&(n.nodes=w)}return n.object=s,n;function l(h){let d=[];for(let f in h){let m=h[f];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Un('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ic=e}};Kt.DEFAULT_UP=new J(0,1,0);var On=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},X_={type:"move"},Br=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,l=null,h=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(let P of e.hand.values()){let S=t.getJointPose(P,n),v=this._getHandJoint(f,P);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}let m=f.joints["index-finger-tip"],x=f.joints["thumb-tip"],g=m.position.distanceTo(x.position),y=.02,w=.005;f.inputState.pinching&&g>y+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=y-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(X_)))}return h!==null&&(h.visible=s!==null),d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=gt.workingColorSpace){if(e=L_(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=rc(l,o,e+1/3),this.g=rc(l,o,e),this.b=rc(l,o,e-1/3)}return gt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(o){o!==void 0&&parseFloat(o)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,l=s[1],h=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=bd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return gt.workingToColorSpace(hn.copy(this),e),Math.round(pt(hn.r*255,0,255))*65536+Math.round(pt(hn.g*255,0,255))*256+Math.round(pt(hn.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,o=hn.b,l=Math.max(n,s,o),h=Math.min(n,s,o),d,f,m=(h+l)/2;if(h===l)d=0,f=0;else{let x=l-h;switch(f=m<=.5?x/(l+h):x/(2-l-h),l){case n:d=(s-o)/x+(s<o?6:0);break;case s:d=(o-n)/x+2;break;case o:d=(n-s)/x+4;break}d/=6}return e.h=d,e.s=f,e.l=m,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=un){gt.workingToColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Vn),this.setHSL(Vn.h+e,Vn.s+t,Vn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vn),e.getHSL(Qi),Vn.s===0&&(Vn.h=Qi.h),Qi.s===0&&(Qi.h=Vn.h);let n=Jl(Vn.h,Qi.h,t),s=Jl(Vn.s,Qi.s,t),o=Jl(Vn.l,Qi.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new nt;nt.NAMES=bd;var sr=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new oi,this.environmentIntensity=1,this.environmentRotation=new oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Wn=new J,yi=new J,sc=new J,xi=new J,br=new J,wr=new J,Su=new J,ac=new J,oc=new J,lc=new J,cc=new Ot,hc=new Ot,uc=new Ot,Ms=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Wn.subVectors(e,t),s.cross(Wn);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){Wn.subVectors(s,t),yi.subVectors(n,t),sc.subVectors(e,t);let l=Wn.dot(Wn),h=Wn.dot(yi),d=Wn.dot(sc),f=yi.dot(yi),m=yi.dot(sc),x=l*f-h*h;if(x===0)return o.set(0,0,0),null;let g=1/x,y=(f*d-h*m)*g,w=(l*m-h*d)*g;return o.set(1-y-w,w,y)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(e,t,n,s,o,l,h,d){return this.getBarycoord(e,t,n,s,xi)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,xi.x),d.addScaledVector(l,xi.y),d.addScaledVector(h,xi.z),d)}static getInterpolatedAttribute(e,t,n,s,o,l){return cc.setScalar(0),hc.setScalar(0),uc.setScalar(0),cc.fromBufferAttribute(e,t),hc.fromBufferAttribute(e,n),uc.fromBufferAttribute(e,s),l.setScalar(0),l.addScaledVector(cc,o.x),l.addScaledVector(hc,o.y),l.addScaledVector(uc,o.z),l}static isFrontFacing(e,t,n,s){return Wn.subVectors(n,t),yi.subVectors(e,t),Wn.cross(yi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),Wn.cross(yi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,l,h;br.subVectors(s,n),wr.subVectors(o,n),ac.subVectors(e,n);let d=br.dot(ac),f=wr.dot(ac);if(d<=0&&f<=0)return t.copy(n);oc.subVectors(e,s);let m=br.dot(oc),x=wr.dot(oc);if(m>=0&&x<=m)return t.copy(s);let g=d*x-m*f;if(g<=0&&d>=0&&m<=0&&d-m>0)return l=d/(d-m),t.copy(n).addScaledVector(br,l);lc.subVectors(e,o);let y=br.dot(lc),w=wr.dot(lc);if(w>=0&&y<=w)return t.copy(o);let P=y*f-d*w;if(P<=0&&f>=0&&w<=0)return h=f/(f-w),t.copy(n).addScaledVector(wr,h);let S=m*w-y*x;if(S<=0&&x-m>=0&&y-w>=0)return Su.subVectors(o,s),h=(x-m)/(x-m+(y-w)),t.copy(s).addScaledVector(Su,h);let v=1/(S+P+g);return l=P*v,h=g*v,t.copy(n).addScaledVector(br,l).addScaledVector(wr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},li=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)e.isMesh===!0?e.getVertexPosition(l,Xn):Xn.fromBufferAttribute(o,l),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(e.matrixWorld),this.union(Pa)}let s=e.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(us),Ia.subVectors(this.max,us),Er.subVectors(e.a,us),Tr.subVectors(e.b,us),Ar.subVectors(e.c,us),!dc($_,Er,Tr,Ar,Ia)))return!1;Li.subVectors(Tr,Er),Fi.subVectors(Ar,Tr),er.subVectors(Er,Ar);let t=[0,-Li.z,Li.y,0,-Fi.z,Fi.y,0,-er.z,er.y,Li.z,0,-Li.x,Fi.z,0,-Fi.x,er.z,0,-er.x,-Li.y,Li.x,0,-Fi.y,Fi.x,0,-er.y,er.x,0];return dc(t,Er,Tr,Ar,Ia)?(Da.crossVectors(Li,Fi),t=[Da.x,Da.y,Da.z],dc(t,Er,Tr,Ar,Ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Si),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Si=[new J,new J,new J,new J,new J,new J,new J,new J],Xn=new J,Pa=new li,Er=new J,Tr=new J,Ar=new J,Li=new J,Fi=new J,er=new J,us=new J,Ia=new J,Da=new J,tr=new J,$_=[1,0,0,0,1,0,0,0,1];function dc(i,e,t,n,s){for(let o=0,l=i.length-3;o<=l;o+=3){tr.fromArray(i,o);let h=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),d=e.dot(tr),f=t.dot(tr),m=n.dot(tr);if(Math.max(-Math.max(d,f,m),Math.min(d,f,m))>h)return!1}return!0}var Zt=new J,La=new st,q_=0,An=class extends ai{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=vd,this.updateRanges=[],this.gpuType=In,this.version=0,this._normalizationScale=e!==void 0?jc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix3(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyMatrix4(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.applyNormalMatrix(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Zt.fromBufferAttribute(this,t),Zt.transformDirection(e),this.setXYZ(t,Zt.x,Zt.y,Zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):F_(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):N_(e,this.array)}};var bs=class extends An{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ws=class extends An{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ut=class extends An{constructor(e,t,n){super(new Float32Array(e),t,n)}},Y_=new li,ds=new J,fc=new J,wi=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Y_.setFromPoints(e).getCenter(n);let s=0;for(let o=0,l=e.length;o<l;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ds.subVectors(e,this.center);let t=ds.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ds,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ds.copy(e.center).add(fc)),this.expandByPoint(ds.copy(e.center).sub(fc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Z_=0,Fn=new Dt,pc=new Kt,Rr=new J,Tn=new li,fs=new li,ni=new J,Fa=new J,Na=new J,fn=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Z_++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(P_(e)?ws:bs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new it().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,n){return Fn.makeTranslation(e,t,n),this.applyMatrix4(Fn),this}scale(e,t,n){return Fn.makeScale(e,t,n),this.applyMatrix4(Fn),this}lookAt(e){return pc.lookAt(e),pc.updateMatrix(),this.applyMatrix4(pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let l=e[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Ut(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new li);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];Tn.setFromBufferAttribute(o),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,Tn.min),Na.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){let h=t[o];fs.setFromBufferAttribute(h),this.morphTargetsRelative?(Fa.addVectors(Tn.min,fs.min),Na.addVectors(Tn.max,fs.max),Tn.expandByPoint(Fa),Tn.expandByPoint(Na)):(Tn.expandByPoint(fs.min),Tn.expandByPoint(fs.max))}Tn.getCenter(n);let s=0;for(let o=0,l=e.count;o<l;o++)ni.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let o=0,l=t.length;o<l;o++){let h=t[o],d=this.morphTargetsRelative;for(let f=0,m=h.count;f<m;f++)ni.fromBufferAttribute(h,f),d&&(Rr.fromBufferAttribute(e,f),ni.add(Rr)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new An(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],d=[],f=new Uint8Array(n.count);for(let q=0;q<n.count;q++)h[q]=new J,d[q]=new J;let m=new J,x=new J,g=new J,y=new st,w=new st,P=new st,S=new J,v=new J;function I(q,z,Z){f[q]=f[z]=f[Z]=1,m.fromBufferAttribute(n,q),x.fromBufferAttribute(n,z),g.fromBufferAttribute(n,Z),y.fromBufferAttribute(o,q),w.fromBufferAttribute(o,z),P.fromBufferAttribute(o,Z),x.sub(m),g.sub(m),w.sub(y),P.sub(y);let U=1/(w.x*P.y-P.x*w.y);isFinite(U)&&(S.copy(x).multiplyScalar(P.y).addScaledVector(g,-w.y).multiplyScalar(U),v.copy(g).multiplyScalar(w.x).addScaledVector(x,-P.x).multiplyScalar(U),h[q].add(S),h[z].add(S),h[Z].add(S),d[q].add(v),d[z].add(v),d[Z].add(v))}let k=this.groups;k.length===0&&(k=[{start:0,count:e.count}]);for(let q=0,z=k.length;q<z;++q){let Z=k[q],U=Z.start,X=Z.count;for(let te=U,ie=Math.min(e.count,U+X);te<ie;te+=3)I(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let L=new J,O=new J,D=new J,M=new J;function T(q){D.fromBufferAttribute(s,q),M.copy(D);let z=h[q];L.copy(z),L.sub(D.multiplyScalar(D.dot(z))).normalize(),L.lengthSq()===0&&(Math.abs(M.x)<.9?L.set(1,0,0):L.set(0,1,0),L.crossVectors(M,L).normalize()),O.crossVectors(M,z);let U=O.dot(d[q])<0?-1:1;l.setXYZW(q,L.x,L.y,L.z,U)}for(let q=0,z=n.count;q<z;++q)f[q]&&T(q);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new An(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,y=n.count;g<y;g++)n.setXYZ(g,0,0,0);let s=new J,o=new J,l=new J,h=new J,d=new J,f=new J,m=new J,x=new J;if(e)for(let g=0,y=e.count;g<y;g+=3){let w=e.getX(g+0),P=e.getX(g+1),S=e.getX(g+2);s.fromBufferAttribute(t,w),o.fromBufferAttribute(t,P),l.fromBufferAttribute(t,S),m.subVectors(l,o),x.subVectors(s,o),m.cross(x),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,S),h.add(m),d.add(m),f.add(m),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(P,d.x,d.y,d.z),n.setXYZ(S,f.x,f.y,f.z)}else for(let g=0,y=t.count;g<y;g+=3)s.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),m.subVectors(l,o),x.subVectors(s,o),m.cross(x),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(h,d){let f=h.array,m=h.itemSize,x=h.normalized,g=new f.constructor(d.length*m),y=0,w=0;for(let P=0,S=d.length;P<S;P++){h.isInterleavedBufferAttribute?y=d[P]*h.data.stride+h.offset:y=d[P]*m;for(let v=0;v<m;v++)g[w++]=f[y++]}return new An(g,m,x)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let h in s){let d=s[h],f=e(d,n);t.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let d=[],f=o[h];for(let m=0,x=f.length;m<x;m++){let g=f[m],y=e(g,n);d.push(y)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,d=l.length;h<d;h++){let f=l[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let f=n[d];e.data.attributes[d]=f.toJSON(e.data)}let s={},o=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],m=[];for(let x=0,g=f.length;x<g;x++){let y=f[x];m.push(y.toJSON(e.data))}m.length>0&&(s[d]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let m=s[f];this.setAttribute(f,m.clone(t))}let o=e.morphAttributes;for(let f in o){let m=[],x=o[f];for(let g=0,y=x.length;g<y;g++)m.push(x[g].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let f=0,m=l.length;f<m;f++){let x=l[f];this.addGroup(x.start,x.count,x.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var mc=new J,J_=new J,K_=new it,$n=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mc.subVectors(n,t).cross(J_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(mc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||K_.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},j_=0,qn=class extends ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j_++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=qr,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Dc,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}if(t){let o=s(e.textures),l=s(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new $n().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new st().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Mi=new J,gc=new J,Ua=new J,Oa=new J,Es=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Mi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mi.copy(this.origin).addScaledVector(this.direction,t),Mi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){gc.copy(e).add(t).multiplyScalar(.5),Ua.copy(t).sub(e).normalize(),Oa.copy(this.origin).sub(gc);let o=e.distanceTo(t)*.5,l=-this.direction.dot(Ua),h=Oa.dot(this.direction),d=-Oa.dot(Ua),f=Oa.lengthSq(),m=Math.abs(1-l*l),x,g,y,w;if(m>0)if(x=l*d-h,g=l*h-d,w=o*m,x>=0)if(g>=-w)if(g<=w){let P=1/m;x*=P,g*=P,y=x*(x+l*g+2*h)+g*(l*x+g+2*d)+f}else g=o,x=Math.max(0,-(l*g+h)),y=-x*x+g*(g+2*d)+f;else g=-o,x=Math.max(0,-(l*g+h)),y=-x*x+g*(g+2*d)+f;else g<=-w?(x=Math.max(0,-(-l*o+h)),g=x>0?-o:Math.min(Math.max(-o,-d),o),y=-x*x+g*(g+2*d)+f):g<=w?(x=0,g=Math.min(Math.max(-o,-d),o),y=g*(g+2*d)+f):(x=Math.max(0,-(l*o+h)),g=x>0?o:Math.min(Math.max(-o,-d),o),y=-x*x+g*(g+2*d)+f);else g=l>0?-o:o,x=Math.max(0,-(l*g+h)),y=-x*x+g*(g+2*d)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(gc).addScaledVector(Ua,g),y}intersectSphere(e,t){if(e.radius<0)return null;Mi.subVectors(e.center,this.origin);let n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,o=e.radius*e.radius;if(s>o)return null;let l=Math.sqrt(o-s),h=n-l,d=n+l;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,l,h,d,f=1/this.direction.x,m=1/this.direction.y,x=1/this.direction.z,g=this.origin;return f>=0?(n=(e.min.x-g.x)*f,s=(e.max.x-g.x)*f):(n=(e.max.x-g.x)*f,s=(e.min.x-g.x)*f),m>=0?(o=(e.min.y-g.y)*m,l=(e.max.y-g.y)*m):(o=(e.max.y-g.y)*m,l=(e.min.y-g.y)*m),n>l||o>s||((o>n||isNaN(n))&&(n=o),(l<s||isNaN(s))&&(s=l),x>=0?(h=(e.min.z-g.z)*x,d=(e.max.z-g.z)*x):(h=(e.max.z-g.z)*x,d=(e.min.z-g.z)*x),n>d||h>s)||((h>n||n!==n)&&(n=h),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mi)!==null}intersectTriangle(e,t,n,s,o){let l=this.origin,h=this.direction,d=h.x,f=h.y,m=h.z,x=e.x-l.x,g=e.y-l.y,y=e.z-l.z,w=t.x-l.x,P=t.y-l.y,S=t.z-l.z,v=n.x-l.x,I=n.y-l.y,k=n.z-l.z,L=Math.abs(d),O=Math.abs(f),D=Math.abs(m),M,T,q,z,Z,U,X,te,ie,ue,Q,pe;if(L>=O&&L>=D?(q=d,U=x,ie=w,pe=v,d>=0?(M=f,T=m,z=g,Z=y,X=P,te=S,ue=I,Q=k):(M=m,T=f,z=y,Z=g,X=S,te=P,ue=k,Q=I)):O>=D?(q=f,U=g,ie=P,pe=I,f>=0?(M=m,T=d,z=y,Z=x,X=S,te=w,ue=k,Q=v):(M=d,T=m,z=x,Z=y,X=w,te=S,ue=v,Q=k)):(q=m,U=y,ie=S,pe=k,m>=0?(M=d,T=f,z=x,Z=g,X=w,te=P,ue=v,Q=I):(M=f,T=d,z=g,Z=x,X=P,te=w,ue=I,Q=v)),q===0)return null;let se=M/q,me=T/q,Fe=1/q,Ge=z-se*U,lt=Z-me*U,de=X-se*ie,De=te-me*ie,Oe=ue-se*pe,Be=Q-me*pe,we=Oe*De-Be*de,Ye=Ge*Be-lt*Oe,Rt=de*lt-De*Ge;if(s){if(we<0||Ye<0||Rt<0)return null}else if((we<0||Ye<0||Rt<0)&&(we>0||Ye>0||Rt>0))return null;let ge=we+Ye+Rt;if(ge===0)return null;let Ue=Fe*(we*U+Ye*ie+Rt*pe);return(ge>0?Ue<0:Ue>0)?null:this.at(Ue/ge,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},pn=class extends qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Lo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Mu=new Dt,nr=new Es,Ba=new wi,bu=new J,ka=new J,za=new J,Ga=new J,wu=new J,Eu=new J,Tu=new J,Ha=new st,Va=new st,Wa=new st,_c=new Ot,Xa=new Ot,Au=new J,$a=new J,ut=class extends Kt{constructor(e=new fn,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,o=s.attributes[e],l=s.morphAttributes[e],h=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let d=this.morphTargetInfluences;if(l&&d){Xa.setScalar(0);for(let f=0,m=l.length;f<m;f++){let x=d[f];x!==0&&(_c.fromBufferAttribute(l[f],t),h?Xa.addScaledVector(_c,x):Xa.addScaledVector(_c.sub(n),x))}n.add(Xa)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(o),nr.copy(e.ray).recast(e.near),!(Ba.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ba,bu)===null||nr.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(Mu.copy(o).invert(),nr.copy(e.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,nr)))}_computeIntersections(e,t,n){let s,o=this.geometry,l=this.material,h=o.index,d=o.attributes.position,f=o.attributes.uv,m=o.attributes.uv1,x=o.attributes.normal,g=o.groups,y=o.drawRange;if(h!==null)if(Array.isArray(l))for(let w=0,P=g.length;w<P;w++){let S=g[w],v=l[S.materialIndex],I=Math.max(S.start,y.start),k=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let L=I,O=k;L<O;L+=3){let D=h.getX(L),M=h.getX(L+1),T=h.getX(L+2);s=qa(this,v,e,n,f,m,x,D,M,T),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,y.start),P=Math.min(h.count,y.start+y.count);for(let S=w,v=P;S<v;S+=3){let I=h.getX(S),k=h.getX(S+1),L=h.getX(S+2);s=qa(this,l,e,n,f,m,x,I,k,L),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(l))for(let w=0,P=g.length;w<P;w++){let S=g[w],v=l[S.materialIndex],I=Math.max(S.start,y.start),k=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let L=I,O=k;L<O;L+=3){let D=L,M=L+1,T=L+2;s=qa(this,v,e,n,f,m,x,D,M,T),s&&(s.faceIndex=Math.floor(L/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,y.start),P=Math.min(d.count,y.start+y.count);for(let S=w,v=P;S<v;S+=3){let I=S,k=S+1,L=S+2;s=qa(this,l,e,n,f,m,x,I,k,L),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}};function Q_(i,e,t,n,s,o,l,h){let d;if(e.side===on?d=n.intersectTriangle(l,o,s,!0,h):d=n.intersectTriangle(s,o,l,e.side===Hi,h),d===null)return null;$a.copy(h),$a.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo($a);return f<t.near||f>t.far?null:{distance:f,point:$a.clone(),object:i}}function qa(i,e,t,n,s,o,l,h,d,f){i.getVertexAttribute("position",h,ka),i.getVertexAttribute("position",d,za),i.getVertexAttribute("position",f,Ga);let m=Q_(i,e,t,n,ka,za,Ga,Au);if(m){let x=new J;Ms.getBarycoord(Au,ka,za,Ga,x),s&&(i.getVertexAttribute("uv",h,Ha),i.getVertexAttribute("uv",d,Va),i.getVertexAttribute("uv",f,Wa),m.uv=new st().addScaledVector(Ha,x.x).addScaledVector(Va,x.y).addScaledVector(Wa,x.z)),o&&(i.getVertexAttribute("uv1",h,Ha),i.getVertexAttribute("uv1",d,Va),i.getVertexAttribute("uv1",f,Wa),m.uv1=new st().addScaledVector(Ha,x.x).addScaledVector(Va,x.y).addScaledVector(Wa,x.z)),l&&(i.getVertexAttribute("normal",h,wu),i.getVertexAttribute("normal",d,Eu),i.getVertexAttribute("normal",f,Tu),m.normal=new J().addScaledVector(wu,x.x).addScaledVector(Eu,x.y).addScaledVector(Tu,x.z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:h,b:d,c:f,normal:new J,materialIndex:0};Ms.getNormal(ka,za,Ga,g.normal),m.face=g,m.barycoord=x}return m}var Ts=class extends yn{constructor(e=null,t=1,n=1,s,o,l,h,d,f=Gt,m=Gt,x,g){super(null,l,h,d,f,m,s,o,x,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends An{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cr=new Dt,Ru=new Dt,Ya=[],Cu=new li,e0=new Dt,ps=new ut,ms=new wi,Rs=class extends ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,e0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),Cu.copy(e.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Cu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cr),ms.copy(e.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(ms)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let h=0;h<n.length;h++)n[h]=s[l+h]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ps.geometry=this.geometry,ps.material=this.material,ps.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ms.copy(this.boundingSphere),ms.applyMatrix4(n),e.ray.intersectsSphere(ms)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Cr),Ru.multiplyMatrices(n,Cr),ps.matrixWorld=Ru,ps.raycast(e,Ya);for(let l=0,h=Ya.length;l<h;l++){let d=Ya[l];d.instanceId=o,d.object=this,t.push(d)}Ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,Bo,In));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<n.length;f++)l+=n[f];let h=this.geometry.morphTargetsRelative?1:1-l,d=s*e;return o[d]=h,o.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new wi,t0=new st(.5,.5),Za=new J,Ui=class{constructor(e=new $n,t=new $n,n=new $n,s=new $n,o=new $n,l=new $n){this.planes=[e,t,n,s,o,l]}set(e,t,n,s,o,l){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(s),h[4].copy(o),h[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,o=e.elements,l=o[0],h=o[1],d=o[2],f=o[3],m=o[4],x=o[5],g=o[6],y=o[7],w=o[8],P=o[9],S=o[10],v=o[11],I=o[12],k=o[13],L=o[14],O=o[15];if(s[0].setComponents(f-l,y-m,v-w,O-I).normalize(),s[1].setComponents(f+l,y+m,v+w,O+I).normalize(),s[2].setComponents(f+h,y+x,v+P,O+k).normalize(),s[3].setComponents(f-h,y-x,v-P,O-k).normalize(),n)s[4].setComponents(d,g,S,L).normalize(),s[5].setComponents(f-d,y-g,v-S,O-L).normalize();else if(s[4].setComponents(f-d,y-g,v-S,O-L).normalize(),t===Nn)s[5].setComponents(f+d,y+g,v+S,O+L).normalize();else if(t===Nr)s[5].setComponents(d,g,S,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=t0.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Za.x=s.normal.x>0?e.max.x:e.min.x,Za.y=s.normal.y>0?e.max.y:e.min.y,Za.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Za)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pu=new Dt,vo=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];Pu.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(Pu,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var kr=class extends qn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new Dt,bc=new Es,Ja=new wi,Ka=new J,Cs=class extends Kt{constructor(e=new fn,t=new kr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(s),Ja.radius+=o,e.ray.intersectsSphere(Ja)===!1)return;Iu.copy(s).invert(),bc.copy(e.ray).applyMatrix4(Iu);let h=o/s.getMaxScaleOnAxis(),d=h*h,f=n.index,x=n.attributes.position;if(f!==null){let g=Math.max(0,l.start),y=Math.min(f.count,l.start+l.count);for(let w=g,P=y;w<P;w++){let S=f.getX(w);Ka.fromBufferAttribute(x,S),Du(Ka,S,d,s,e,t,this)}}else{let g=Math.max(0,l.start),y=Math.min(x.count,l.start+l.count);for(let w=g,P=y;w<P;w++)Ka.fromBufferAttribute(x,w),Du(Ka,w,d,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function Du(i,e,t,n,s,o,l){let h=bc.distanceSqToPoint(i);if(h<t){let d=new J;bc.closestPointToPoint(i,d),d.applyMatrix4(n);let f=s.ray.origin.distanceTo(d);if(f<s.near||f>s.far)return;o.push({distance:f,distanceToRay:Math.sqrt(h),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}var Ps=class extends yn{constructor(e=[],t=Ai,n,s,o,l,h,d,f,m){super(e,t,n,s,o,l,h,d,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Is=class extends yn{constructor(e,t,n,s,o,l,h,d,f){super(e,t,n,s,o,l,h,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ei=class extends yn{constructor(e,t,n=Yn,s,o,l,h=Gt,d=Gt,f,m=si,x=1){if(m!==si&&m!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:x};super(g,s,o,l,h,d,m,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Or(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ds=class extends Ei{constructor(e,t=Yn,n=Ai,s,o,l=Gt,h=Gt,d,f=si){let m={width:e,height:e,depth:1},x=[m,m,m,m,m,m];super(e,e,t,n,s,o,l,h,d,f),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ls=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class i extends fn{constructor(e=1,t=1,n=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:l};let h=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let d=[],f=[],m=[],x=[],g=0,y=0;w("z","y","x",-1,-1,n,t,e,l,o,0),w("z","y","x",1,-1,n,t,-e,l,o,1),w("x","z","y",1,1,e,n,t,s,l,2),w("x","z","y",1,-1,e,n,-t,s,l,3),w("x","y","z",1,-1,e,t,n,s,o,4),w("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(d),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(m,3)),this.setAttribute("uv",new Ut(x,2));function w(P,S,v,I,k,L,O,D,M,T,q){let z=L/M,Z=O/T,U=L/2,X=O/2,te=D/2,ie=M+1,ue=T+1,Q=0,pe=0,se=new J;for(let me=0;me<ue;me++){let Fe=me*Z-X;for(let Ge=0;Ge<ie;Ge++){let lt=Ge*z-U;se[P]=lt*I,se[S]=Fe*k,se[v]=te,f.push(se.x,se.y,se.z),se[P]=0,se[S]=0,se[v]=D>0?1:-1,m.push(se.x,se.y,se.z),x.push(Ge/M),x.push(1-me/T),Q+=1}}for(let me=0;me<T;me++)for(let Fe=0;Fe<M;Fe++){let Ge=g+Fe+ie*me,lt=g+Fe+ie*(me+1),de=g+(Fe+1)+ie*(me+1),De=g+(Fe+1)+ie*me;d.push(Ge,lt,De),d.push(lt,de,De),pe+=6}h.addGroup(y,pe,q),y+=pe,g+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var zr=class i extends fn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],l=[],h=[],d=[],f=new J,m=new st;l.push(0,0,0),h.push(0,0,1),d.push(.5,.5);for(let x=0,g=3;x<=t;x++,g+=3){let y=n+x/t*s;f.x=e*Math.cos(y),f.y=e*Math.sin(y),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(l[g]/e+1)/2,m.y=(l[g+1]/e+1)/2,d.push(m.x,m.y)}for(let x=1;x<=t;x++)o.push(x,x+1,0);this.setIndex(o),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fs=class i extends fn{constructor(e=1,t=1,n=1,s=32,o=1,l=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:d};let f=this;s=Math.floor(s),o=Math.floor(o);let m=[],x=[],g=[],y=[],w=0,P=[],S=n/2,v=0;I(),l===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(m),this.setAttribute("position",new Ut(x,3)),this.setAttribute("normal",new Ut(g,3)),this.setAttribute("uv",new Ut(y,2));function I(){let L=new J,O=new J,D=0,M=(t-e)/n;for(let T=0;T<=o;T++){let q=[],z=T/o,Z=z*(t-e)+e;for(let U=0;U<=s;U++){let X=U/s,te=X*d+h,ie=Math.sin(te),ue=Math.cos(te);O.x=Z*ie,O.y=-z*n+S,O.z=Z*ue,x.push(O.x,O.y,O.z),L.set(ie,M,ue).normalize(),g.push(L.x,L.y,L.z),y.push(X,1-z),q.push(w++)}P.push(q)}for(let T=0;T<s;T++)for(let q=0;q<o;q++){let z=P[q][T],Z=P[q+1][T],U=P[q+1][T+1],X=P[q][T+1];(e>0||q!==0)&&(m.push(z,Z,X),D+=3),(t>0||q!==o-1)&&(m.push(Z,U,X),D+=3)}f.addGroup(v,D,0),v+=D}function k(L){let O=w,D=new st,M=new J,T=0,q=L===!0?e:t,z=L===!0?1:-1;for(let U=1;U<=s;U++)x.push(0,S*z,0),g.push(0,z,0),y.push(.5,.5),w++;let Z=w;for(let U=0;U<=s;U++){let te=U/s*d+h,ie=Math.cos(te),ue=Math.sin(te);M.x=q*ue,M.y=S*z,M.z=q*ie,x.push(M.x,M.y,M.z),g.push(0,z,0),D.x=ie*.5+.5,D.y=ue*.5*z+.5,y.push(D.x,D.y),w++}for(let U=0;U<s;U++){let X=O+U,te=Z+U;L===!0?m.push(te,te+1,X):m.push(te+1,te,X),T+=3}f.addGroup(v,T,L===!0?1:2),v+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ti=class i extends fn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,l=t/2,h=Math.floor(n),d=Math.floor(s),f=h+1,m=d+1,x=e/h,g=t/d,y=[],w=[],P=[],S=[];for(let v=0;v<m;v++){let I=v*g-l;for(let k=0;k<f;k++){let L=k*x-o;w.push(L,-I,0),P.push(0,0,1),S.push(k/h),S.push(1-v/d)}}for(let v=0;v<d;v++)for(let I=0;I<h;I++){let k=I+f*v,L=I+f*(v+1),O=I+1+f*(v+1),D=I+1+f*v;y.push(k,L,D),y.push(L,O,D)}this.setIndex(y),this.setAttribute("position",new Ut(w,3)),this.setAttribute("normal",new Ut(P,3)),this.setAttribute("uv",new Ut(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ns=class i extends fn{constructor(e=.5,t=1,n=32,s=1,o=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:l},n=Math.max(3,n),s=Math.max(1,s);let h=[],d=[],f=[],m=[],x=e,g=(t-e)/s,y=new J,w=new st;for(let P=0;P<=s;P++){for(let S=0;S<=n;S++){let v=o+S/n*l;y.x=x*Math.cos(v),y.y=x*Math.sin(v),d.push(y.x,y.y,y.z),f.push(0,0,1),w.x=(y.x/t+1)/2,w.y=(y.y/t+1)/2,m.push(w.x,w.y)}x+=g}for(let P=0;P<s;P++){let S=P*(n+1);for(let v=0;v<n;v++){let I=v+S,k=I,L=I+n+1,O=I+n+2,D=I+1;h.push(k,L,D),h.push(L,O,D)}}this.setIndex(h),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gr=class i extends fn{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:l,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let d=Math.min(l+h,Math.PI),f=0,m=[],x=new J,g=new J,y=[],w=[],P=[],S=[];for(let v=0;v<=n;v++){let I=[],k=v/n,L=l+k*h,O=e*Math.cos(L),D=Math.sqrt(e*e-O*O),M=0;v===0&&l===0?M=.5/t:v===n&&d===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let q=T/t,z=s+q*o;x.x=-D*Math.cos(z),x.y=O,x.z=D*Math.sin(z),w.push(x.x,x.y,x.z),g.copy(x).normalize(),P.push(g.x,g.y,g.z),S.push(q+M,1-k),I.push(f++)}m.push(I)}for(let v=0;v<n;v++)for(let I=0;I<t;I++){let k=m[v][I+1],L=m[v][I],O=m[v+1][I],D=m[v+1][I+1];(v!==0||l>0)&&y.push(k,L,D),(v!==n-1||d<Math.PI)&&y.push(L,O,D)}this.setIndex(y),this.setAttribute("position",new Ut(w,3)),this.setAttribute("normal",new Ut(P,3)),this.setAttribute("uv",new Ut(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Hr=class i extends fn{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o,thetaStart:l,thetaLength:h},n=Math.floor(n),s=Math.floor(s);let d=[],f=[],m=[],x=[],g=new J,y=new J,w=new J;for(let P=0;P<=n;P++){let S=l+P/n*h;for(let v=0;v<=s;v++){let I=v/s*o;y.x=(e+t*Math.cos(S))*Math.cos(I),y.y=(e+t*Math.cos(S))*Math.sin(I),y.z=t*Math.sin(S),f.push(y.x,y.y,y.z),g.x=e*Math.cos(I),g.y=e*Math.sin(I),w.subVectors(y,g).normalize(),m.push(w.x,w.y,w.z),x.push(v/s),x.push(P/n)}}for(let P=1;P<=n;P++)for(let S=1;S<=s;S++){let v=(s+1)*P+S-1,I=(s+1)*(P-1)+S-1,k=(s+1)*(P-1)+S,L=(s+1)*P+S;d.push(v,I,L),d.push(I,k,L)}this.setIndex(d),this.setAttribute("position",new Ut(f,3)),this.setAttribute("normal",new Ut(m,3)),this.setAttribute("uv",new Ut(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Us=class extends qn{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new nt(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Lu(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Lu(s[0])){let o=[];for(let l=0,h=s.length;l<h;l++)o[l]=s[l].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function Lu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function n0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Qc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var wd={clone:ur,merge:mn},i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,r0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=r0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=n0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new st().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new it().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Dt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},yo=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bn=class extends qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Oi=class extends Bn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Un('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Os=class extends qn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=js,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new oi,this.combine=Lo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xo=class extends qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ja(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];e:{t:{let l;n:{i:if(!(e<s)){for(let h=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=s,s=t[++n],e<s)break t}l=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let d=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=o,o=t[--n-1],e>=o)break t}l=n,n=0;break n}break e}for(;n<l;){let h=n+l>>>1;e<t[h]?l=h:n=h+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let l=0;l!==s;++l)t[l]=n[o+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xc,endingEnd:xc}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,l=e+1,h=s[o],d=s[l];if(h===void 0)switch(this.getSettings_().endingStart){case Sc:o=e,h=2*t-n;break;case Mc:o=s.length-2,h=t+s[o]-s[o+1];break;default:o=e,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case Sc:l=e,d=2*n-t;break;case Mc:l=1,d=n+s[1]-s[0];break;default:l=e-1,d=t}let f=(n-t)*.5,m=this.valueSize;this._weightPrev=f/(t-h),this._weightNext=f/(d-n),this._offsetPrev=o*m,this._offsetNext=l*m}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,y=this._weightNext,w=(n-t)/(s-t),P=w*w,S=P*w,v=-g*S+2*g*P-g*w,I=(1+g)*S+(-1.5-2*g)*P+(-.5+g)*w+1,k=(-1-y)*S+(1.5+y)*P+.5*w,L=y*S-y*P;for(let O=0;O!==h;++O)o[O]=v*l[m+O]+I*l[f+O]+k*l[d+O]+L*l[x+O];return o}},bo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=(n-t)/(s-t),x=1-m;for(let g=0;g!==h;++g)o[g]=l[f+g]*x+l[d+g]*m;return o}},wo=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Eo=class extends Bi{interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this.inTangents,x=this.outTangents;if(!m||!x){let w=(n-t)/(s-t),P=1-w;for(let S=0;S!==h;++S)o[S]=l[f+S]*P+l[d+S]*w;return o}let g=h*2,y=e-1;for(let w=0;w!==h;++w){let P=l[f+w],S=l[d+w],v=y*g+w*2,I=x[v],k=x[v+1],L=e*g+w*2,O=m[L],D=m[L+1],M=a0(n,t,I,O,s);o[w]=Ed(M,P,k,D,S)}return o}};function Ed(i,e,t,n,s){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*s}function s0(i,e,t,n,s){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(s-n)}function a0(i,e,t,n,s){let o=(i-e)/(s-e);for(let l=0;l<8;l++){let h=Ed(o,e,t,n,s)-i;if(Math.abs(h)<1e-10)break;let d=s0(o,e,t,n,s);if(Math.abs(d)<1e-10)break;o=Math.max(0,Math.min(1,o-h/d))}return o}var Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ja(e.settings)&&(n.settings={inTangents:Pr(e.settings.inTangents,Array),outTangents:Pr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gs:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case no:t=this.InterpolantFactoryMethodSmooth;break;case yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gs;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ja(this.settings)&&(Fu(this.settings.inTangents,e),Fu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ja(this.settings)&&(Nu(this.settings.inTangents,e),Nu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,o=0,l=s-1;for(;o!==s&&n[o]<e;)++o;for(;l!==-1&&n[l]>t;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let h=0;h!==o;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){Qe("KeyframeTrack: Time is not a valid number.",this,h,d),e=!1;break}if(l!==null&&l>d){Qe("KeyframeTrack: Out of order keys.",this,h,d,l),e=!1;break}l=d}if(s!==void 0&&D_(s))for(let h=0,d=s.length;h!==d;++h){let f=s[h];if(isNaN(f)){Qe("KeyframeTrack: Value is not a valid number.",this,h,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,o=e.length-1,l=1;for(let h=1;h<o;++h){let d=!1,f=e[h],m=e[h+1];if(f!==m&&(h!==1||f!==e[0]))if(s)d=!0;else{let x=h*n,g=x-n,y=x+n;for(let w=0;w!==n;++w){let P=t[x+w];if(P!==t[g+w]||P!==t[y+w]){d=!0;break}}}if(d){if(h!==l){e[l]=e[h];let x=h*n,g=l*n;for(let y=0;y!==n;++y)t[g+y]=t[x+y]}++l}}if(o>0){e[l]=e[o];for(let h=o*n,d=l*n,f=0;f!==n;++f)t[d+f]=t[h+f];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ja(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Nu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=fo;var ki=class extends Pn{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="bool";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=gs;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="color";var Ao=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Ao.prototype.ValueTypeName="number";var Ro=class extends Bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=(n-t)/(s-t),f=e*h;for(let m=f+h;f!==m;f+=4)Rn.slerpFlat(o,0,l,f-h,l,f,d);return o}},Bs=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var zi=class extends Pn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="string";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=gs;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Pn{constructor(e,t,n,s){super(e,t,n,s)}};Co.prototype.ValueTypeName="vector";var Po=class{constructor(e,t,n){let s=this,o=!1,l=0,h=0,d,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,o===!1&&s.onStart!==void 0&&s.onStart(m,l,h),o=!0},this.itemEnd=function(m){l++,s.onProgress!==void 0&&s.onProgress(m,l,h),l===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,x){return f.push(m,x),this},this.removeHandler=function(m){let x=f.indexOf(m);return x!==-1&&f.splice(x,2),this},this.getHandler=function(m){for(let x=0,g=f.length;x<g;x+=2){let y=f[x],w=f[x+1];if(y.global&&(y.lastIndex=0),y.test(m))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Td=new Po,Io=class{constructor(e){this.manager=e!==void 0?e:Td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ks=class extends Vr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new nt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vc=new Dt,Uu=new J,Ou=new J,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new Dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Uu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Uu),Ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ou),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vc,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,l=s?s.z/o.x:1,h=s?s.w/o.y:1,d=s?s.x/o.x:0,f=s?s.y/o.y:0;e.coordinateSystem===Nr||e.reversedDepth?t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),t.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qa=new J,eo=new Rn,ii=new J,Gs=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qa,eo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,eo,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Qa,eo,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qa,eo,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new J,Bu=new st,ku=new st,dn=class extends Gs{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Bu,ku),t.subVectors(ku,Bu)}setViewOffset(e,t,n,s,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let d=l.fullWidth,f=l.fullHeight;o+=l.offsetX*s/d,t-=l.offsetY*n/f,s*=l.width/d,n*=l.height/f}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wc=class extends zs{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Gi=class extends Vr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new wc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Hs=class extends Gs{constructor(e=-1,t=1,n=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,l=n+e,h=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=m*this.view.offsetY,d=h-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ec=class extends zs{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Vr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new Ec}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ir=-90,Dr=1,Xr=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ir,Dr,e,t);s.layers=this.layers,this.add(s);let o=new dn(Ir,Dr,e,t);o.layers=this.layers,this.add(o);let l=new dn(Ir,Dr,e,t);l.layers=this.layers,this.add(l);let h=new dn(Ir,Dr,e,t);h.layers=this.layers,this.add(h);let d=new dn(Ir,Dr,e,t);d.layers=this.layers,this.add(d);let f=new dn(Ir,Dr,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,l,h,d]=t;for(let f of t)this.remove(f);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,d,f,m]=this.children,x=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let P=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=P,e.setRenderTarget(n,5,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(x,g,y),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},Do=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eh="\\[\\]\\.:\\/",o0=new RegExp("["+eh+"]","g"),th="[^"+eh+"]",l0="[^"+eh.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",th),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",th),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",th),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],to=["__proto__","constructor","prototype"],Tc=class{constructor(e,t,n){let s=n||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(e){let t=f0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);p0.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===t||h.uuid===t)return h;let d=n(h.children);if(d)return d}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(to.includes(n)||to.includes(t.objectIndex)||to.includes(s)||to.includes(o)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let l=e[s];if(l===void 0){let f=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}if(l[o]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=Tc;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var CM=new Float32Array(1);var Ac=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=s,this}};function nh(i,e,t,n){let s=m0(n);switch(t){case Xc:return i*e;case Bo:return i*e/s.components*s.byteLength;case ko:return i*e/s.components*s.byteLength;case Wi:return i*e*2/s.components*s.byteLength;case zo:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case Jn:return i*e*4/s.components*s.byteLength;case Go:return i*e*4/s.components*s.byteLength;case $s:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ys:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vo:case Xo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case Wo:return Math.max(i,8)*Math.max(e,8)/2;case $o:case qo:case Zo:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:case Js:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case el:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ll:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case hl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ul:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case dl:case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ml:case gl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ks:case _l:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case Mn:case Gc:return{byteLength:1,components:1};case Yr:case Hc:case Zn:return{byteLength:2,components:1};case Uo:case Oo:return{byteLength:2,components:4};case Yn:case No:case In:return{byteLength:4,components:1};case Vc:case Wc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Yd(){let i=null,e=!1,t=null,n=null;function s(o,l){n=i.requestAnimationFrame(s),t(o,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function _0(i){let e=new WeakMap;function t(d,f){let m=d.array,x=d.usage,g=m.byteLength,y=i.createBuffer();i.bindBuffer(f,y),i.bufferData(f,m,x),d.onUploadCallback();let w;if(m instanceof Float32Array)w=i.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)w=i.HALF_FLOAT;else if(m instanceof Uint16Array)w=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)w=i.SHORT;else if(m instanceof Uint32Array)w=i.UNSIGNED_INT;else if(m instanceof Int32Array)w=i.INT;else if(m instanceof Int8Array)w=i.BYTE;else if(m instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:w,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function n(d,f,m){let x=f.array,g=f.updateRanges;if(i.bindBuffer(m,d),g.length===0)i.bufferSubData(m,0,x);else{g.sort(s);let y=0;for(let w=1;w<g.length;w++){let P=g[y],S=g[w];S.start<=P.start+P.count+1?P.count=Math.max(P.count,S.start+S.count-P.start):(++y,g[y]=S)}g.length=y+1;for(let w=0,P=g.length;w<P;w++){let S=g[w];i.bufferSubData(m,S.start*x.BYTES_PER_ELEMENT,x,S.start,S.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(d,f){return d.start-f.start}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);let f=e.get(d);f&&(i.deleteBuffer(f.buffer),e.delete(d))}function h(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let m=e.get(d);if(m===void 0)e.set(d,t(d,f));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(m.buffer,d,f),m.version=d.version}}return{get:o,remove:l,update:h}}var v0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,x0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,M0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,b0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,w0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,T0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,A0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,C0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,I0=`#ifdef USE_IRIDESCENCE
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
#endif`,D0=`#ifdef USE_BUMPMAP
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
#endif`,L0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,B0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,k0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,H0=`vec3 transformedNormal = objectNormal;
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
#endif`,V0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,W0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,X0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",Y0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Z0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,K0=`#ifdef USE_ENVMAP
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
#endif`,j0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Q0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,av=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,cv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,dv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,mv=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,gv=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_v=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ev=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Av=`#if defined( USE_POINTS_UV )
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
#endif`,Rv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Cv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Dv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Fv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ov=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,zv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ey=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,ty=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,ny=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,iy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ry=`#ifdef USE_SKINNING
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
#endif`,sy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ly=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,gy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_y=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vy=`uniform sampler2D t2D;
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
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`#include <common>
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
}`,wy=`#if DEPTH_PACKING == 3200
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
}`,Ey=`#define DISTANCE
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
}`,Ty=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ry=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cy=`uniform float scale;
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
}`,Py=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Fy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ny=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,By=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ky=`#define PHONG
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
}`,zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Gy=`#define STANDARD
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
}`,Hy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Vy=`#define TOON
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
}`,Wy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Xy=`uniform float size;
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
}`,$y=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Zy=`uniform float rotation;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:v0,alphahash_pars_fragment:y0,alphamap_fragment:x0,alphamap_pars_fragment:S0,alphatest_fragment:M0,alphatest_pars_fragment:b0,aomap_fragment:w0,aomap_pars_fragment:E0,batching_pars_vertex:T0,batching_vertex:A0,begin_vertex:R0,beginnormal_vertex:C0,bsdfs:P0,iridescence_fragment:I0,bumpmap_pars_fragment:D0,clipping_planes_fragment:L0,clipping_planes_pars_fragment:F0,clipping_planes_pars_vertex:N0,clipping_planes_vertex:U0,color_fragment:O0,color_pars_fragment:B0,color_pars_vertex:k0,color_vertex:z0,common:G0,defaultnormal_vertex:H0,displacementmap_pars_vertex:V0,displacementmap_vertex:W0,emissivemap_fragment:X0,emissivemap_pars_fragment:$0,colorspace_fragment:q0,colorspace_pars_fragment:Y0,envmap_fragment:Z0,envmap_common_pars_fragment:J0,envmap_pars_fragment:K0,envmap_pars_vertex:j0,envmap_physical_pars_fragment:cv,envmap_vertex:Q0,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:sv,lights_lambert_fragment:av,lights_lambert_pars_fragment:ov,lights_pars_begin:lv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:dv,lights_phong_pars_fragment:fv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:_v,lights_fragment_end:vv,lightprobes_pars_fragment:yv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:Sv,logdepthbuf_pars_vertex:Mv,logdepthbuf_vertex:bv,map_fragment:wv,map_pars_fragment:Ev,map_particle_fragment:Tv,map_particle_pars_fragment:Av,metalnessmap_fragment:Rv,metalnessmap_pars_fragment:Cv,morphinstance_vertex:Pv,morphcolor_vertex:Iv,morphnormal_vertex:Dv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Fv,normal_fragment_begin:Nv,normal_fragment_maps:Uv,normal_pars_fragment:Ov,normal_pars_vertex:Bv,normal_vertex:kv,normalmap_pars_fragment:zv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Hv,clearcoat_pars_fragment:Vv,iridescence_pars_fragment:Wv,opaque_fragment:Xv,packing:$v,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:Zv,dithering_pars_fragment:Jv,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:jv,shadowmap_pars_fragment:Qv,shadowmap_pars_vertex:ey,shadowmap_vertex:ty,shadowmask_pars_fragment:ny,skinbase_vertex:iy,skinning_pars_vertex:ry,skinning_vertex:sy,skinnormal_vertex:ay,specularmap_fragment:oy,specularmap_pars_fragment:ly,tonemapping_fragment:cy,tonemapping_pars_fragment:hy,transmission_fragment:uy,transmission_pars_fragment:dy,uv_pars_fragment:fy,uv_pars_vertex:py,uv_vertex:my,worldpos_vertex:gy,background_vert:_y,background_frag:vy,backgroundCube_vert:yy,backgroundCube_frag:xy,cube_vert:Sy,cube_frag:My,depth_vert:by,depth_frag:wy,distance_vert:Ey,distance_frag:Ty,equirect_vert:Ay,equirect_frag:Ry,linedashed_vert:Cy,linedashed_frag:Py,meshbasic_vert:Iy,meshbasic_frag:Dy,meshlambert_vert:Ly,meshlambert_frag:Fy,meshmatcap_vert:Ny,meshmatcap_frag:Uy,meshnormal_vert:Oy,meshnormal_frag:By,meshphong_vert:ky,meshphong_frag:zy,meshphysical_vert:Gy,meshphysical_frag:Hy,meshtoon_vert:Vy,meshtoon_frag:Wy,points_vert:Xy,points_frag:$y,shadow_vert:qy,shadow_frag:Yy,sprite_vert:Zy,sprite_frag:Jy},na=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ps(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new xn(5,5,5),o=new ci({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:or});o.uniforms.tEquirect.value=t;let l=new ut(s,o),h=t.minFilter;return t.minFilter===cr&&(t.minFilter=vn),new Xr(1,10,this).update(e,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(o)}},Sl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xr(1,10,null),this._boxMesh=new ut(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ai||e.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,e,t){return new na(i,{minFilter:cr,generateMipmaps:e,type:Zn,colorSpace:_s,depthBuffer:t})}function Kr(i,e,t){return new ci({name:i,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:on,blending:or,depthTest:!1,depthWrite:!1})}function Ad(i){return Kr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rd(i){return Kr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ky=256,Cd=256,jy=512,sh=class{constructor(e){this._cubeMapGenerator=new Sl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(vl(6/o),16),Ky),h=Math.min(2*l,Cd),d=2/h,f=2/l,m=Math.max(Math.sqrt(Math.max(o*o-f*f/3-d*d/6,0)),.25*f);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=Ml(l,!1,!1),n.texture.minFilter=vn);let x=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qy());let g=this._blurMaterial.uniforms;return g.envMap.value=x.texture,g.falloff.value=-.5/(m*m),g.level.value=Math.log2(x.width/h),g.sourceSize.value=h,g.radius.value=l>16?Math.ceil(4*m/d):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ai||e.mapping===Vi?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(vl(s),Cd),jy);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qy(){return Kr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ne={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},pi={basic:{uniforms:mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:mn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:mn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:mn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new nt(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:mn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:mn([Ne.points,Ne.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:mn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:mn([Ne.common,Ne.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:mn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:mn([Ne.sprite,Ne.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:mn([Ne.common,Ne.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:mn([Ne.lights,Ne.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};pi.physical={uniforms:mn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var yl={r:0,b:0,g:0},ex=new Dt,Zd=new it;Zd.set(-1,0,0,0,1,0,0,0,1);function tx(i,e,t,n,s,o){let l=new nt(0),h=s===!0?0:1,d,f,m=null,x=0,g=null,y=new WeakMap,w=null;function P(O){let D=O.isScene===!0?O.background:null;if(D&&D.isTexture){let M=D.mapping;(M===Ai||M===Vi||M===Ws||M===Xs)&&O.backgroundBlurriness>0&&D.isPMREMTexture===!1?D=S(O):D=e.get(D)}return D}function S(O){let D=O.background,M=y.get(O);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},y.set(O,M));let T=O.backgroundBlurriness;if(M.texture!==D||M.version!==D.pmremVersion||M.blurriness!==T){let q=D.image;if(!(q&&(D.isCubeTexture===!0?q.length===6&&q.includes(void 0)===!1:q.height>0)))return null;w===null&&(w=new sh(i)),M.renderTarget=w.fromTexture(D,T,M.renderTarget),M.texture!==D&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),D.addEventListener("dispose",M.onTextureDispose),M.texture=D),M.version=D.pmremVersion,M.blurriness=T}return M.renderTarget.texture}function v(O){let D=!1,M=P(O);M===null?k(l,h):M&&M.isColor&&(k(M,1),D=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||D)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(O,D){let M=P(D);M&&M.isCubeTexture?(f===void 0&&(f=new ut(new xn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:ur(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,q,z){this.matrixWorld.copyPosition(z.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=M,f.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ex.makeRotationFromEuler(D.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Zd),f.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,(m!==M||x!==M.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,m=M,x=M.version,g=i.toneMapping),f.layers.enableAll(),O.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new ut(new Ti(2,2),new ci({name:"BackgroundMaterial",uniforms:ur(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,d.material.toneMapped=gt.getTransfer(M.colorSpace)!==Tt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(m!==M||x!==M.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=M,x=M.version,g=i.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null))}function k(O,D){O.getRGB(yl,Qc(i)),t.buffers.color.setClear(yl.r,yl.g,yl.b,D,o)}function L(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),y=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return l},setClearColor:function(O,D=1){l.set(O),h=D,k(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(O){h=O,k(l,h)},render:v,addToRenderList:I,dispose:L}}function nx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),o=s,l=!1;function h(Z,U,X,te,ie){let ue=!1,Q=x(Z,te,X,U);o!==Q&&(o=Q,f(o.object)),ue=y(Z,te,X,ie),ue&&w(Z,te,X,ie),ie!==null&&e.update(ie,i.ELEMENT_ARRAY_BUFFER),(ue||l)&&(l=!1,L(Z,U,X,te),ie!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function d(){return i.createVertexArray()}function f(Z){return i.bindVertexArray(Z)}function m(Z){return i.deleteVertexArray(Z)}function x(Z,U,X,te){let ie=te.wireframe===!0,ue=n[U.id];ue===void 0&&(ue={},n[U.id]=ue);let Q=Z.isInstancedMesh===!0?Z.id:0,pe=ue[Q];pe===void 0&&(pe={},ue[Q]=pe);let se=pe[X.id];se===void 0&&(se={},pe[X.id]=se);let me=se[ie];return me===void 0&&(me=g(d()),se[ie]=me),me}function g(Z){let U=[],X=[],te=[];for(let ie=0;ie<t;ie++)U[ie]=0,X[ie]=0,te[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:te,object:Z,attributes:{},index:null}}function y(Z,U,X,te){let ie=o.attributes,ue=U.attributes,Q=0,pe=X.getAttributes();for(let se in pe)if(pe[se].location>=0){let Fe=ie[se],Ge=ue[se];if(Ge===void 0&&(se==="instanceMatrix"&&Z.instanceMatrix&&(Ge=Z.instanceMatrix),se==="instanceColor"&&Z.instanceColor&&(Ge=Z.instanceColor)),Fe===void 0||Fe.attribute!==Ge||Ge&&Fe.data!==Ge.data)return!0;Q++}return o.attributesNum!==Q||o.index!==te}function w(Z,U,X,te){let ie={},ue=U.attributes,Q=0,pe=X.getAttributes();for(let se in pe)if(pe[se].location>=0){let Fe=ue[se];Fe===void 0&&(se==="instanceMatrix"&&Z.instanceMatrix&&(Fe=Z.instanceMatrix),se==="instanceColor"&&Z.instanceColor&&(Fe=Z.instanceColor));let Ge={};Ge.attribute=Fe,Fe&&Fe.data&&(Ge.data=Fe.data),ie[se]=Ge,Q++}o.attributes=ie,o.attributesNum=Q,o.index=te}function P(){let Z=o.newAttributes;for(let U=0,X=Z.length;U<X;U++)Z[U]=0}function S(Z){v(Z,0)}function v(Z,U){let X=o.newAttributes,te=o.enabledAttributes,ie=o.attributeDivisors;X[Z]=1,te[Z]===0&&(i.enableVertexAttribArray(Z),te[Z]=1),ie[Z]!==U&&(i.vertexAttribDivisor(Z,U),ie[Z]=U)}function I(){let Z=o.newAttributes,U=o.enabledAttributes;for(let X=0,te=U.length;X<te;X++)U[X]!==Z[X]&&(i.disableVertexAttribArray(X),U[X]=0)}function k(Z,U,X,te,ie,ue,Q){Q===!0?i.vertexAttribIPointer(Z,U,X,ie,ue):i.vertexAttribPointer(Z,U,X,te,ie,ue)}function L(Z,U,X,te){P();let ie=te.attributes,ue=X.getAttributes(),Q=U.defaultAttributeValues;for(let pe in ue){let se=ue[pe];if(se.location>=0){let me=ie[pe];if(me===void 0&&(pe==="instanceMatrix"&&Z.instanceMatrix&&(me=Z.instanceMatrix),pe==="instanceColor"&&Z.instanceColor&&(me=Z.instanceColor)),me!==void 0){let Fe=me.normalized,Ge=me.itemSize,lt=e.get(me);if(lt===void 0)continue;let de=lt.buffer,De=lt.type,Oe=lt.bytesPerElement,Be=De===i.INT||De===i.UNSIGNED_INT||me.gpuType===No;if(me.isInterleavedBufferAttribute){let we=me.data,Ye=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Rt=me.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let ge=0;ge<se.locationSize;ge++)v(se.location+ge,we.meshPerAttribute);Z.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let ge=0;ge<se.locationSize;ge++)S(se.location+ge);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ge=0;ge<se.locationSize;ge++)k(se.location+ge,Ge/se.locationSize,De,Fe,Ye*Oe,(Rt+Ge/se.locationSize*ge)*Oe,Be)}else{if(me.isInstancedBufferAttribute){for(let we=0;we<se.locationSize;we++)v(se.location+we,me.meshPerAttribute);Z.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let we=0;we<se.locationSize;we++)S(se.location+we);i.bindBuffer(i.ARRAY_BUFFER,de);for(let we=0;we<se.locationSize;we++)k(se.location+we,Ge/se.locationSize,De,Fe,Ge*Oe,Ge/se.locationSize*we*Oe,Be)}}else if(Q!==void 0){let Fe=Q[pe];if(Fe!==void 0)switch(Fe.length){case 2:i.vertexAttrib2fv(se.location,Fe);break;case 3:i.vertexAttrib3fv(se.location,Fe);break;case 4:i.vertexAttrib4fv(se.location,Fe);break;default:i.vertexAttrib1fv(se.location,Fe)}}}}I()}function O(){q();for(let Z in n){let U=n[Z];for(let X in U){let te=U[X];for(let ie in te){let ue=te[ie];for(let Q in ue)m(ue[Q].object),delete ue[Q];delete te[ie]}}delete n[Z]}}function D(Z){if(n[Z.id]===void 0)return;let U=n[Z.id];for(let X in U){let te=U[X];for(let ie in te){let ue=te[ie];for(let Q in ue)m(ue[Q].object),delete ue[Q];delete te[ie]}}delete n[Z.id]}function M(Z){for(let U in n){let X=n[U];for(let te in X){let ie=X[te];if(ie[Z.id]===void 0)continue;let ue=ie[Z.id];for(let Q in ue)m(ue[Q].object),delete ue[Q];delete ie[Z.id]}}}function T(Z){for(let U in n){let X=n[U],te=Z.isInstancedMesh===!0?Z.id:0,ie=X[te];if(ie!==void 0){for(let ue in ie){let Q=ie[ue];for(let pe in Q)m(Q[pe].object),delete Q[pe];delete ie[ue]}delete X[te],Object.keys(X).length===0&&delete n[U]}}}function q(){z(),l=!0,o!==s&&(o=s,f(o.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:q,resetDefaultState:z,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:P,enableAttribute:S,disableUnusedAttributes:I}}function ix(i,e,t){let n;function s(d){n=d}function o(d,f){i.drawArrays(n,d,f),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawArraysInstanced(n,d,f,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,f,0,m);let g=0;for(let y=0;y<m;y++)g+=f[y];t.update(g,n,1)}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function rx(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(M){return!(M!==Jn&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){let T=M===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Mn&&M!==In&&!T&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",m=d(f);m!==f&&(et("WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);let x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),k=i.getParameter(i.MAX_VARYING_VECTORS),L=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:w,maxTextureSize:P,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:I,maxVaryings:k,maxFragmentUniforms:L,maxSamples:O,samples:D}}function sx(i){let e=this,t=null,n=0,s=!1,o=!1,l=new $n,h=new it,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let y=x.length!==0||g||n!==0||s;return s=g,n=x.length,y},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(x,g){t=m(x,g,0)},this.setState=function(x,g,y){let w=x.clippingPlanes,P=x.clipIntersection,S=x.clipShadows,v=i.get(x);if(!s||w===null||w.length===0||o&&!S)o?m(null):f();else{let I=o?0:n,k=I*4,L=v.clippingState||null;d.value=L,L=m(w,g,k,y);for(let O=0;O!==k;++O)L[O]=t[O];v.clippingState=L,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=I}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(x,g,y,w){let P=x!==null?x.length:0,S=null;if(P!==0){if(S=d.value,w!==!0||S===null){let v=y+P*4,I=g.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<v)&&(S=new Float32Array(v));for(let k=0,L=y;k!==P;++k,L+=4)l.copy(x[k]).applyMatrix4(I,h),l.normal.toArray(S,L),S[L+3]=l.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,S}}var Pd=256,ax=3,ox=20,Jd=256,Kd=16,lx=3,cx=new J,hx=new nt,Jr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:l=256,position:h=cx}=o,d=this._renderer;this._setSize(l);let f=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let x=d.autoClear,g=d.autoClearColor,y=d.autoClearDepth,w=d.autoClearStencil,P=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,P===null&&(e.background=d.getClearColor(hx));let S=new Xr(n,s,m);return S.position.copy(h),S.update(d,e),d.autoClear=x,d.autoClearColor=g,d.autoClearDepth=y,d.autoClearStencil=w,e.background=P,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Pd,vl(e))}_fromTexture(e,t){e.mapping===Ai||e.mapping===Vi?this._setSize(e.image.length===0?Pd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ml(e,!1,!1),n=Math.log2(e)-ax;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ux(),this._integrationMaterial=dx());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/Kd);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-lx)o.roughness.value=h,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let d=h>0?Math.log2(t)+.5*Math.log2(6/(Jd*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=d,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fx());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,n)}};function ux(){return Kr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dx(){return Kr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fx(){return Kr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ox}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function px(i){let e=new WeakMap,t=new WeakMap,n=null;function s(g,y=!1){return g==null?null:y?l(g):o(g)}function o(g){if(g&&g.isTexture){let y=g.mapping;if(y===Ws||y===Xs)if(e.has(g)){let w=e.get(g).texture;return h(w,g.mapping)}else{let w=g.image;if(w&&w.height>0){let P=new na(w.height);return P.fromEquirectangularTexture(i,g),e.set(g,P),g.addEventListener("dispose",f),h(P.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let y=g.mapping,w=y===Ws||y===Xs,P=y===Ai||y===Vi;if(w||P){let S=t.get(g),v=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return n===null&&(n=new Jr(i)),S=w?n.fromEquirectangular(g,S):n.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),S.texture;if(S!==void 0)return S.texture;{let I=g.image;return w&&I&&I.height>0||P&&I&&d(I)?(n===null&&(n=new Jr(i)),S=w?n.fromEquirectangular(g):n.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),g.addEventListener("dispose",m),S.texture):null}}}return g}function h(g,y){return y===Ws?g.mapping=Ai:y===Xs&&(g.mapping=Vi),g}function d(g){let y=0,w=6;for(let P=0;P<w;P++)g[P]!==void 0&&y++;return y===w}function f(g){let y=g.target;y.removeEventListener("dispose",f);let w=e.get(y);w!==void 0&&(e.delete(y),w.dispose())}function m(g){let y=g.target;y.removeEventListener("dispose",m);let w=t.get(y);w!==void 0&&(t.delete(y),w.dispose())}function x(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function mx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Un("WebGLRenderer: "+n+" extension not supported."),s}}}function gx(i,e,t,n){let s={},o=new WeakMap,l=new FinalizationRegistry(w=>delete s[w]);function h(w){d(w.target)}function d(w){w.index!==null&&e.remove(w.index);for(let S in w.attributes)e.remove(w.attributes[S]);w.removeEventListener("dispose",h),delete s[w.id],l.unregister(w);let P=o.get(w);P&&(e.remove(P),o.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function f(w,P){return s[P.id]!==void 0||(P.addEventListener("dispose",h),s[P.id]=new WeakRef(P),l.register(P,P.id,P),t.memory.geometries++),P}function m(w){let P=w.attributes;for(let S in P)e.update(P[S],i.ARRAY_BUFFER)}function x(w){let P=w.index,S=w.attributes.position,v=0;if(S===void 0)return;let I=P!==null?P.count:S.count-1,k=S.count>=65535?ws:bs,L=new k(Math.ceil(I/3)*6,1),O=L.array;if(P!==null){let M=P.array;v=P.version;for(let T=0,q=0;T<I;T+=3){let z=M[T+0],Z=M[T+1],U=M[T+2];O[q++]=z,O[q++]=Z,O[q++]=Z,O[q++]=U,O[q++]=U,O[q++]=z}}else{v=S.version;for(let M=0,T=0;M<I;M+=3){let q=M+0,z=M+1,Z=M+2;O[T++]=q,O[T++]=z,O[T++]=z,O[T++]=Z,O[T++]=Z,O[T++]=q}}L.version=v;let D=o.get(w);D&&e.remove(D),o.set(w,L)}function g(w){let P=o.get(w);if(P){let S=w.index;S!==null&&P.version<S.version&&x(w)}else x(w);return o.get(w)}function y(){for(let w in s){let P=s[w].deref();P!==void 0&&d(P)}}return{get:f,update:m,getWireframeAttribute:g,dispose:y}}function _x(i,e,t){let n;function s(x){n=x}let o,l;function h(x){o=x.type,l=x.bytesPerElement}function d(x,g){i.drawElements(n,g,o,x*l),t.update(g,n,1)}function f(x,g,y){y!==0&&(i.drawElementsInstanced(n,g,o,x*l,y),t.update(g,n,y))}function m(x,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,x,0,y);let P=0;for(let S=0;S<y;S++)P+=g[S];t.update(P,n,1)}this.setMode=s,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=m}function vx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,h){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:Qe("WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yx(i,e,t){let n=new WeakMap,s=new Ot;function o(l,h,d){let f=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,g=n.get(h);if(g===void 0||g.count!==x){let q=function(){M.dispose(),n.delete(h),h.removeEventListener("dispose",q)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,P=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],k=0;y===!0&&(k=1),w===!0&&(k=2),P===!0&&(k=3);let L=h.attributes.position.count*k,O=1;L>e.maxTextureSize&&(O=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);let D=new Float32Array(L*O*4*x),M=new xs(D,L,O,x);M.type=In,M.needsUpdate=!0;let T=k*4;for(let z=0;z<x;z++){let Z=S[z],U=v[z],X=I[z],te=L*O*4*z;for(let ie=0;ie<Z.count;ie++){let ue=ie*T;y===!0&&(s.fromBufferAttribute(Z,ie),D[te+ue+0]=s.x,D[te+ue+1]=s.y,D[te+ue+2]=s.z,D[te+ue+3]=0),w===!0&&(s.fromBufferAttribute(U,ie),D[te+ue+4]=s.x,D[te+ue+5]=s.y,D[te+ue+6]=s.z,D[te+ue+7]=0),P===!0&&(s.fromBufferAttribute(X,ie),D[te+ue+8]=s.x,D[te+ue+9]=s.y,D[te+ue+10]=s.z,D[te+ue+11]=X.itemSize===4?s.w:1)}}g={count:x,texture:M,size:new st(L,O)},n.set(h,g),h.addEventListener("dispose",q)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let y=0;for(let P=0;P<f.length;P++)y+=f[P];let w=h.morphTargetsRelative?1:1-y;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function xx(i,e,t,n,s){let o=new WeakMap;function l(f){let m=s.render.frame,x=f.geometry,g=e.get(f,x);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),o.get(f)!==m&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),o.set(f,m))),f.isSkinnedMesh){let y=f.skeleton;o.get(y)!==m&&(y.update(),o.set(y,m))}return g}function h(){o=new WeakMap}function d(f){let m=f.target;m.removeEventListener("dispose",d),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:h}}var Sx={[Lc]:"LINEAR_TONE_MAPPING",[Fc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Vs]:"ACES_FILMIC_TONE_MAPPING",[Oc]:"AGX_TONE_MAPPING",[Bc]:"NEUTRAL_TONE_MAPPING",[Uc]:"CUSTOM_TONE_MAPPING"};function Mx(i,e,t,n,s,o){let l=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,d=null,f=null,m=new fn;m.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let x=new yo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),g=new ut(m,x),y=new Hs(-1,1,1,-1,0,1),w=null,P=null,S=!1,v,I=null,k=[],L=!1,O=performance.now();this.setSize=function(D,M){l.setSize(D,M),h!==null&&h.setSize(D,M),d!==null&&d.setSize(D,M);for(let T=0;T<k.length;T++){let q=k[T];q.setSize&&q.setSize(D,M)}},this.setEffects=function(D){k=D,L=k.length>0&&k[0].isRenderPass===!0;let M=l.width,T=l.height;k.length>0&&h===null&&(h=new Cn(M,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),d=new Cn(M,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let q=s===!0&&k.some(z=>z.needsDepthTexture===!0);q!==(l.depthTexture!==null)&&(q===!0&&f===null&&(f=new Ei(M,T),o===!0&&(f.format=di,f.type=hr)),l.dispose(),l.depthTexture=q?f:null,l.resolveDepthBuffer=q,l.storeMultisampledDepthBuffer=q);for(let z=0;z<k.length;z++){let Z=k[z];Z.setSize&&Z.setSize(M,T),q&&Z.needsDepthTexture===!0&&Z.setDepthTexture&&Z.setDepthTexture(f)}},this.begin=function(D,M){if(S||D.toneMapping===ui&&k.length===0)return!1;if(I=M,M!==null){let T=M.width,q=M.height;(l.width!==T||l.height!==q)&&this.setSize(T,q)}return L===!1&&D.setRenderTarget(l),v=D.toneMapping,D.toneMapping=ui,!0},this.hasRenderPass=function(){return L},this.end=function(D){D.toneMapping=v,S=!0;let M=performance.now(),T=(M-O)/1e3;O=M;let q=l,z=h;for(let Z=0;Z<k.length;Z++){let U=k[Z];U.enabled!==!1&&(U.render(D,z,q,T),U.needsSwap!==!1&&(q=z,z=z===h?d:h))}if(w!==D.outputColorSpace||P!==D.toneMapping){w=D.outputColorSpace,P=D.toneMapping,x.defines={},gt.getTransfer(w)===Tt&&(x.defines.SRGB_TRANSFER="");let Z=Sx[P];Z&&(x.defines[Z]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=q.texture,D.setRenderTarget(I),D.render(g,y),I=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),m.dispose(),x.dispose()}}var jd=new yn,Qd=new Ei(1,1),ef=new Ds(1),tf=new xs,nf=new _o,rf=new Ps,Id=[],Dd=[],Ld=new Float32Array(16),Fd=new Float32Array(9),Nd=new Float32Array(4);function jr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=Id[s];if(o===void 0&&(o=new Float32Array(s),Id[s]=o),e!==0){n.toArray(o,0);for(let l=1,h=0;l!==e;++l)h+=t,i[l].toArray(o,h)}return o}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wl(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Qt(t,e)}}function Ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Qt(t,e)}}function Tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Qt(t,e)}}function Ax(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Nd.set(n),i.uniformMatrix2fv(this.addr,!1,Nd),Qt(t,n)}}function Rx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Fd.set(n),i.uniformMatrix3fv(this.addr,!1,Fd),Qt(t,n)}}function Cx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Qt(t,e)}else{if(jt(t,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),Qt(t,n)}}function Px(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Qt(t,e)}}function Dx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Qt(t,e)}}function Lx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Qt(t,e)}}function Fx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Qt(t,e)}}function Ux(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Qt(t,e)}}function Ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Qt(t,e)}}function El(i){return i.version===0&&(i.compareFunction=Zc,i.needsUpdate=!0),i}function Bx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=El(Qd):o=jd,t.setTexture2D(e||o,s)}function kx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||nf,s)}function zx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=El(ef):o=rf,t.setTextureCube(e||o,s)}function Gx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||tf,s)}function Hx(i){switch(i){case 5126:return bx;case 35664:return wx;case 35665:return Ex;case 35666:return Tx;case 35674:return Ax;case 35675:return Rx;case 35676:return Cx;case 5124:case 35670:return Px;case 35667:case 35671:return Ix;case 35668:case 35672:return Dx;case 35669:case 35673:return Lx;case 5125:return Fx;case 36294:return Nx;case 36295:return Ux;case 36296:return Ox;case 35678:case 36198:case 36298:case 36306:case 35682:return Bx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return Gx}}function Vx(i,e){i.uniform1fv(this.addr,e)}function Wx(i,e){let t=jr(e,this.size,2);i.uniform2fv(this.addr,t)}function Xx(i,e){let t=jr(e,this.size,3);i.uniform3fv(this.addr,t)}function $x(i,e){let t=jr(e,this.size,4);i.uniform4fv(this.addr,t)}function qx(i,e){let t=jr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Yx(i,e){let t=jr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zx(i,e){let t=jr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jx(i,e){i.uniform1iv(this.addr,e)}function Kx(i,e){i.uniform2iv(this.addr,e)}function jx(i,e){i.uniform3iv(this.addr,e)}function Qx(i,e){i.uniform4iv(this.addr,e)}function eS(i,e){i.uniform1uiv(this.addr,e)}function tS(i,e){i.uniform2uiv(this.addr,e)}function nS(i,e){i.uniform3uiv(this.addr,e)}function iS(i,e){i.uniform4uiv(this.addr,e)}function rS(i,e,t){let n=this.cache,s=e.length,o=wl(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=El(Qd):l=jd;for(let h=0;h!==s;++h)t.setTexture2D(e[h]||l,o[h])}function sS(i,e,t){let n=this.cache,s=e.length,o=wl(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||nf,o[l])}function aS(i,e,t){let n=this.cache,s=e.length,o=wl(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=El(ef):l=rf;for(let h=0;h!==s;++h)t.setTextureCube(e[h]||l,o[h])}function oS(i,e,t){let n=this.cache,s=e.length,o=wl(t,s);jt(n,o)||(i.uniform1iv(this.addr,o),Qt(n,o));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||tf,o[l])}function lS(i){switch(i){case 5126:return Vx;case 35664:return Wx;case 35665:return Xx;case 35666:return $x;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return Kx;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return eS;case 36294:return tS;case 36295:return nS;case 36296:return iS;case 35678:case 36198:case 36298:case 36306:case 35682:return rS;case 35679:case 36299:case 36307:return sS;case 35680:case 36300:case 36308:case 36293:return aS;case 36289:case 36303:case 36311:case 36292:return oS}}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hx(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lS(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let h=s[o];h.setValue(e,t[h.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function Ud(i,e){i.seq.push(e),i.map[e.id]=e}function cS(i,e,t){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let o=ih.exec(n),l=ih.lastIndex,h=o[1],d=o[2]==="]",f=o[3];if(d&&(h=h|0),f===void 0||f==="["&&l+2===s){Ud(t,f===void 0?new ah(h,i,e):new oh(h,i,e));break}else{let x=t.map[h];x===void 0&&(x=new lh(h),Ud(t,x)),t=x}}}var Zr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=e.getActiveUniform(t,l),d=e.getUniformLocation(t,h.name);cS(h,d,this)}let s=[],o=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(l):o.push(l);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,l=t.length;o!==l;++o){let h=t[o],d=n[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let l=e[s];l.id in t&&n.push(l)}return n}};function Od(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hS=37297,uS=0;function dS(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=s;l<o;l++){let h=l+1;n.push(`${h===e?">":" "} ${h}: ${t[l]}`)}return n.join(`
`)}var Bd=new it;function fS(i){gt._getMatrix(Bd,gt.workingColorSpace,i);let e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(i)){case vs:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+dS(i.getShaderSource(e),h)}else return o}function pS(i,e){let t=fS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mS={[Lc]:"Linear",[Fc]:"Reinhard",[Nc]:"Cineon",[Vs]:"ACESFilmic",[Oc]:"AgX",[Bc]:"Neutral",[Uc]:"Custom"};function gS(i,e){let t=mS[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xl=new J;function _S(){gt.getLuminanceCoefficients(xl);let i=xl.x.toFixed(4),e=xl.y.toFixed(4),t=xl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function vS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ta).join(`
`)}function yS(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),l=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[l]={type:o.type,location:i.getAttribLocation(e,l),locationSize:h}}return t}function ta(i){return i!==""}function zd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Gd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SS=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(SS,MS)}function MS(i,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var bS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(i){return i.replace(bS,wS)}function wS(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ES={[ar]:"SHADOWMAP_TYPE_PCF",[$r]:"SHADOWMAP_TYPE_VSM"};function TS(i){return ES[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var AS={[Vi]:"ENVMAP_MODE_REFRACTION"};function RS(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":AS[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var CS={[Lo]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ld]:"ENVMAP_BLENDING_ADD"};function PS(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":CS[i.combine]||"ENVMAP_BLENDING_NONE"}function IS(i,e,t,n){let s=i.getContext(),o=t.defines,l=t.vertexShader,h=t.fragmentShader,d=TS(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=RS(t),x=PS(t),g=vS(t),y=yS(o),w=s.createProgram(),P,S,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ta).join(`
`),P.length>0&&(P+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(ta).join(`
`),S.length>0&&(S+=`
`)):(P=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ta).join(`
`),S=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ui?"#define TONE_MAPPING":"",t.toneMapping!==ui?dt.tonemapping_pars_fragment:"",t.toneMapping!==ui?gS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,pS("linearToOutputTexel",t.outputColorSpace),_S(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ta).join(`
`)),l=ch(l),l=zd(l,t),l=Gd(l,t),h=ch(h),h=zd(h,t),h=Gd(h,t),l=Hd(l),h=Hd(h),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,P=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,S=["#define varying in",t.glslVersion===Jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let I=v+P+l,k=v+S+h,L=Od(s,s.VERTEX_SHADER,I),O=Od(s,s.FRAGMENT_SHADER,k);s.attachShader(w,L),s.attachShader(w,O),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function D(z){if(i.debug.checkShaderErrors){let Z=s.getProgramInfoLog(w)||"",U=s.getShaderInfoLog(L)||"",X=s.getShaderInfoLog(O)||"",te=Z.trim(),ie=U.trim(),ue=X.trim(),Q=!0,pe=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,L,O);else{let se=kd(s,L,"vertex"),me=kd(s,O,"fragment");Qe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+te+`
`+se+`
`+me)}else te!==""?et("WebGLProgram: Program Info Log:",te):(ie===""||ue==="")&&(pe=!1);pe&&(z.diagnostics={runnable:Q,programLog:te,vertexShader:{log:ie,prefix:P},fragmentShader:{log:ue,prefix:S}})}s.deleteShader(L),s.deleteShader(O),M=new Zr(s,w),T=xS(s,w)}let M;this.getUniforms=function(){return M===void 0&&D(this),M};let T;this.getAttributes=function(){return T===void 0&&D(this),T};let q=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return q===!1&&(q=s.getProgramParameter(w,hS)),q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uS++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=L,this.fragmentShader=O,this}var DS=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=DS++,this.code=e,this.usedTimes=0}};function LS(i){return i===Wi||i===Js||i===Ks}function FS(i,e,t,n,s,o){let l=new Ss,h=new hh,d=new Set,f=[],m=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return d.add(M),M===0?"uv":`uv${M}`}function w(M,T,q,z,Z,U){let X=z.fog,te=Z.geometry,ie=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?z.environment:null,ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,Q=e.get(M.envMap||ie,ue),pe=g[M.type],se=n.precision;M.precision!==null&&(se=n.getMaxPrecision(M.precision),se!==M.precision&&et("WebGLProgram.getParameters:",M.precision,"not supported, using",se,"instead."));let me=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,Fe=me!==void 0?me.length:0,Ge=0;te.morphAttributes.position!==void 0&&(Ge=1),te.morphAttributes.normal!==void 0&&(Ge=2),te.morphAttributes.color!==void 0&&(Ge=3);let lt,de,De,Oe;if(pe){let Te=pi[pe];lt=Te.vertexShader,de=Te.fragmentShader}else{lt=M.vertexShader,de=M.fragmentShader;let Te=h.getVertexShaderStage(M),rt=h.getFragmentShaderStage(M);h.update(M,Te,rt),De=Te.id,Oe=rt.id}let Be=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),Ye=Z.isInstancedMesh===!0,Rt=Z.isBatchedMesh===!0,ge=!!M.map,Ue=!!M.matcap,Lt=!!Q,ct=Lt&&Q.isPMREMTexture===!0,Ct=!!M.aoMap,Bt=!!M.lightMap,en=!!M.bumpMap&&M.wireframe===!1,Ft=!!M.normalMap,bn=!!M.displacementMap,Jt=!!M.emissiveMap,gn=!!M.metalnessMap,Xt=!!M.roughnessMap,tn=M.anisotropy>0,V=M.clearcoat>0,$t=M.diffuseRoughness>0,Pt=M.dispersion>0,At=M.retroreflectivity>0,be=M.iridescence>0,yt=M.sheen>0,qe=M.transmission>0,tt=tn&&!!M.anisotropyMap,F=V&&!!M.clearcoatMap,R=V&&!!M.clearcoatNormalMap,ee=V&&!!M.clearcoatRoughnessMap,xe=$t&&!!M.diffuseRoughnessMap,fe=be&&!!M.iridescenceMap,Ee=be&&!!M.iridescenceThicknessMap,Ce=yt&&!!M.sheenColorMap,oe=yt&&!!M.sheenRoughnessMap,le=!!M.specularMap,Ae=!!M.specularColorMap,ze=!!M.specularIntensityMap,B=qe&&!!M.transmissionMap,ae=qe&&!!M.thicknessMap,_e=!!M.gradientMap,$=!!M.alphaMap,Y=M.alphaTest>0,Re=!!M.alphaHash,Ze=!!M.extensions,ve=ui;M.toneMapped&&(Be===null||Be.isXRRenderTarget===!0)&&(ve=i.toneMapping);let Ke=ct?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,We={shaderID:pe,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:de,defines:M.defines,customVertexShaderID:De,customFragmentShaderID:Oe,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:se,batching:Rt,batchingColor:Rt&&Z._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&Z.instanceColor!==null,instancingMorph:Ye&&Z.morphTexture!==null,outputColorSpace:Be===null?i.outputColorSpace:Be.isXRRenderTarget===!0?Be.texture.colorSpace:gt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ge,matcap:Ue,envMap:Lt,envMapMode:Lt&&Q.mapping,envMapPMREM:ct,envMapMaxLod:ct?Ke.length-1:null,envMapSize:ct?Ke[0].width:null,aoMap:Ct,lightMap:Bt,bumpMap:en,normalMap:Ft,displacementMap:bn,emissiveMap:Jt,normalMapObjectSpace:Ft&&M.normalMapType===ud,normalMapTangentSpace:Ft&&M.normalMapType===js,packedNormalMap:Ft&&M.normalMapType===js&&LS(M.normalMap.format),metalnessMap:gn,roughnessMap:Xt,anisotropy:tn,anisotropyMap:tt,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:ee,diffuseRoughness:$t,diffuseRoughnessMap:xe,dispersion:Pt,retroreflection:At,iridescence:be,iridescenceMap:fe,iridescenceThicknessMap:Ee,sheen:yt,sheenColorMap:Ce,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Ae,specularIntensityMap:ze,transmission:qe,transmissionMap:B,thicknessMap:ae,gradientMap:_e,opaque:M.transparent===!1&&M.blending===qr&&M.alphaToCoverage===!1,alphaMap:$,alphaTest:Y,alphaHash:Re,combine:M.combine,mapUv:ge&&y(M.map.channel),aoMapUv:Ct&&y(M.aoMap.channel),lightMapUv:Bt&&y(M.lightMap.channel),bumpMapUv:en&&y(M.bumpMap.channel),normalMapUv:Ft&&y(M.normalMap.channel),displacementMapUv:bn&&y(M.displacementMap.channel),emissiveMapUv:Jt&&y(M.emissiveMap.channel),metalnessMapUv:gn&&y(M.metalnessMap.channel),roughnessMapUv:Xt&&y(M.roughnessMap.channel),anisotropyMapUv:tt&&y(M.anisotropyMap.channel),clearcoatMapUv:F&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&y(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&y(M.diffuseRoughnessMap.channel),iridescenceMapUv:fe&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:oe&&y(M.sheenRoughnessMap.channel),specularMapUv:le&&y(M.specularMap.channel),specularColorMapUv:Ae&&y(M.specularColorMap.channel),specularIntensityMapUv:ze&&y(M.specularIntensityMap.channel),transmissionMapUv:B&&y(M.transmissionMap.channel),thicknessMapUv:ae&&y(M.thicknessMap.channel),alphaMapUv:$&&y(M.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(Ft||tn),vertexNormals:!!te.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!te.attributes.uv&&(ge||$),fog:!!X,useFog:M.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||te.attributes.normal===void 0&&Ft===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:we,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:te.attributes.position!==void 0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:Fe,morphTextureStride:Ge,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&q.length>0,shadowMapType:i.shadowMap.type,toneMapping:ve,decodeVideoTexture:ge&&M.map.isVideoTexture===!0&&gt.getTransfer(M.map.colorSpace)===Tt,decodeVideoTextureEmissive:Jt&&M.emissiveMap.isVideoTexture===!0&&gt.getTransfer(M.emissiveMap.colorSpace)===Tt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Sn,flipSided:M.side===on,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ze&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&M.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return We.vertexUv1s=d.has(1),We.vertexUv2s=d.has(2),We.vertexUv3s=d.has(3),d.clear(),We}function P(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let q in M.defines)T.push(q),T.push(M.defines[q]);return M.isRawShaderMaterial===!1&&(S(T,M),v(T,M)),T.push(M.customProgramCacheKey),T.join()}function S(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function v(M,T){l.disableAll(),T.instancing&&l.enable(0),T.instancingColor&&l.enable(1),T.instancingMorph&&l.enable(2),T.matcap&&l.enable(3),T.envMap&&l.enable(4),T.normalMapObjectSpace&&l.enable(5),T.normalMapTangentSpace&&l.enable(6),T.clearcoat&&l.enable(7),T.iridescence&&l.enable(8),T.alphaTest&&l.enable(9),T.vertexColors&&l.enable(10),T.vertexAlphas&&l.enable(11),T.vertexUv1s&&l.enable(12),T.vertexUv2s&&l.enable(13),T.vertexUv3s&&l.enable(14),T.vertexTangents&&l.enable(15),T.anisotropy&&l.enable(16),T.alphaHash&&l.enable(17),T.batching&&l.enable(18),T.dispersion&&l.enable(19),T.retroreflection&&l.enable(24),T.diffuseRoughness&&l.enable(25),T.batchingColor&&l.enable(20),T.gradientMap&&l.enable(21),T.packedNormalMap&&l.enable(22),T.vertexNormals&&l.enable(23),M.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reversedDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),T.numLightProbeGrids>0&&l.enable(22),T.hasPositionAttribute&&l.enable(23),M.push(l.mask)}function I(M){let T=g[M.type],q;if(T){let z=pi[T];q=wd.clone(z.uniforms)}else q=M.uniforms;return q}function k(M,T){let q=m.get(T);return q!==void 0?++q.usedTimes:(q=new IS(i,T,M,s),f.push(q),m.set(T,q)),q}function L(M){if(--M.usedTimes===0){let T=f.indexOf(M);f[T]=f[f.length-1],f.pop(),m.delete(M.cacheKey),M.destroy()}}function O(M){h.remove(M)}function D(){h.dispose()}return{getParameters:w,getProgramCacheKey:P,getUniforms:I,acquireProgram:k,releaseProgram:L,releaseShaderCache:O,programs:f,dispose:D}}function NS(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function s(l,h,d){i.get(l)[h]=d}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function US(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function l(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function h(g,y,w,P,S,v){let I=i[e];return I===void 0?(I={id:g.id,object:g,geometry:y,material:w,materialVariant:l(g),groupOrder:P,renderOrder:g.renderOrder,z:S,group:v},i[e]=I):(I.id=g.id,I.object=g,I.geometry=y,I.material=w,I.materialVariant=l(g),I.groupOrder=P,I.renderOrder=g.renderOrder,I.z=S,I.group=v),e++,I}function d(g,y,w,P,S,v,I){I.reversedDepth===!0&&(S=-S);let k=h(g,y,w,P,S,v);w.transmission>0?n.push(k):w.transparent===!0?s.push(k):t.push(k)}function f(g,y,w,P,S,v){let I=h(g,y,w,P,S,v);w.transmission>0?n.unshift(I):w.transparent===!0?s.unshift(I):t.unshift(I)}function m(g,y){t.length>1&&t.sort(g||US),n.length>1&&n.sort(y||Wd),s.length>1&&s.sort(y||Wd)}function x(){for(let g=e,y=i.length;g<y;g++){let w=i[g];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:d,unshift:f,finish:x,sort:m}}function OS(){let i=new WeakMap;function e(n,s){let o=i.get(n),l;return o===void 0?(l=new Xd,i.set(n,[l])):s>=o.length?(l=new Xd,o.push(l)):l=o[s],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function BS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new nt};break;case"SpotLight":t={position:new J,direction:new J,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function kS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var zS=0;function GS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function HS(i){let e=new BS,t=kS(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,o=new Dt,l=new Dt;function h(f){let m=0,x=0,g=0,y=0,w=0,P=0,S=0,v=0,I=0,k=0,L=0,O=0,D=0,M=0,T=0,q=0;f.sort(GS);for(let Z=0,U=f.length;Z<U;Z++){let X=f[Z],te=X.color,ie=X.intensity,ue=X.distance,Q=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===Wi?Q=X.shadow.map.texture:Q=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)m+=te.r*ie,x+=te.g*ie,g+=te.b*ie;else if(X.isSunLight){let pe=e.get(X);if(pe.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let se=X.shadow,me=t.get(X);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),n.sunShadow[w]=me,n.sunShadowMap[w]=Q;let Fe=se.getViewportCount();for(let Ge=0;Ge<Fe;Ge++)n.sunShadowMatrix[P+Ge]=se.getMatrix(Ge),n.sunShadowCascade[P+Ge]=se._cascadeData[Ge];P+=Fe,w++}n.sun[y]=pe,y++}else if(X.isDirectionalLight){let pe=e.get(X);if(pe.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let se=X.shadow,me=t.get(X);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize=se.mapSize,n.directionalShadow[S]=me,n.directionalShadowMap[S]=Q,n.directionalShadowMatrix[S]=X.shadow.matrix,O++}n.directional[S]=pe,S++}else if(X.isSpotLight){let pe=e.get(X);pe.position.setFromMatrixPosition(X.matrixWorld),pe.color.copy(te).multiplyScalar(ie),pe.distance=ue,pe.coneCos=Math.cos(X.angle),pe.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),pe.decay=X.decay,n.spot[I]=pe;let se=X.shadow;if(X.map&&(n.spotLightMap[T]=X.map,T++,se.updateMatrices(X),X.castShadow&&q++),n.spotLightMatrix[I]=se.matrix,X.castShadow){let me=t.get(X);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize=se.mapSize,n.spotShadow[I]=me,n.spotShadowMap[I]=Q,M++}I++}else if(X.isRectAreaLight){let pe=e.get(X);pe.color.copy(te).multiplyScalar(ie),pe.halfWidth.set(X.width*.5,0,0),pe.halfHeight.set(0,X.height*.5,0),n.rectArea[k]=pe,k++}else if(X.isPointLight){let pe=e.get(X);if(pe.color.copy(X.color).multiplyScalar(X.intensity),pe.distance=X.distance,pe.decay=X.decay,X.castShadow){let se=X.shadow,me=t.get(X);me.shadowIntensity=se.intensity,me.shadowBias=se.bias,me.shadowNormalBias=se.normalBias,me.shadowRadius=se.radius,me.shadowMapSize=se.mapSize,me.shadowCameraNear=se.camera.near,me.shadowCameraFar=se.camera.far,n.pointShadow[v]=me,n.pointShadowMap[v]=Q,n.pointShadowMatrix[v]=X.shadow.matrix,D++}n.point[v]=pe,v++}else if(X.isHemisphereLight){let pe=e.get(X);pe.skyColor.copy(X.color).multiplyScalar(ie),pe.groundColor.copy(X.groundColor).multiplyScalar(ie),n.hemi[L]=pe,L++}}k>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=x,n.ambient[2]=g;let z=n.hash;(z.sunLength!==y||z.directionalLength!==S||z.pointLength!==v||z.spotLength!==I||z.rectAreaLength!==k||z.hemiLength!==L||z.numSunShadows!==w||z.numDirectionalShadows!==O||z.numPointShadows!==D||z.numSpotShadows!==M||z.numSpotMaps!==T)&&(n.sun.length=y,n.directional.length=S,n.spot.length=I,n.rectArea.length=k,n.point.length=v,n.hemi.length=L,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=P,n.sunShadowCascade.length=P,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+T-q,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=q,z.sunLength=y,z.directionalLength=S,z.pointLength=v,z.spotLength=I,z.rectAreaLength=k,z.hemiLength=L,z.numSunShadows=w,z.numDirectionalShadows=O,z.numPointShadows=D,z.numSpotShadows=M,z.numSpotMaps=T,n.version=zS++)}function d(f,m){let x=0,g=0,y=0,w=0,P=0,S=0,v=m.matrixWorldInverse;for(let I=0,k=f.length;I<k;I++){let L=f[I];if(L.isSunLight){let O=n.sun[x];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(v),x++}else if(L.isDirectionalLight){let O=n.directional[g];O.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(v),g++}else if(L.isSpotLight){let O=n.spot[w];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(v),O.direction.setFromMatrixPosition(L.matrixWorld),s.setFromMatrixPosition(L.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(v),w++}else if(L.isRectAreaLight){let O=n.rectArea[P];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(v),l.identity(),o.copy(L.matrixWorld),o.premultiply(v),l.extractRotation(o),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),O.halfWidth.applyMatrix4(l),O.halfHeight.applyMatrix4(l),P++}else if(L.isPointLight){let O=n.point[y];O.position.setFromMatrixPosition(L.matrixWorld),O.position.applyMatrix4(v),y++}else if(L.isHemisphereLight){let O=n.hemi[S];O.direction.setFromMatrixPosition(L.matrixWorld),O.direction.transformDirection(v),S++}}}return{setup:h,setupView:d,state:n}}function $d(i){let e=new HS(i),t=[],n=[],s=[];function o(x){m.camera=x,t.length=0,n.length=0,s.length=0}function l(x){x.isLightProbeGrid?s.push(x):t.push(x)}function h(x){n.push(x)}function d(){e.setup(t),s.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function f(x){e.setupView(t,x)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:h}}function VS(i){let e=new WeakMap;function t(s,o=0){let l=e.get(s),h;return l===void 0?(h=new $d(i),e.set(s,[h])):o>=l.length?(h=new $d(i),l.push(h)):h=l[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var WS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,XS=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,$S=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],qS=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],qd=new Dt,ea=new J,rh=new J;function YS(i,e,t){let n=new Ui,s=new st,o=new st,l=new Ot,h=new xo,d=new So,f={},m=t.maxTextureSize,x={[Hi]:on,[on]:Hi,[Sn]:Sn},g=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:WS,fragmentShader:XS}),y=g.clone();y.defines.HORIZONTAL_PASS=1;let w=new fn;w.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new ut(w,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ar;let v=this.type;this.render=function(D,M,T){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||D.length===0)return;this.type===Hu&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ar);let q=i.getRenderTarget(),z=i.getActiveCubeFace(),Z=i.getActiveMipmapLevel(),U=i.state;U.setBlending(or),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let X=v!==this.type;X&&M.traverse(function(te){te.material&&(Array.isArray(te.material)?te.material.forEach(ie=>ie.needsUpdate=!0):te.material.needsUpdate=!0)});for(let te=0,ie=D.length;te<ie;te++){let ue=D[te],Q=ue.shadow;if(Q===void 0){et("WebGLShadowMap:",ue,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let pe=Q.getFrameExtents();s.multiply(pe),o.copy(Q.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/pe.x),s.x=o.x*pe.x,Q.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/pe.y),s.y=o.y*pe.y,Q.mapSize.y=o.y));let se=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=se,Q.map===null||X===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===$r){if(ue.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Cn(s.x,s.y,{format:Wi,type:Zn,minFilter:vn,magFilter:vn,generateMipmaps:!1}),Q.map.texture.name=ue.name+".shadowMap",Q.map.depthTexture=new Ei(s.x,s.y,In),Q.map.depthTexture.name=ue.name+".shadowMapDepth",Q.map.depthTexture.format=si,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Gt,Q.map.depthTexture.magFilter=Gt}else ue.isPointLight?(Q.map=new na(s.x),Q.map.depthTexture=new Ds(s.x,Yn)):(Q.map=new Cn(s.x,s.y),Q.map.depthTexture=new Ei(s.x,s.y,Yn)),Q.map.depthTexture.name=ue.name+".shadowMap",Q.map.depthTexture.format=si,this.type===ar?(Q.map.depthTexture.compareFunction=se?Yc:qc,Q.map.depthTexture.minFilter=vn,Q.map.depthTexture.magFilter=vn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=Gt,Q.map.depthTexture.magFilter=Gt);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let me=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ue.isPointLight!==!0&&Q.updateMatrices(ue,T);let Fe=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:T.layers;for(let Ge=0;Ge<me;Ge++){let lt=Q.getCamera(Ge);if(ue.isPointLight){let de=Q.camera,De=Q.matrix,Oe=ue.distance||de.far;Oe!==de.far&&(de.far=Oe,de.updateProjectionMatrix()),ea.setFromMatrixPosition(ue.matrixWorld),de.position.copy(ea),rh.copy(de.position),rh.add($S[Ge]),de.up.copy(qS[Ge]),de.lookAt(rh),de.updateMatrixWorld(),De.makeTranslation(-ea.x,-ea.y,-ea.z),qd.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(qd,de.coordinateSystem,de.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,Ge),i.clear();else{Ge===0&&(i.setRenderTarget(Q.map),i.clear());let de=Q.getViewport(Ge);l.set(o.x*de.x,o.y*de.y,o.x*de.z,o.y*de.w),U.viewport(l)}n=Q.getFrustum(Ge),L(M,T,lt,ue,Fe,this.type)}Q.isPointLightShadow!==!0&&this.type===$r&&I(Q,T),Q.needsUpdate=!1}v=this.type,S.needsUpdate=!1,i.setRenderTarget(q,z,Z)};function I(D,M){let T=e.update(P);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,y.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),D.mapPass===null?D.mapPass=new Cn(s.x,s.y,{format:Wi,type:Zn}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value.set(D.map.width,D.map.height),g.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(M,null,T,g,P,null),y.uniforms.shadow_pass.value=D.mapPass.texture,y.uniforms.resolution.value.set(D.map.width,D.map.height),y.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(M,null,T,y,P,null)}function k(D,M,T,q){let z=null,Z=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(Z!==void 0)z=Z;else if(z=T.isPointLight===!0?d:h,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=z.uuid,X=M.uuid,te=f[U];te===void 0&&(te={},f[U]=te);let ie=te[X];ie===void 0&&(ie=z.clone(),te[X]=ie,M.addEventListener("dispose",O)),z=ie}if(z.visible=M.visible,z.wireframe=M.wireframe,q===$r?z.side=M.shadowSide!==null?M.shadowSide:M.side:z.side=M.shadowSide!==null?M.shadowSide:x[M.side],z.alphaMap=M.alphaMap,z.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,z.map=M.map,z.clipShadows=M.clipShadows,z.clippingPlanes=M.clippingPlanes,z.clipIntersection=M.clipIntersection,z.displacementMap=M.displacementMap,z.displacementScale=M.displacementScale,z.displacementBias=M.displacementBias,z.wireframeLinewidth=M.wireframeLinewidth,z.linewidth=M.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let U=i.properties.get(z);U.light=T}return z}function L(D,M,T,q,z,Z){if(D.visible===!1)return;if(D.layers.test(z)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&Z===$r)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);let te=e.update(D),ie=D.material;if(Array.isArray(ie)){let ue=te.groups;for(let Q=0,pe=ue.length;Q<pe;Q++){let se=ue[Q],me=ie[se.materialIndex];if(me&&me.visible){let Fe=k(D,me,q,Z);D.onBeforeShadow(i,D,M,T,te,Fe,se),i.renderBufferDirect(T,null,te,Fe,D,se),D.onAfterShadow(i,D,M,T,te,Fe,se)}}}else if(ie.visible){let ue=k(D,ie,q,Z);D.onBeforeShadow(i,D,M,T,te,ue,null),i.renderBufferDirect(T,null,te,ue,D,null),D.onAfterShadow(i,D,M,T,te,ue,null)}}let X=D.children;for(let te=0,ie=X.length;te<ie;te++)L(X[te],M,T,q,z,Z)}function O(D){D.target.removeEventListener("dispose",O);for(let T in f){let q=f[T],z=D.target.uuid;z in q&&(q[z].dispose(),delete q[z])}}}function ZS(i,e){function t(){let B=!1,ae=new Ot,_e=null,$=new Ot(0,0,0,0);return{setMask:function(Y){_e!==Y&&!B&&(i.colorMask(Y,Y,Y,Y),_e=Y)},setLocked:function(Y){B=Y},setClear:function(Y,Re,Ze,ve,Ke){Ke===!0&&(Y*=ve,Re*=ve,Ze*=ve),ae.set(Y,Re,Ze,ve),$.equals(ae)===!1&&(i.clearColor(Y,Re,Ze,ve),$.copy(ae))},reset:function(){B=!1,_e=null,$.set(-1,0,0,0)}}}function n(){let B=!1,ae=!1,_e=null,$=null,Y=null;return{setReversed:function(Re){if(ae!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ae=Re;let ve=Y;Y=null,this.setClear(ve)}},getReversed:function(){return ae},setTest:function(Re){Re?we(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(Re){_e!==Re&&!B&&(i.depthMask(Re),_e=Re)},setFunc:function(Re){if(ae&&(Re=Md[Re]),$!==Re){switch(Re){case ro:i.depthFunc(i.NEVER);break;case so:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Fr:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=Re}},setLocked:function(Re){B=Re},setClear:function(Re){Y!==Re&&(Y=Re,ae&&(Re=1-Re),i.clearDepth(Re))},reset:function(){B=!1,_e=null,$=null,Y=null,ae=!1}}}function s(){let B=!1,ae=null,_e=null,$=null,Y=null,Re=null,Ze=null,ve=null,Ke=null;return{setTest:function(We){B||(We?we(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(We){ae!==We&&!B&&(i.stencilMask(We),ae=We)},setFunc:function(We,Te,rt){(_e!==We||$!==Te||Y!==rt)&&(i.stencilFunc(We,Te,rt),_e=We,$=Te,Y=rt)},setOp:function(We,Te,rt){(Re!==We||Ze!==Te||ve!==rt)&&(i.stencilOp(We,Te,rt),Re=We,Ze=Te,ve=rt)},setLocked:function(We){B=We},setClear:function(We){Ke!==We&&(i.clearStencil(We),Ke=We)},reset:function(){B=!1,ae=null,_e=null,$=null,Y=null,Re=null,Ze=null,ve=null,Ke=null}}}let o=new t,l=new n,h=new s,d={},f=new WeakMap,m={},x={},g={},y=new WeakMap,w=[],P=null,S=!1,v=null,I=null,k=null,L=null,O=null,D=null,M=null,T=new nt(0,0,0),q=0,z=!1,Z=null,U=null,X=null,te=null,ie=null,ue=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,pe=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(pe=parseFloat(/^WebGL (\d)/.exec(se)[1]),Q=pe>=1):se.indexOf("OpenGL ES")!==-1&&(pe=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Q=pe>=2);let me=null,Fe={},Ge=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),de=new Ot().fromArray(Ge),De=new Ot().fromArray(lt);function Oe(B,ae,_e,$){let Y=new Uint8Array(4),Re=i.createTexture();i.bindTexture(B,Re),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<_e;Ze++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,Y):i.texImage2D(ae+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Y);return Re}let Be={};Be[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),Be[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Be[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Be[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),we(i.DEPTH_TEST),l.setFunc(Fr),Ft(!1),bn(Rc),we(i.CULL_FACE),Bt(or);function we(B){m[B]!==!0&&(i.enable(B),m[B]=!0)}function Ye(B){m[B]!==!1&&(i.disable(B),m[B]=!1)}function Rt(B,ae){return B===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===ae&&g[i.READ_FRAMEBUFFER]===ae?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ae),g[i.DRAW_FRAMEBUFFER]=ae,g[i.READ_FRAMEBUFFER]=ae,!0):g[B]===ae?!1:(i.bindFramebuffer(B,ae),g[B]=ae,!0)}function ge(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),g[B]||null}function Ue(B,ae){let _e=w,$=!1;if(B){_e=y.get(ae),_e===void 0&&(_e=[],y.set(ae,_e));let Y=B.textures;if(_e.length!==Y.length||_e[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ze=Y.length;Re<Ze;Re++)_e[Re]=i.COLOR_ATTACHMENT0+Re;_e.length=Y.length,$=!0}}else _e[0]!==i.BACK&&(_e[0]=i.BACK,$=!0);$&&i.drawBuffers(_e)}function Lt(B){return P!==B?(i.useProgram(B),P=B,!0):!1}let ct={[lr]:i.FUNC_ADD,[Wu]:i.FUNC_SUBTRACT,[Xu]:i.FUNC_REVERSE_SUBTRACT};ct[$u]=i.MIN,ct[qu]=i.MAX;let Ct={[Yu]:i.ZERO,[Zu]:i.ONE,[Ju]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[nd]:i.SRC_ALPHA_SATURATE,[ed]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Ku]:i.ONE_MINUS_SRC_COLOR,[Dc]:i.ONE_MINUS_SRC_ALPHA,[td]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[id]:i.CONSTANT_COLOR,[rd]:i.ONE_MINUS_CONSTANT_COLOR,[sd]:i.CONSTANT_ALPHA,[ad]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(B,ae,_e,$,Y,Re,Ze,ve,Ke,We){if(B===or){S===!0&&(Ye(i.BLEND),S=!1);return}if(S===!1&&(we(i.BLEND),S=!0),B!==Vu){if(B!==v||We!==z){if((I!==lr||O!==lr)&&(i.blendEquation(i.FUNC_ADD),I=lr,O=lr),We)switch(B){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case Cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Qe("WebGLState: Invalid blending: ",B);break}else switch(B){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Cc:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pc:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",B);break}k=null,L=null,D=null,M=null,T.set(0,0,0),q=0,v=B,z=We}return}Y=Y||ae,Re=Re||_e,Ze=Ze||$,(ae!==I||Y!==O)&&(i.blendEquationSeparate(ct[ae],ct[Y]),I=ae,O=Y),(_e!==k||$!==L||Re!==D||Ze!==M)&&(i.blendFuncSeparate(Ct[_e],Ct[$],Ct[Re],Ct[Ze]),k=_e,L=$,D=Re,M=Ze),(ve.equals(T)===!1||Ke!==q)&&(i.blendColor(ve.r,ve.g,ve.b,Ke),T.copy(ve),q=Ke),v=B,z=!1}function en(B,ae){B.side===Sn?Ye(i.CULL_FACE):we(i.CULL_FACE);let _e=B.side===on;ae&&(_e=!_e),Ft(_e),B.blending===qr&&B.transparent===!1?Bt(or):Bt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),o.setMask(B.colorWrite);let $=B.stencilWrite;h.setTest($),$&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),gn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?we(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(B){Z!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),Z=B)}function bn(B){B!==zu?(we(i.CULL_FACE),B!==U&&(B===Rc?i.cullFace(i.BACK):B===Gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),U=B}function Jt(B){B!==X&&(Q&&i.lineWidth(B),X=B)}function gn(B,ae,_e){B?(we(i.POLYGON_OFFSET_FILL),(te!==ae||ie!==_e)&&(te=ae,ie=_e,l.getReversed()&&(ae=-ae,_e=-_e),i.polygonOffset(ae,_e))):Ye(i.POLYGON_OFFSET_FILL)}function Xt(B){B?we(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function tn(B){B===void 0&&(B=i.TEXTURE0+ue-1),me!==B&&(i.activeTexture(B),me=B)}function V(B,ae,_e){_e===void 0&&(me===null?_e=i.TEXTURE0+ue-1:_e=me);let $=Fe[_e];$===void 0&&($={type:void 0,texture:void 0},Fe[_e]=$),($.type!==B||$.texture!==ae)&&(me!==_e&&(i.activeTexture(_e),me=_e),i.bindTexture(B,ae||Be[B]),$.type=B,$.texture=ae)}function $t(){let B=Fe[me];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Pt(){try{i.compressedTexImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function be(){try{i.texSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function yt(){try{i.texSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function tt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function F(){try{i.texStorage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function R(){try{i.texStorage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function ee(){try{i.texImage2D(...arguments)}catch(B){Qe("WebGLState:",B)}}function xe(){try{i.texImage3D(...arguments)}catch(B){Qe("WebGLState:",B)}}function fe(B){return x[B]!==void 0?x[B]:i.getParameter(B)}function Ee(B,ae){x[B]!==ae&&(i.pixelStorei(B,ae),x[B]=ae)}function Ce(B){de.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),de.copy(B))}function oe(B){De.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),De.copy(B))}function le(B,ae){let _e=f.get(ae);_e===void 0&&(_e=new WeakMap,f.set(ae,_e));let $=_e.get(B);$===void 0&&($=i.getUniformBlockIndex(ae,B.name),i.uniformBlockBinding(ae,$,$),_e.set(B,$))}function Ae(B,ae,_e){let Y=f.get(ae).get(B);d[Y]!==_e&&(i.bindBufferBase(i.UNIFORM_BUFFER,Y,_e),d[Y]=_e)}function ze(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},x={},me=null,Fe={},g={},d={},y=new WeakMap,w=[],P=null,S=!1,v=null,I=null,k=null,L=null,O=null,D=null,M=null,T=new nt(0,0,0),q=0,z=!1,Z=null,U=null,X=null,te=null,ie=null,de.set(0,0,i.canvas.width,i.canvas.height),De.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:we,disable:Ye,bindFramebuffer:Rt,getBoundFramebuffer:ge,drawBuffers:Ue,useProgram:Lt,setBlending:Bt,setMaterial:en,setFlipSided:Ft,setCullFace:bn,setLineWidth:Jt,setPolygonOffset:gn,setScissorTest:Xt,activeTexture:tn,bindTexture:V,unbindTexture:$t,compressedTexImage2D:Pt,compressedTexImage3D:At,texImage2D:ee,texImage3D:xe,pixelStorei:Ee,getParameter:fe,updateUBOMapping:le,uniformBlockBinding:Ae,texStorage2D:F,texStorage3D:R,texSubImage2D:be,texSubImage3D:yt,compressedTexSubImage2D:qe,compressedTexSubImage3D:tt,scissor:Ce,viewport:oe,reset:ze}}function JS(i,e,t,n,s,o,l){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new st,m=new WeakMap,x=new Set,g,y=new WeakMap,w=new Set,P=new FinalizationRegistry(F=>w.delete(F)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,R){return S?new OffscreenCanvas(F,R):ys("canvas")}function I(F,R,ee){let xe=1,fe=tt(F);if((fe.width>ee||fe.height>ee)&&(xe=ee/Math.max(fe.width,fe.height)),xe<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ee=Math.floor(xe*fe.width),Ce=Math.floor(xe*fe.height);g===void 0&&(g=v(Ee,Ce));let oe=R?v(Ee,Ce):g;return oe.width=Ee,oe.height=Ce,oe.getContext("2d").drawImage(F,0,0,Ee,Ce),et("WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+Ee+"x"+Ce+")."),oe}else return"data"in F&&et("WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),F;return F}function k(F){return F.type===In&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function L(F){i.generateMipmap(F)}function O(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(F,R,ee,xe,fe,Ee=!1){if(F!==null){if(i[F]!==void 0)return i[F];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ce;xe&&(Ce=e.get("EXT_texture_norm16"),Ce||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=R;if(R===i.RED&&(ee===i.FLOAT&&(oe=i.R32F),ee===i.HALF_FLOAT&&(oe=i.R16F),ee===i.UNSIGNED_BYTE&&(oe=i.R8),ee===i.UNSIGNED_SHORT&&Ce&&(oe=Ce.R16_EXT),ee===i.SHORT&&Ce&&(oe=Ce.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(oe=i.R8UI),ee===i.UNSIGNED_SHORT&&(oe=i.R16UI),ee===i.UNSIGNED_INT&&(oe=i.R32UI),ee===i.BYTE&&(oe=i.R8I),ee===i.SHORT&&(oe=i.R16I),ee===i.INT&&(oe=i.R32I)),R===i.RG&&(ee===i.FLOAT&&(oe=i.RG32F),ee===i.HALF_FLOAT&&(oe=i.RG16F),ee===i.UNSIGNED_BYTE&&(oe=i.RG8),ee===i.UNSIGNED_SHORT&&Ce&&(oe=Ce.RG16_EXT),ee===i.SHORT&&Ce&&(oe=Ce.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(oe=i.RG8UI),ee===i.UNSIGNED_SHORT&&(oe=i.RG16UI),ee===i.UNSIGNED_INT&&(oe=i.RG32UI),ee===i.BYTE&&(oe=i.RG8I),ee===i.SHORT&&(oe=i.RG16I),ee===i.INT&&(oe=i.RG32I)),R===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),ee===i.UNSIGNED_INT&&(oe=i.RGB32UI),ee===i.BYTE&&(oe=i.RGB8I),ee===i.SHORT&&(oe=i.RGB16I),ee===i.INT&&(oe=i.RGB32I)),R===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),ee===i.UNSIGNED_INT&&(oe=i.RGBA32UI),ee===i.BYTE&&(oe=i.RGBA8I),ee===i.SHORT&&(oe=i.RGBA16I),ee===i.INT&&(oe=i.RGBA32I)),R===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGB16_EXT),ee===i.SHORT&&Ce&&(oe=Ce.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),R===i.RGBA){let le=Ee?vs:gt.getTransfer(fe);ee===i.FLOAT&&(oe=i.RGBA32F),ee===i.HALF_FLOAT&&(oe=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(oe=le===Tt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGBA16_EXT),ee===i.SHORT&&Ce&&(oe=Ce.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function M(F,R){let ee;return F?R===null||R===Yn||R===hr?ee=i.DEPTH24_STENCIL8:R===In?ee=i.DEPTH32F_STENCIL8:R===Yr&&(ee=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Yn||R===hr?ee=i.DEPTH_COMPONENT24:R===In?ee=i.DEPTH_COMPONENT32F:R===Yr&&(ee=i.DEPTH_COMPONENT16),ee}function T(F,R){return k(F)===!0||F.isFramebufferTexture&&F.minFilter!==Gt&&F.minFilter!==vn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function q(F){let R=new WeakRef(F);n.get(F).__ref=R,w.add(R),P.register(F,R,R)}function z(F){let R=n.get(F).__ref;R!==void 0&&(w.delete(R),P.unregister(R))}function Z(F){X(F.target)}function U(F){te(F.target)}function X(F){F.removeEventListener("dispose",Z),z(F),ue(F),F.isVideoTexture&&m.delete(F),F.isHTMLTexture&&x.delete(F)}function te(F){F.removeEventListener("dispose",U),z(F),pe(F)}function ie(){for(let F of w){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?te(R):X(R))}w.clear(),x.clear()}function ue(F){let R=n.get(F);if(R.__webglInit===void 0)return;let ee=F.source,xe=y.get(ee);if(xe){let fe=xe[R.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&Q(F),Object.keys(xe).length===0&&y.delete(ee)}n.remove(F)}function Q(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let ee=F.source,xe=y.get(ee);delete xe[R.__cacheKey],l.memory.textures--}function pe(F){let R=n.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ee=F.depthTexture;if(ee&&ee.renderTarget===F&&X(ee),F.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(R.__webglFramebuffer[fe]))for(let Ee=0;Ee<R.__webglFramebuffer[fe].length;Ee++)i.deleteFramebuffer(R.__webglFramebuffer[fe][Ee]);else i.deleteFramebuffer(R.__webglFramebuffer[fe]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[fe])}else{if(Array.isArray(R.__webglFramebuffer))for(let fe=0;fe<R.__webglFramebuffer.length;fe++)i.deleteFramebuffer(R.__webglFramebuffer[fe]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let fe=0;fe<R.__webglColorRenderbuffer.length;fe++)R.__webglColorRenderbuffer[fe]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[fe]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let xe=F.textures;for(let fe=0,Ee=xe.length;fe<Ee;fe++){let Ce=n.get(xe[fe]);Ce.__webglTexture&&(i.deleteTexture(Ce.__webglTexture),l.memory.textures--),n.remove(xe[fe])}n.remove(F)}let se=0;function me(){se=0}function Fe(){return se}function Ge(F){se=F}function lt(){let F=se;return F>=s.maxTextures&&et("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,F}function de(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function De(F,R){let ee=n.get(F);if(F.isVideoTexture&&yt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){let xe=F.image;if(xe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Bt(ee,F,R);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+R)}function Oe(F,R){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){Bt(ee,F,R);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+R)}function Be(F,R){let ee=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){Bt(ee,F,R);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+R)}function we(F,R){let ee=n.get(F);if(F.version>0&&ee.__version!==F.version){en(ee,F,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+R)}let Ye={[rr]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[uo]:i.MIRRORED_REPEAT},Rt={[Gt]:i.NEAREST,[Fo]:i.NEAREST_MIPMAP_NEAREST,[zc]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[cd]:i.LINEAR_MIPMAP_NEAREST,[cr]:i.LINEAR_MIPMAP_LINEAR},ge={[fd]:i.NEVER,[Zc]:i.ALWAYS,[pd]:i.LESS,[qc]:i.LEQUAL,[md]:i.EQUAL,[Yc]:i.GEQUAL,[gd]:i.GREATER,[_d]:i.NOTEQUAL};function Ue(F,R){let ee=R.magFilter,xe=R.minFilter;if(R.type===In&&R.format!==si&&R.format!==di&&e.has("OES_texture_float_linear")===!1&&((ee!==Gt||xe!==Gt&&xe!==Fo)&&Un("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ee=Gt,xe=xe!==Gt&&xe!==vn&&R.mipmaps.length>0?Fo:Gt),i.texParameteri(F,i.TEXTURE_WRAP_S,Ye[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ye[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ye[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Rt[ee]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Rt[xe]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ge[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gt||R.minFilter!==zc&&R.minFilter!==cr||R.type===In&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let fe=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,fe.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Lt(F,R){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",Z),q(R));let xe=R.source,fe=y.get(xe);fe===void 0&&(fe={},y.set(xe,fe));let Ee=de(R);if(Ee!==F.__cacheKey){fe[Ee]===void 0&&(fe[Ee]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,ee=!0),fe[Ee].usedTimes++;let Ce=fe[F.__cacheKey];Ce!==void 0&&(fe[F.__cacheKey].usedTimes--,Ce.usedTimes===0&&Q(R)),F.__cacheKey=Ee,F.__webglTexture=fe[Ee].texture}return ee}function ct(F,R,ee){return Math.floor(Math.floor(F/ee)/R)}function Ct(F,R,ee,xe){let Ee=F.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ee,xe,R.data);else{Ee.sort((ze,B)=>ze.start-B.start);let Ce=0;for(let ze=1;ze<Ee.length;ze++){let B=Ee[Ce],ae=Ee[ze],_e=B.start+B.count,$=ct(ae.start,R.width,4),Y=ct(B.start,R.width,4);ae.start<=_e+1&&$===Y&&ct(ae.start+ae.count-1,R.width,4)===$?B.count=Math.max(B.count,ae.start+ae.count-B.start):(++Ce,Ee[Ce]=ae)}Ee.length=Ce+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),le=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let ze=0,B=Ee.length;ze<B;ze++){let ae=Ee[ze],_e=Math.floor(ae.start/4),$=Math.ceil(ae.count/4),Y=_e%R.width,Re=Math.floor(_e/R.width),Ze=$,ve=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Y,Re,Ze,ve,ee,xe,R.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Bt(F,R,ee){let xe=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(xe=i.TEXTURE_3D);let fe=Lt(F,R),Ee=R.source;t.bindTexture(xe,F.__webglTexture,i.TEXTURE0+ee);let Ce=n.get(Ee);if(Ee.version!==Ce.__version||fe===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ve=gt.getPrimaries(gt.workingColorSpace),Ke=R.colorSpace===Ri?null:gt.getPrimaries(R.colorSpace),We=R.colorSpace===Ri||ve===Ke?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let le=I(R.image,!1,s.maxTextureSize);le=qe(R,le);let Ae=o.convert(R.format,R.colorSpace),ze=o.convert(R.type),B=D(R.internalFormat,Ae,ze,R.normalized,R.colorSpace,R.isVideoTexture);Ue(xe,R);let ae,_e=R.mipmaps,$=R.isVideoTexture!==!0,Y=Ce.__version===void 0||fe===!0,Re=Ee.dataReady,Ze=T(R,le);if(R.isDepthTexture)B=M(R.format===di,R.type),Y&&($?t.texStorage2D(i.TEXTURE_2D,1,B,le.width,le.height):t.texImage2D(i.TEXTURE_2D,0,B,le.width,le.height,0,Ae,ze,null));else if(R.isDataTexture)if(_e.length>0){$&&Y&&t.texStorage2D(i.TEXTURE_2D,Ze,B,_e[0].width,_e[0].height);for(let ve=0,Ke=_e.length;ve<Ke;ve++)ae=_e[ve],$?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,Ae,ze,ae.data):t.texImage2D(i.TEXTURE_2D,ve,B,ae.width,ae.height,0,Ae,ze,ae.data);R.generateMipmaps=!1}else $?(Y&&t.texStorage2D(i.TEXTURE_2D,Ze,B,le.width,le.height),Re&&Ct(R,le,Ae,ze)):t.texImage2D(i.TEXTURE_2D,0,B,le.width,le.height,0,Ae,ze,le.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){$&&Y&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,B,_e[0].width,_e[0].height,le.depth);for(let ve=0,Ke=_e.length;ve<Ke;ve++)if(ae=_e[ve],R.format!==Jn)if(Ae!==null)if($){if(Re)if(R.layerUpdates.size>0){let We=nh(ae.width,ae.height,R.format,R.type);for(let Te of R.layerUpdates){let rt=ae.data.subarray(Te*We/ae.data.BYTES_PER_ELEMENT,(Te+1)*We/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Te,ae.width,ae.height,1,Ae,rt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Ae,ae.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,B,ae.width,ae.height,le.depth,0,ae.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,ae.width,ae.height,le.depth,Ae,ze,ae.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,B,ae.width,ae.height,le.depth,0,Ae,ze,ae.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{$&&Y&&t.texStorage2D(i.TEXTURE_2D,Ze,B,_e[0].width,_e[0].height);for(let ve=0,Ke=_e.length;ve<Ke;ve++)ae=_e[ve],R.format!==Jn?Ae!==null?$?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,Ae,ae.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,B,ae.width,ae.height,0,ae.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,ae.width,ae.height,Ae,ze,ae.data):t.texImage2D(i.TEXTURE_2D,ve,B,ae.width,ae.height,0,Ae,ze,ae.data)}else if(R.isDataArrayTexture)if($){if(Y&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ze,B,le.width,le.height,le.depth),Re)if(R.layerUpdates.size>0){let ve=nh(le.width,le.height,R.format,R.type);for(let Ke of R.layerUpdates){let We=le.data.subarray(Ke*ve/le.data.BYTES_PER_ELEMENT,(Ke+1)*ve/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ke,le.width,le.height,1,Ae,ze,We)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Ae,ze,le.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,le.width,le.height,le.depth,0,Ae,ze,le.data);else if(R.isData3DTexture)$?(Y&&t.texStorage3D(i.TEXTURE_3D,Ze,B,le.width,le.height,le.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Ae,ze,le.data)):t.texImage3D(i.TEXTURE_3D,0,B,le.width,le.height,le.depth,0,Ae,ze,le.data);else if(R.isFramebufferTexture){if(Y)if($)t.texStorage2D(i.TEXTURE_2D,Ze,B,le.width,le.height);else{let ve=le.width,Ke=le.height;for(let We=0;We<Ze;We++)t.texImage2D(i.TEXTURE_2D,We,B,ve,Ke,0,Ae,ze,null),ve>>=1,Ke>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ve=i.canvas;if(ve.getAttribute("content")!=="drawable"&&ve.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==ve){ve.appendChild(le),x.add(R),ve.onpaint=rt=>{let Ht=rt.changedElements;for(let wn of x)Ht.includes(wn.image)&&(wn.needsUpdate=!0)},ve.requestPaint();return}let Ke;try{Ke=ve.getElementImageDefaultSize(le)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;ve.requestPaint();return}let We=Math.ceil(Ke.width),Te=Math.ceil(Ke.height);if(We===0||Te===0)return;(Y||F.__width!==We||F.__height!==Te)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,We,Te,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=We,F.__height=Te),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,le,{width:We,height:Te}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if($&&Y){let ve=tt(_e[0]);t.texStorage2D(i.TEXTURE_2D,Ze,B,ve.width,ve.height)}for(let ve=0,Ke=_e.length;ve<Ke;ve++)ae=_e[ve],$?Re&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,Ae,ze,ae):t.texImage2D(i.TEXTURE_2D,ve,B,Ae,ze,ae);R.generateMipmaps=!1}else if($){if(Y){let ve=tt(le);t.texStorage2D(i.TEXTURE_2D,Ze,B,ve.width,ve.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,ze,le)}else t.texImage2D(i.TEXTURE_2D,0,B,Ae,ze,le);k(R)&&R.mipmapsAutoUpdate===!0&&L(xe),Ce.__version=Ee.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function en(F,R,ee){if(R.image.length!==6)return;let xe=Lt(F,R),fe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ee);let Ee=n.get(fe);if(fe.version!==Ee.__version||xe===!0){t.activeTexture(i.TEXTURE0+ee);let Ce=gt.getPrimaries(gt.workingColorSpace),oe=R.colorSpace===Ri?null:gt.getPrimaries(R.colorSpace),le=R.colorSpace===Ri||Ce===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ae=R.isCompressedTexture||R.image[0].isCompressedTexture,ze=R.image[0]&&R.image[0].isDataTexture,B=[];for(let Te=0;Te<6;Te++)!Ae&&!ze?B[Te]=I(R.image[Te],!0,s.maxCubemapSize):B[Te]=ze?R.image[Te].image:R.image[Te],B[Te]=qe(R,B[Te]);let ae=B[0],_e=o.convert(R.format,R.colorSpace),$=o.convert(R.type),Y=D(R.internalFormat,_e,$,R.normalized,R.colorSpace),Re=R.isVideoTexture!==!0,Ze=Ee.__version===void 0||xe===!0,ve=fe.dataReady,Ke=T(R,ae);Ue(i.TEXTURE_CUBE_MAP,R);let We;if(R.isDepthTexture){if(Y=M(R.format===di,R.type),Ze)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Y,ae.width,ae.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Y,ae.width,ae.height,0,_e,$,null)}else if(Ae){Re&&Ze&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Y,ae.width,ae.height);for(let Te=0;Te<6;Te++){We=B[Te].mipmaps;for(let rt=0;rt<We.length;rt++){let Ht=We[rt];R.format!==Jn?_e!==null?Re?ve&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,0,0,Ht.width,Ht.height,_e,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,Y,Ht.width,Ht.height,0,Ht.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,0,0,Ht.width,Ht.height,_e,$,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt,Y,Ht.width,Ht.height,0,_e,$,Ht.data)}}}else{if(We=R.mipmaps,Re&&Ze){We.length>0&&Ke++;let Te=tt(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ke,Y,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(ze){Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,B[Te].width,B[Te].height,_e,$,B[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Y,B[Te].width,B[Te].height,0,_e,$,B[Te].data);for(let rt=0;rt<We.length;rt++){let wn=We[rt].image[Te].image;Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,0,0,wn.width,wn.height,_e,$,wn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,Y,wn.width,wn.height,0,_e,$,wn.data)}}else{Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,_e,$,B[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Y,_e,$,B[Te]);for(let rt=0;rt<We.length;rt++){let Ht=We[rt];Re?ve&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,0,0,_e,$,Ht.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,rt+1,Y,_e,$,Ht.image[Te])}}}k(R)&&R.mipmapsAutoUpdate===!0&&L(i.TEXTURE_CUBE_MAP),Ee.__version=fe.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function Ft(F,R,ee,xe,fe,Ee){let Ce=o.convert(ee.format,ee.colorSpace),oe=o.convert(ee.type),le=D(ee.internalFormat,Ce,oe,ee.normalized,ee.colorSpace),Ae=n.get(R),ze=n.get(ee);if(ze.__renderTarget=R,!Ae.__hasExternalTextures){let B=Math.max(1,R.width>>Ee),ae=Math.max(1,R.height>>Ee);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,Ee,le,B,ae,R.depth,0,Ce,oe,null):t.texImage2D(fe,Ee,le,B,ae,0,Ce,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),be(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,fe,ze.__webglTexture,0,At(R)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,fe,ze.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(F,R,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let xe=R.depthTexture,fe=xe&&xe.isDepthTexture?xe.type:null,Ee=M(R.stencilBuffer,fe),Ce=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(R)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(R),Ee,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(R),Ee,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,F)}else{let xe=R.textures;for(let fe=0;fe<xe.length;fe++){let Ee=xe[fe],Ce=o.convert(Ee.format,Ee.colorSpace),oe=o.convert(Ee.type),le=D(Ee.internalFormat,Ce,oe,Ee.normalized,Ee.colorSpace);be(R)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At(R),le,R.width,R.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,At(R),le,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,le,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(F,R,ee){let xe=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let fe=n.get(R.depthTexture);fe.__renderTarget=R;let Ee=xe?R.depthTexture.image[0]:R.depthTexture.image;(!fe.__webglTexture||Ee.width!==R.width||Ee.height!==R.height)&&(Ee.width=R.width,Ee.height=R.height,R.depthTexture.needsUpdate=!0),xe?we(R.depthTexture,0):De(R.depthTexture,0);let Ce=fe.__webglTexture,oe=At(R),le=xe?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,Ae=R.depthTexture.format===di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===si)be(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,le,Ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,le,Ce,0);else if(R.depthTexture.format===di)be(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,le,Ce,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,le,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gn(F){let R=n.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let xe=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),xe){let fe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,xe.removeEventListener("dispose",fe)};xe.addEventListener("dispose",fe),R.__depthDisposeCallback=fe}R.__boundDepthTexture=xe}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(ee)for(let xe=0;xe<6;xe++)Jt(R.__webglFramebuffer[xe],F,xe);else F.texture.mipmaps.length>0?Jt(R.__webglFramebuffer[0],F,0):Jt(R.__webglFramebuffer,F,0);else if(ee){R.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[xe]),R.__webglDepthbuffer[xe]===void 0)R.__webglDepthbuffer[xe]=i.createRenderbuffer(),bn(R.__webglDepthbuffer[xe],F,!1);else{let fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=R.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),bn(R.__webglDepthbuffer,F,!1);else{let fe=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,Ee)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(F,R,ee){let xe=n.get(F);R!==void 0&&Ft(xe.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&gn(F)}function tn(F){let R=F.texture,ee=n.get(F),xe=n.get(R);F.addEventListener("dispose",U),q(F);let fe=F.textures,Ee=F.isWebGLCubeRenderTarget===!0,Ce=fe.length>1;if(Ce||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=R.version,l.memory.textures++),Ee){ee.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0){ee.__webglFramebuffer[oe]=[];for(let le=0;le<R.mipmaps.length;le++)ee.__webglFramebuffer[oe][le]=i.createFramebuffer()}else ee.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ee.__webglFramebuffer=[];for(let oe=0;oe<R.mipmaps.length;oe++)ee.__webglFramebuffer[oe]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let oe=0,le=fe.length;oe<le;oe++){let Ae=n.get(fe[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),l.memory.textures++)}if(F.samples>0&&be(F)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let oe=0;oe<fe.length;oe++){let le=fe[oe];ee.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[oe]);let Ae=o.convert(le.format,le.colorSpace),ze=o.convert(le.type),B=D(le.internalFormat,Ae,ze,le.normalized,le.colorSpace,F.isXRRenderTarget===!0),ae=At(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,B,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ee.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),bn(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,R);for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Ft(ee.__webglFramebuffer[oe][le],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Ft(ee.__webglFramebuffer[oe],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);k(R)?L(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let oe=0,le=fe.length;oe<le;oe++){let Ae=fe[oe],ze=n.get(Ae),B=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(B=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,ze.__webglTexture),Ue(B,Ae),Ft(ee.__webglFramebuffer,F,Ae,i.COLOR_ATTACHMENT0+oe,B,0),k(Ae)&&L(B)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(oe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,xe.__webglTexture),Ue(oe,R),R.mipmaps.length>0)for(let le=0;le<R.mipmaps.length;le++)Ft(ee.__webglFramebuffer[le],F,R,i.COLOR_ATTACHMENT0,oe,le);else Ft(ee.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,oe,0);k(R)?L(oe):R.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&gn(F)}function V(F){let R=F.textures;for(let ee=0,xe=R.length;ee<xe;ee++){let fe=R[ee];if(k(fe)&&fe.mipmapsAutoUpdate===!0){let Ee=O(F),Ce=n.get(fe).__webglTexture;t.bindTexture(Ee,Ce),L(Ee),t.unbindTexture()}}}let $t=[];function Pt(F){if(F.samples>0){if(be(F)===!1){let R=F.textures,ee=F.width,xe=F.height,fe=i.COLOR_BUFFER_BIT,Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(F),oe=R.length>1;if(oe)for(let Ae=0;Ae<R.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ae=0;Ae<R.length;Ae++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let ze=n.get(R[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ze,0)}i.blitFramebuffer(0,0,ee,xe,0,0,ee,xe,fe,i.NEAREST),d===!0&&($t.length=0,$t.push(i.COLOR_ATTACHMENT0+Ae),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&$t.push(Ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<R.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ae]);let ze=n.get(R[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,ze,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&d){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function At(F){return Math.min(s.maxSamples,F.samples)}function be(F){let R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function yt(F){let R=l.render.frame;m.get(F)!==R&&(m.set(F,R),F.update())}function qe(F,R){let ee=F.colorSpace,xe=F.format,fe=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==_s&&ee!==Ri&&(gt.getTransfer(ee)===Tt?(xe!==Jn||fe!==Mn)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",ee)),R}function tt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(f.width=F.naturalWidth||F.width,f.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(f.width=F.displayWidth,f.height=F.displayHeight):(f.width=F.width,f.height=F.height),f}this.allocateTextureUnit=lt,this.resetTextureUnits=me,this.getTextureUnits=Fe,this.setTextureUnits=Ge,this.setTexture2D=De,this.setTexture2DArray=Oe,this.setTexture3D=Be,this.setTextureCube=we,this.rebindTextures=Xt,this.setupRenderTarget=tn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=gn,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=be,this.dispose=ie}function KS(i,e){function t(n,s=Ri){let o,l=gt.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Gc)return i.BYTE;if(n===Hc)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===No)return i.INT;if(n===Yn)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===Zn)return i.HALF_FLOAT;if(n===Xc)return i.ALPHA;if(n===$c)return i.RGB;if(n===Jn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===di)return i.DEPTH_STENCIL;if(n===Bo)return i.RED;if(n===ko)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===zo)return i.RG_INTEGER;if(n===Go)return i.RGBA_INTEGER;if(n===$s||n===qs||n===Ys||n===Zs)if(l===Tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===$s)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===$s)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Vo||n===Wo||n===Xo)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Ho)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$o||n===qo||n===Yo||n===Zo||n===Jo||n===Js||n===Ko)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===$o||n===qo)return l===Tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Yo)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zo)return o.COMPRESSED_R11_EAC;if(n===Jo)return o.COMPRESSED_SIGNED_R11_EAC;if(n===Js)return o.COMPRESSED_RG11_EAC;if(n===Ko)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jo||n===Qo||n===el||n===tl||n===nl||n===il||n===rl||n===sl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===jo)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qo)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===el)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===tl)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nl)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===il)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rl)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sl)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===al)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ol)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ll)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cl)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hl)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ul)return l===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===dl||n===fl||n===pl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===dl)return l===Tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ml||n===gl||n===Ks||n===_l)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===ml)return o.COMPRESSED_RED_RGTC1_EXT;if(n===gl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ks)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_l)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QS=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ls(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ci({vertexShader:jS,fragmentShader:QS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ut(new Ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends ai{constructor(e,t){super();let n=this,s=null,o=1,l=null,h="local-floor",d=1,f=null,m=null,x=null,g=null,y=null,w=null,P=typeof XRWebGLBinding<"u",S=new dh,v={},I=t.getContextAttributes(),k=null,L=null,O=[],D=[],M=new st,T=null,q=null,z=new dn;z.viewport=new Ot;let Z=new dn;Z.viewport=new Ot;let U=[z,Z],X=new Do,te=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let De=O[de];return De===void 0&&(De=new Br,O[de]=De),De.getTargetRaySpace()},this.getControllerGrip=function(de){let De=O[de];return De===void 0&&(De=new Br,O[de]=De),De.getGripSpace()},this.getHand=function(de){let De=O[de];return De===void 0&&(De=new Br,O[de]=De),De.getHandSpace()};function ue(de){let De=D.indexOf(de.inputSource);if(De===-1)return;let Oe=O[De];Oe!==void 0&&(Oe.update(de.inputSource,de.frame,f||l),Oe.dispatchEvent({type:de.type,data:de.inputSource}))}function Q(){s.removeEventListener("select",ue),s.removeEventListener("selectstart",ue),s.removeEventListener("selectend",ue),s.removeEventListener("squeeze",ue),s.removeEventListener("squeezestart",ue),s.removeEventListener("squeezeend",ue),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",pe);for(let de=0;de<O.length;de++){let De=D[de];De!==null&&(D[de]=null,O[de].disconnect(De))}te=null,ie=null,S.reset();for(let de in v)delete v[de];if(e.setRenderTarget(k),y=null,g=null,x=null,s=null,L=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),q!==null){let de=q.camera;de.fov=q.fov,de.zoom=q.zoom,de.updateProjectionMatrix(),q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){o=de,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){h=de,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(de){f=de},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return x===null&&P&&(x=new XRWebGLBinding(s,t)),x},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(de){if(s=de,s!==null){if(k=e.getRenderTarget(),s.addEventListener("select",ue),s.addEventListener("selectstart",ue),s.addEventListener("selectend",ue),s.addEventListener("squeeze",ue),s.addEventListener("squeezestart",ue),s.addEventListener("squeezeend",ue),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",pe),I.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,Be=null,we=null;I.depth&&(we=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=I.stencil?di:si,Be=I.stencil?hr:Yn);let Ye={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:o};x=this.getBinding(),g=x.createProjectionLayer(Ye),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),L=new Cn(g.textureWidth,g.textureHeight,{format:Jn,type:Mn,depthTexture:new Ei(g.textureWidth,g.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let Oe={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};y=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),L=new Cn(y.framebufferWidth,y.framebufferHeight,{format:Jn,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(d),f=null,l=await s.requestReferenceSpace(h),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function pe(de){for(let De=0;De<de.removed.length;De++){let Oe=de.removed[De],Be=D.indexOf(Oe);Be>=0&&(D[Be]=null,O[Be].disconnect(Oe))}for(let De=0;De<de.added.length;De++){let Oe=de.added[De],Be=D.indexOf(Oe);if(Be===-1){for(let Ye=0;Ye<O.length;Ye++)if(Ye>=D.length){D.push(Oe),Be=Ye;break}else if(D[Ye]===null){D[Ye]=Oe,Be=Ye;break}if(Be===-1)break}let we=O[Be];we&&we.connect(Oe)}}function se(de,De){De===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(De.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(s===null)return;let De=de.near,Oe=de.far;S.texture!==null&&(S.depthNear>0&&(De=S.depthNear),S.depthFar>0&&(Oe=S.depthFar)),X.near=Z.near=z.near=De,X.far=Z.far=z.far=Oe,(te!==X.near||ie!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),te=X.near,ie=X.far),X.layers.mask=de.layers.mask|6,z.layers.mask=X.layers.mask&-5,Z.layers.mask=X.layers.mask&-3;let Be=de.parent,we=X.cameras;se(X,Be);for(let Ye=0;Ye<we.length;Ye++)se(we[Ye],Be);X.projectionMatrix.copy(z.projectionMatrix),X.projectionMatrixInverse.copy(z.projectionMatrixInverse),q===null&&de.isPerspectiveCamera&&(q={camera:de,fov:de.fov,zoom:de.zoom}),me(de,X,Be)};function me(de,De,Oe){Oe===null?de.matrix.copy(De.matrixWorld):(de.matrix.copy(Oe.matrixWorld),de.matrix.invert(),de.matrix.multiply(De.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(De.projectionMatrix),de.projectionMatrixInverse.copy(De.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=po*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(g===null&&y===null))return d},this.setFoveation=function(de){d=de,g!==null&&(g.fixedFoveation=de),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=de)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(X)},this.getCameraTexture=function(de){return v[de]};let Fe=null;function Ge(de,De){if(m=De.getViewerPose(f||l),w=De,m!==null){let Oe=m.views;y!==null&&(e.setRenderTargetFramebuffer(L,y.framebuffer),e.setRenderTarget(L));let Be=!1;Oe.length!==X.cameras.length&&(X.cameras.length=0,Be=!0);for(let ge=0;ge<Oe.length;ge++){let Ue=Oe[ge],Lt=null;if(y!==null)Lt=y.getViewport(Ue);else{let Ct=x.getViewSubImage(g,Ue);Lt=Ct.viewport,ge===0&&(e.setRenderTargetTextures(L,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(L))}let ct=U[ge];ct===void 0&&(ct=new dn,ct.layers.enable(ge),ct.viewport=new Ot,U[ge]=ct),ct.matrix.fromArray(Ue.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(Ue.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),ge===0&&(X.matrix.copy(ct.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),Be===!0&&X.cameras.push(ct)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){x=n.getBinding();let ge=x.getDepthInformation(Oe[0]);ge&&ge.isValid&&ge.texture&&S.init(ge,s.renderState)}if(we&&we.includes("camera-access")&&P){e.state.unbindTexture(),x=n.getBinding();for(let ge=0;ge<Oe.length;ge++){let Ue=Oe[ge].camera;if(Ue){let Lt=v[Ue];Lt||(Lt=new Ls,v[Ue]=Lt);let ct=x.getCameraImage(Ue);Lt.sourceTexture=ct}}}}for(let Oe=0;Oe<O.length;Oe++){let Be=D[Oe],we=O[Oe];Be!==null&&we!==void 0&&we.update(Be,De,f||l)}Fe&&Fe(de,De),De.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:De}),w=null}let lt=new Yd;lt.setAnimationLoop(Ge),this.setAnimationLoop=function(de){Fe=de},this.dispose=function(){}}},eM=new Dt,sf=new it;sf.set(-1,0,0,0,1,0,0,0,1);function tM(i,e){function t(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function n(S,v){v.color.getRGB(S.fogColor.value,Qc(i)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function s(S,v,I,k,L){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(S,v):v.isMeshLambertMaterial?(o(S,v),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(S,v),x(S,v)):v.isMeshPhongMaterial?(o(S,v),m(S,v),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(S,v),g(S,v),v.isMeshPhysicalMaterial&&y(S,v,L)):v.isMeshMatcapMaterial?(o(S,v),w(S,v)):v.isMeshDepthMaterial?o(S,v):v.isMeshDistanceMaterial?(o(S,v),P(S,v)):v.isMeshNormalMaterial?o(S,v):v.isLineBasicMaterial?(l(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?d(S,v,I,k):v.isSpriteMaterial?f(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,t(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===on&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,t(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===on&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,t(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,t(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);let I=e.get(v),k=I.envMap,L=I.envMapRotation;k&&(S.envMap.value=k,S.envMapRotation.value.setFromMatrix4(eM.makeRotationFromEuler(L)).transpose(),k.isCubeTexture&&k.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(sf),S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,S.aoMapTransform))}function l(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function d(S,v,I,k){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*I,S.scale.value=k*.5,v.map&&(S.map.value=v.map,t(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function f(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function x(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function g(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function y(S,v,I){S.ior.value=v.ior,v.diffuseRoughness>0&&(S.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===on&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.retroreflectivity>0&&(S.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,v){v.matcap&&(S.matcap.value=v.matcap)}function P(S,v){let I=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nM(i,e,t,n){let s={},o={};function l(I,k){let L=k.program;n.uniformBlockBinding(I,L,s[I.id])}function h(I,k){let L=s[I.id];L===void 0&&(w(I),L=d(I),s[I.id]=L,I.addEventListener("dispose",S));let O=k.program;n.updateUBOMapping(I,O);let D=e.render.frame;o[I.id]!==D&&(f(I),o[I.id]=D)}function d(I){let k=i.createBuffer(),L=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,k),i.bufferData(i.UNIFORM_BUFFER,L,O),i.bindBuffer(i.UNIFORM_BUFFER,null),k}function f(I){let k=s[I.id],L=I.uniforms,O=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,k);for(let D=0,M=L.length;D<M;D++){let T=L[D];if(Array.isArray(T))for(let q=0,z=T.length;q<z;q++)m(T[q],D,q,O);else m(T,D,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(I,k,L,O){if(g(I,k,L,O)===!0){let D=I.__offset,M=I.value;if(Array.isArray(M)){let T=0;for(let q=0;q<M.length;q++){let z=M[q],Z=P(z,!0);x(z,I.__data,T),T+=Z.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}function x(I,k,L){typeof I=="number"||typeof I=="boolean"?k[L]=I:I.isMatrix3?(k[L]=I.elements[0],k[L+1]=I.elements[1],k[L+2]=I.elements[2],k[L+3]=0,k[L+4]=I.elements[3],k[L+5]=I.elements[4],k[L+6]=I.elements[5],k[L+7]=0,k[L+8]=I.elements[6],k[L+9]=I.elements[7],k[L+10]=I.elements[8],k[L+11]=0):ArrayBuffer.isView(I)?k.set(I.subarray(0,k.length-L),L):I.toArray(k,L)}function g(I,k,L,O){let D=I.value,M=k+"_"+L;if(Array.isArray(D)){O[M]===void 0&&(O[M]=[]);let T=O[M],q=!1;for(let z=0;z<D.length;z++)y(D[z],T,z)===!0&&(q=!0);return q}return y(D,O,M)}function y(I,k,L){if(k[L]===void 0)return typeof I=="number"||typeof I=="boolean"?k[L]=I:ArrayBuffer.isView(I)?k[L]=I.slice():k[L]=I.clone(),!0;{let O=k[L];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return k[L]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(O.equals(I)===!1)return O.copy(I),!0}}return!1}function w(I){let k=I.uniforms,L=0,O=16;for(let M=0,T=k.length;M<T;M++){let q=Array.isArray(k[M])?k[M]:[k[M]];for(let z=0,Z=q.length;z<Z;z++){let U=q[z],X=Array.isArray(U.value)?U.value:[U.value],te=Array.isArray(k[M])||Array.isArray(U.value),ie=L;for(let Q=0,pe=X.length;Q<pe;Q++){let se=X[Q],me=P(se,te),Fe=L%O,Ge=Fe%me.boundary,lt=Fe+Ge;L+=Ge,lt!==0&&O-lt<me.storage&&(L+=O-lt),Q===0&&(ie=L),L+=me.storage}let ue=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new ue((L-ie)/Float32Array.BYTES_PER_ELEMENT),U.__offset=ie}}let D=L%O;return D>0&&(L+=O-D),I.__size=L,I.__cache={},this}function P(I,k){let L={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(L.boundary=4,L.storage=4):I.isVector2?(L.boundary=8,L.storage=8):I.isVector3||I.isColor?(L.boundary=16,L.storage=12):I.isVector4?(L.boundary=16,L.storage=16):I.isMatrix3?(L.boundary=16,L.storage=48):I.isMatrix4?(L.boundary=16,L.storage=64):I.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(L.boundary=16,L.storage=I.byteLength):et("WebGLRenderer: Unsupported uniform value type.",I),k===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function S(I){let k=I.target;k.removeEventListener("dispose",S),i.deleteBuffer(s[k.id]),delete s[k.id],delete o[k.id]}function v(){for(let I in s)i.deleteBuffer(s[I]);s={},o={}}return{bind:l,update:h,dispose:v}}var iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function rM(){return fi===null&&(fi=new Ts(iM,16,16,Wi,Zn),fi.name="DFG_LUT",fi.minFilter=vn,fi.magFilter=vn,fi.wrapS=ri,fi.wrapT=ri,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var bl=class{constructor(e={}){let{canvas:t=yd(),context:n=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:y=Mn}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=l;let P=y,S=new Set([Go,zo,ko]),v=new Set([Mn,Yn,Yr,hr,Uo,Oo]),I=new Uint32Array(4),k=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,D=null,M=[],T=[],q=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,Z=!1,U=null,X=null,te=null,ie=null;this._outputColorSpace=un;let ue=0,Q=0,pe=null,se=-1,me=null,Fe=new Ot,Ge=new Ot,lt=null,de=new nt(0),De=0,Oe=t.width,Be=t.height,we=1,Ye=null,Rt=null,ge=new Ot(0,0,Oe,Be),Ue=new Ot(0,0,Oe,Be),Lt=!1,ct=new Ui,Ct=new vo,Bt=!1,en=!1,Ft=new Dt,bn=new J,Jt=new Ot,gn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function tn(){return pe===null?we:1}let V=n;function $t(C,G){return t.getContext(C,G)}let Pt,At,be,yt,qe,tt,F,R,ee,xe,fe,Ee,Ce,oe,le,Ae,ze,B,ae,_e,$,Y,Re;try{let C={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ke,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Te,!1),V===null){let G="webgl2";if(V=$t(G,C),V===null)throw $t(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(C){throw t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Qe("WebGLRenderer: "+C.message),C}function Ze(){Pt=new mx(V),Pt.init(),$=new KS(V,Pt),At=new rx(V,Pt,e,$),be=new ZS(V,Pt),At.reversedDepthBuffer&&g&&be.buffers.depth.setReversed(!0),X=V.createFramebuffer(),te=V.createFramebuffer(),ie=V.createFramebuffer(),yt=new vx(V),qe=new NS,tt=new JS(V,Pt,be,qe,At,$,yt),F=new px(z),R=new _0(V),Y=new nx(V,R),ee=new gx(V,R,yt,Y),xe=new xx(V,ee,R,Y,yt),B=new yx(V,At,tt),le=new sx(qe),fe=new FS(z,F,Pt,At,Y,le),Ee=new tM(z,qe),Ce=new OS,oe=new VS(Pt),ze=new tx(z,F,be,xe,w,d),Ae=new YS(z,xe,At),Re=new nM(V,yt,At,be),ae=new ix(V,Pt,yt),_e=new _x(V,Pt,yt),yt.programs=fe.programs,z.capabilities=At,z.extensions=Pt,z.properties=qe,z.renderLists=Ce,z.shadowMap=Ae,z.state=be,z.info=yt}P!==Mn&&(q=new Mx(P,t.width,t.height,h,s,o));let ve=new fh(z,V);this.xr=ve,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let C=Pt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Pt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(C){C===void 0||C===we||(we=C,this.setSize(Oe,Be,!1))},this.getSize=function(C){return C.set(Oe,Be)},this.setSize=function(C,G,ne=!0){if(ve.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=C,Be=G,t.width=Math.floor(C*we),t.height=Math.floor(G*we),ne===!0&&(t.style.width=C+"px",t.style.height=G+"px"),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(Oe*we,Be*we).floor()},this.setDrawingBufferSize=function(C,G,ne){Oe=C,Be=G,we=ne,t.width=Math.floor(C*ne),t.height=Math.floor(G*ne),q!==null&&q.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(P===Mn){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}q.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Fe)},this.getViewport=function(C){return C.copy(ge)},this.setViewport=function(C,G,ne,j){C.isVector4?ge.set(C.x,C.y,C.z,C.w):ge.set(C,G,ne,j),be.viewport(Fe.copy(ge).multiplyScalar(tn()).round())},this.getScissor=function(C){return C.copy(Ue)},this.setScissor=function(C,G,ne,j){C.isVector4?Ue.set(C.x,C.y,C.z,C.w):Ue.set(C,G,ne,j),be.scissor(Ge.copy(Ue).multiplyScalar(tn()).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(C){be.setScissorTest(Lt=C)},this.setOpaqueSort=function(C){Ye=C},this.setTransparentSort=function(C){Rt=C},this.getClearColor=function(C){return C.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor(...arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,ne=!0){let j=0;if(C){let H=!1;if(pe!==null){let Pe=pe.texture.format;H=S.has(Pe)}if(H){let Pe=pe.texture.type,He=v.has(Pe),Ie=ze.getClearColor(),Le=ze.getClearAlpha(),Xe=Ie.r,je=Ie.g,ft=Ie.b;He?(I[0]=Xe,I[1]=je,I[2]=ft,I[3]=Le,V.clearBufferuiv(V.COLOR,0,I)):(k[0]=Xe,k[1]=je,k[2]=ft,k[3]=Le,V.clearBufferiv(V.COLOR,0,k))}else j|=V.COLOR_BUFFER_BIT}G&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",Ke,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),q!==null&&q.dispose(),ze.dispose(),Ce.dispose(),oe.dispose(),tt.dispose(),qe.dispose(),F.dispose(),xe.dispose(),ee.dispose(),Y.dispose(),Re.dispose(),fe.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Xi),ve.removeEventListener("sessionend",pr),mi.stop()};function Ke(C){C.preventDefault(),Kc("WebGLRenderer: Context Lost."),Z=!0}function We(){Kc("WebGLRenderer: Context Restored."),Z=!1;let C=yt.autoReset,G=Ae.enabled,ne=Ae.autoUpdate,j=Ae.needsUpdate,H=Ae.type;Ze(),yt.autoReset=C,Ae.enabled=G,Ae.autoUpdate=ne,Ae.needsUpdate=j,Ae.type=H}function Te(C){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function rt(C){let G=C.target;G.removeEventListener("dispose",rt),Ht(G)}function Ht(C){wn(C),qe.remove(C)}function wn(C){let G=qe.get(C).programs;G!==void 0&&(G.forEach(function(ne){fe.releaseProgram(ne)}),(C.isShaderMaterial||C.isNodeMaterial)&&fe.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,ne,j,H,Pe){G===null&&(G=gn);let He=H.isMesh&&H.matrixWorld.determinantAffine()<0,Ie=Ci(C,G,ne,j,H);be.setMaterial(j,He);let Le=ne.index,Xe=1;if(j.wireframe===!0){if(Le=ee.getWireframeAttribute(ne),Le===void 0)return;Xe=2}let je=ne.drawRange,ft=ne.attributes.position,Ve=je.start*Xe,ht=(je.start+je.count)*Xe;Pe!==null&&(Ve=Math.max(Ve,Pe.start*Xe),ht=Math.min(ht,(Pe.start+Pe.count)*Xe)),Le!==null?(Ve=Math.max(Ve,0),ht=Math.min(ht,Le.count)):ft!=null&&(Ve=Math.max(Ve,0),ht=Math.min(ht,ft.count));let kt=ht-Ve;if(kt<0||kt===1/0)return;Y.setup(H,j,Ie,ne,Le);let b,Je=ae;if(Le!==null&&(b=R.get(Le),Je=_e,Je.setIndex(b)),H.isMesh)j.wireframe===!0?(be.setLineWidth(j.wireframeLinewidth*tn()),Je.setMode(V.LINES)):Je.setMode(V.TRIANGLES);else if(H.isLine){let nn=j.linewidth;nn===void 0&&(nn=1),be.setLineWidth(nn*tn()),H.isLineSegments?Je.setMode(V.LINES):H.isLineLoop?Je.setMode(V.LINE_LOOP):Je.setMode(V.LINE_STRIP)}else H.isPoints?Je.setMode(V.POINTS):H.isSprite&&Je.setMode(V.TRIANGLES);if(H.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Je.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let nn=H._multiDrawStarts,ke=H._multiDrawCounts,Vt=H._multiDrawCount,xt=Le?R.get(Le).bytesPerElement:1,gi=qe.get(j).currentProgram.getUniforms();for(let rn=0;rn<Vt;rn++)gi.setValue(V,"_gl_DrawID",rn),Je.render(nn[rn]/xt,ke[rn])}else if(H.isInstancedMesh)Je.renderInstances(Ve,kt,H.count);else if(ne.isInstancedBufferGeometry){let nn=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,ke=Math.min(ne.instanceCount,nn);Je.renderInstances(Ve,kt,ke)}else Je.render(Ve,kt)};function Dn(C,G,ne,j){U!==null&&C.isNodeMaterial&&U.setObject(j,C),Bt===!0&&le.setState(C,ne,!1),C.transparent===!0&&C.side===Sn&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,$i(C,G,j),C.side=Hi,C.needsUpdate=!0,$i(C,G,j),C.side=Sn):$i(C,G,j)}this.compile=function(C,G,ne=null){ne===null&&(ne=C),U!==null&&U.renderStart(C,G,ne),D=oe.get(ne),D.init(G),T.push(D),ne.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(D.pushLight(H),H.castShadow&&D.pushShadow(H))}),C!==ne&&C.traverseVisible(function(H){H.isLight&&H.layers.test(G.layers)&&(D.pushLight(H),H.castShadow&&D.pushShadow(H))}),D.setupLights(),U!==null&&U.updateLights(D.state.lightsArray),en=this.localClippingEnabled,Bt=le.init(this.clippingPlanes,en),Bt===!0&&le.setGlobalState(this.clippingPlanes,G),U!==null&&Ae.render(D.state.shadowsArray,ne,G);let j=new Set;return C.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Pe=H.material;if(Pe)if(Array.isArray(Pe))for(let He=0;He<Pe.length;He++){let Ie=Pe[He];Dn(Ie,ne,G,H),j.add(Ie)}else Dn(Pe,ne,G,H),j.add(Pe)}),D=T.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(C,G,ne=null){let j=this.compile(C,G,ne);return new Promise(H=>{function Pe(){if(j.forEach(function(He){let Le=qe.get(He).currentProgram;(Le===void 0||Le.isReady())&&j.delete(He)}),j.size===0){H(C);return}setTimeout(Pe,10)}Pt.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let ts=null;function fr(C){ts&&ts(C)}function Xi(){mi.stop()}function pr(){mi.start()}let mi=new Yd;mi.setAnimationLoop(fr),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(C){ts=C,ve.setAnimationLoop(C),C===null?mi.stop():mi.start()},ve.addEventListener("sessionstart",Xi),ve.addEventListener("sessionend",pr),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Z===!0)return;U!==null&&U.renderStart(C,G);let ne=ve.enabled===!0&&ve.isPresenting===!0,j=q!==null&&(pe===null||ne)&&q.begin(z,pe);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(q===null||q.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(G),G=ve.getCamera()),C.isScene===!0&&C.onBeforeRender(z,C,G,pe),D=oe.get(C,T.length),D.init(G),D.state.textureUnits=tt.getTextureUnits(),T.push(D),Ft.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Ct.setFromArrayCamera(G):ct.setFromProjectionMatrix(Ft,Nn,G.reversedDepth),en=this.localClippingEnabled,Bt=le.init(this.clippingPlanes,en),O=Ce.get(C,M.length),O.init(),M.push(O),this.info.render.frame++,ve.enabled===!0&&ve.isPresenting===!0){let He=z.xr.getDepthSensingMesh();He!==null&&ns(He,G,-1/0,z.sortObjects)}ns(C,G,0,z.sortObjects),O.finish(),U!==null&&U.updateLights(D.state.lightsArray),z.sortObjects===!0&&O.sort(Ye,Rt),Xt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,Xt&&ze.addToRenderList(O,C),this.info.autoReset===!0&&this.info.reset(),Bt===!0&&le.beginShadows();let H=D.state.shadowsArray;if(Ae.render(H,C,G),Bt===!0&&le.endShadows(),(j&&q.hasRenderPass())===!1){let He=O.opaque,Ie=O.transmissive;if(D.setupLights(),G.isArrayCamera){let Le=G.cameras;if(Ie.length>0)for(let Xe=0,je=Le.length;Xe<je;Xe++){let ft=Le[Xe];is(He,Ie,C,ft)}Xt&&ze.render(C);for(let Xe=0,je=Le.length;Xe<je;Xe++){let ft=Le[Xe];aa(O,C,ft,ft.viewport)}}else Ie.length>0&&is(He,Ie,C,G),Xt&&ze.render(C),aa(O,C,G)}pe!==null&&Q===0&&(tt.updateMultisampleRenderTarget(pe),tt.updateRenderTargetMipmap(pe)),j&&q.end(z),C.isScene===!0&&C.onAfterRender(z,C,G),Y.resetDefaultState(),se=-1,me=null,T.pop(),T.length>0?(D=T[T.length-1],tt.setTextureUnits(D.state.textureUnits),Bt===!0&&le.setGlobalState(z.clippingPlanes,D.state.camera)):D=null,M.pop(),M.length>0?O=M[M.length-1]:O=null,U!==null&&U.renderEnd()};function ns(C,G,ne,j){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)D.pushLight(C),C.castShadow&&D.pushShadow(C);else if(C.isSprite){let He=G.isArrayCamera?Ct:ct;if(!C.frustumCulled||C.intersectsFrustum(He)){j&&Jt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Ft);let Ie=xe.update(C),Le=C.material;Le.visible&&O.push(C,Ie,Le,ne,Jt.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let He=G.isArrayCamera?Ct:ct;if(!C.frustumCulled||C.intersectsFrustum(He)){let Ie=xe.update(C),Le=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Jt.copy(C.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Jt.copy(Ie.boundingSphere.center)),Jt.applyMatrix4(C.matrixWorld).applyMatrix4(Ft)),Array.isArray(Le)){let Xe=Ie.groups;for(let je=0,ft=Xe.length;je<ft;je++){let Ve=Xe[je],ht=Le[Ve.materialIndex];ht&&ht.visible&&O.push(C,Ie,ht,ne,Jt.z,Ve,G)}}else Le.visible&&O.push(C,Ie,Le,ne,Jt.z,null,G)}}}let Pe=C.children;for(let He=0,Ie=Pe.length;He<Ie;He++)ns(Pe[He],G,ne,j)}function aa(C,G,ne,j){let{opaque:H,transmissive:Pe,transparent:He}=C;D.setupLightsView(ne),Bt===!0&&le.setGlobalState(z.clippingPlanes,ne),j&&be.viewport(Fe.copy(j)),H.length>0&&mr(H,G,ne),Pe.length>0&&mr(Pe,G,ne),He.length>0&&mr(He,G,ne),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function is(C,G,ne,j){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[j.id]===void 0){let Ve=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[j.id]=new Cn(1,1,{generateMipmaps:!0,type:Ve?Zn:Mn,minFilter:cr,samples:Math.max(4,At.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:gt.workingColorSpace})}let Pe=D.state.transmissionRenderTarget[j.id],He=j.viewport||Fe;Pe.setSize(He.z*z.transmissionResolutionScale,He.w*z.transmissionResolutionScale);let Ie=z.getRenderTarget(),Le=z.getActiveCubeFace(),Xe=z.getActiveMipmapLevel();z.setRenderTarget(Pe),z.getClearColor(de),De=z.getClearAlpha(),De<1&&z.setClearColor(16777215,.5),z.clear(),Xt&&ze.render(ne);let je=z.toneMapping;z.toneMapping=ui;let ft=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),D.setupLightsView(j),Bt===!0&&le.setGlobalState(z.clippingPlanes,j),mr(C,ne,j),tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ht=0,kt=G.length;ht<kt;ht++){let b=G[ht],{object:Je,geometry:nn,material:ke,group:Vt}=b;if(ke.side===Sn&&Je.layers.test(j.layers)){let xt=ke.side;ke.side=on,ke.needsUpdate=!0,oa(Je,ne,j,nn,ke,Vt),ke.side=xt,ke.needsUpdate=!0,Ve=!0}}Ve===!0&&(tt.updateMultisampleRenderTarget(Pe),tt.updateRenderTargetMipmap(Pe))}z.setRenderTarget(Ie,Le,Xe),z.setClearColor(de,De),ft!==void 0&&(j.viewport=ft),z.toneMapping=je}function mr(C,G,ne){let j=G.isScene===!0?G.overrideMaterial:null;for(let H=0,Pe=C.length;H<Pe;H++){let He=C[H],{object:Ie,geometry:Le,group:Xe}=He,je=He.material;je.allowOverride===!0&&j!==null&&(je=j),Ie.layers.test(ne.layers)&&oa(Ie,G,ne,Le,je,Xe)}}function oa(C,G,ne,j,H,Pe){U!==null&&H.isNodeMaterial&&U.setObject(C,H),C.onBeforeRender(z,G,ne,j,H,Pe),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),H.onBeforeRender(z,G,ne,j,C,Pe),H.transparent===!0&&H.side===Sn&&H.forceSinglePass===!1?(H.side=on,H.needsUpdate=!0,z.renderBufferDirect(ne,G,j,H,C,Pe),H.side=Hi,H.needsUpdate=!0,z.renderBufferDirect(ne,G,j,H,C,Pe),H.side=Sn):z.renderBufferDirect(ne,G,j,H,C,Pe),C.onAfterRender(z,G,ne,j,H,Pe)}function la(C){let G=0;for(let ne of C)ne.texture!==null&&G++;return G}function $i(C,G,ne){G.isScene!==!0&&(G=gn);let j=qe.get(C),H=D.state.lights,Pe=D.state.shadowsArray,He=H.state.version,Ie=fe.getParameters(C,H.state,Pe,G,ne,D.state.lightProbeGridArray),Le=fe.getProgramCacheKey(Ie),Xe=j.programs;j.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,j.fog=G.fog;let je=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;j.envMap=F.get(C.envMap||j.environment,je),j.envMapRotation=j.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Xe===void 0&&(C.addEventListener("dispose",rt),Xe=new Map,j.programs=Xe,j.programVariants=new Map);let ft=Xe.get(Le);if(ft!==void 0){if(j.currentProgram===ft&&j.lightsStateVersion===He)return rs(C,Ie),ft}else Ie.uniforms=fe.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,ne,Ie),C.onBeforeCompile(Ie,z),ft=fe.acquireProgram(Ie,Le),Xe.set(Le,ft),j.uniforms=Ie.uniforms;let Ve=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ve.clippingPlanes=le.uniform),rs(C,Ie),j.needsLights=Pi(C),j.lightsStateVersion=He,j.needsLights&&(Ve.ambientLightColor.value=H.state.ambient,Ve.sunLights.value=H.state.sun,Ve.sunLightShadows.value=H.state.sunShadow,Ve.directionalLights.value=H.state.directional,Ve.directionalLightShadows.value=H.state.directionalShadow,Ve.spotLights.value=H.state.spot,Ve.spotLightShadows.value=H.state.spotShadow,Ve.rectAreaLights.value=H.state.rectArea,Ve.ltc_1.value=H.state.rectAreaLTC1,Ve.ltc_2.value=H.state.rectAreaLTC2,Ve.pointLights.value=H.state.point,Ve.pointLightShadows.value=H.state.pointShadow,Ve.hemisphereLights.value=H.state.hemi,Ve.sunShadowMatrix.value=H.state.sunShadowMatrix,Ve.sunShadowCascade.value=H.state.sunShadowCascade,Ve.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ve.spotLightMatrix.value=H.state.spotLightMatrix,Ve.spotLightMap.value=H.state.spotLightMap,Ve.pointShadowMatrix.value=H.state.pointShadowMatrix),j.numLightProbeGrids=la(D.state.lightProbeGridArray),j.currentProgram=ft,j.uniformsList=null,ft}function wt(C,G,ne,j,H){let Pe=qe.get(C),He=Pe.currentProgram.id+","+j+","+H,Ie=Pe.programVariants.get(He);return Ie===void 0?(Ie=$i(C,G,ne),Pe.programVariants.set(He,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=j,Pe.toneMapping=H),Ie}function ca(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=Zr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function rs(C,G){let ne=qe.get(C);ne.outputColorSpace=G.outputColorSpace,ne.batching=G.batching,ne.batchingColor=G.batchingColor,ne.instancing=G.instancing,ne.instancingColor=G.instancingColor,ne.instancingMorph=G.instancingMorph,ne.skinning=G.skinning,ne.morphTargets=G.morphTargets,ne.morphNormals=G.morphNormals,ne.morphColors=G.morphColors,ne.morphTargetsCount=G.morphTargetsCount,ne.numClippingPlanes=G.numClippingPlanes,ne.numIntersection=G.numClipIntersection,ne.vertexAlphas=G.vertexAlphas,ne.vertexTangents=G.vertexTangents,ne.toneMapping=G.toneMapping}function Ci(C,G,ne,j,H){G.isScene!==!0&&(G=gn),tt.resetTextureUnits();let Pe=G.fog,He=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?G.environment:null,Ie=pe===null?z.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:gt.workingColorSpace,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Xe=F.get(j.envMap||He,Le),je=j.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,ft=!!ne.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ve=!!ne.morphAttributes.position,ht=!!ne.morphAttributes.normal,kt=!!ne.morphAttributes.color,b=ui;j.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(b=z.toneMapping);let Je=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,nn=Je!==void 0?Je.length:0,ke=qe.get(j),Vt=D.state.lights;if(Bt===!0&&(en===!0||C!==me)){let Mt=C===me&&j.id===se;le.setState(j,C,Mt)}let xt=!1,gi=!1;j.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Vt.state.version||H.isBatchedMesh&&ke.batching===!1||!H.isBatchedMesh&&ke.batching===!0||H.isBatchedMesh&&ke.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ke.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ke.instancing===!1||!H.isInstancedMesh&&ke.instancing===!0||H.isSkinnedMesh&&ke.skinning===!1||!H.isSkinnedMesh&&ke.skinning===!0||H.isInstancedMesh&&ke.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ke.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ke.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ke.instancingMorph===!1&&H.morphTexture!==null||ke.envMap!==Xe||j.fog===!0&&ke.fog!==Pe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==le.numPlanes||ke.numIntersection!==le.numIntersection)||ke.vertexAlphas!==je||ke.vertexTangents!==ft||ke.morphTargets!==Ve||ke.morphNormals!==ht||ke.morphColors!==kt||ke.morphTargetsCount!==nn||ke.numLightProbeGrids!==la(D.state.lightProbeGridArray)?xt=!0:(ke.outputColorSpace!==Ie||ke.toneMapping!==b)&&(gi=!0):(xt=!0,ke.__version=j.version);let rn=ke.currentProgram;(xt===!0||gi===!0)&&(rn=gi===!0?wt(j,G,H,Ie,b):$i(j,G,H),U&&j.isNodeMaterial&&U.onUpdateProgram(j,rn,ke));let gr=!1,Kn=!1,_i=!1,_t=rn.getUniforms(),qt=ke.uniforms;if(be.useProgram(rn.program)&&(gr=!0,Kn=!0,_i=!0),j.id!==se&&(se=j.id,Kn=!0),gr||me!==C){be.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(V,"projectionMatrix",C.projectionMatrix),_t.setValue(V,"viewMatrix",C.matrixWorldInverse);let Nt=_t.map.cameraPosition;Nt!==void 0&&Nt.setValue(V,bn.setFromMatrixPosition(C.matrixWorld)),At.logarithmicDepthBuffer&&_t.setValue(V,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&_t.setValue(V,"isOrthographic",C.isOrthographicCamera===!0),me!==C&&(me=C,Kn=!0,_i=!0)}if(ke.needsLights&&(Vt.state.sunShadowMap.length>0&&_t.setValue(V,"sunShadowMap",Vt.state.sunShadowMap,tt),Vt.state.directionalShadowMap.length>0&&_t.setValue(V,"directionalShadowMap",Vt.state.directionalShadowMap,tt),Vt.state.spotShadowMap.length>0&&_t.setValue(V,"spotShadowMap",Vt.state.spotShadowMap,tt),Vt.state.pointShadowMap.length>0&&_t.setValue(V,"pointShadowMap",Vt.state.pointShadowMap,tt)),H.isSkinnedMesh){_t.setOptional(V,H,"bindMatrix"),_t.setOptional(V,H,"bindMatrixInverse");let Mt=H.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),_t.setValue(V,"boneTexture",Mt.boneTexture,tt))}H.isBatchedMesh&&(_t.setOptional(V,H,"batchingTexture"),_t.setValue(V,"batchingTexture",H._matricesTexture,tt),_t.setOptional(V,H,"batchingIdTexture"),_t.setValue(V,"batchingIdTexture",H._indirectTexture,tt),_t.setOptional(V,H,"batchingColorTexture"),H._colorsTexture!==null&&_t.setValue(V,"batchingColorTexture",H._colorsTexture,tt));let bt=ne.morphAttributes;if((bt.position!==void 0||bt.normal!==void 0||bt.color!==void 0)&&B.update(H,ne,rn),(Kn||ke.receiveShadow!==H.receiveShadow)&&(ke.receiveShadow=H.receiveShadow,_t.setValue(V,"receiveShadow",H.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&G.environment!==null&&(qt.envMapIntensity.value=G.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=rM()),Kn){if(_t.setValue(V,"toneMappingExposure",z.toneMappingExposure),ke.needsLights&&ss(qt,_i),Pe&&j.fog===!0&&Ee.refreshFogUniforms(qt,Pe),Ee.refreshMaterialUniforms(qt,j,we,Be,D.state.transmissionRenderTarget[C.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Mt=L,Nt=0;for(let _n of D.state.lightProbeGridArray)_n.texture!==null&&(Mt.textures[Nt]=_n.texture,Mt.min[Nt]=_n.boundingBox.min,Mt.max[Nt]=_n.boundingBox.max,Mt.resolution[Nt]=_n.resolution,Mt.intensity[Nt]=_n.intensity,Nt++);for(let _n in Mt)Mt[_n].length=Nt;qt.probesSH.value=Mt.textures,qt.probesMin.value=Mt.min,qt.probesMax.value=Mt.max,qt.probesResolution.value=Mt.resolution,qt.probesIntensity.value=Mt.intensity}Zr.upload(V,ca(ke),qt,tt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Zr.upload(V,ca(ke),qt,tt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&_t.setValue(V,"center",H.center),_t.setValue(V,"modelViewMatrix",H.modelViewMatrix),_t.setValue(V,"normalMatrix",H.normalMatrix),_t.setValue(V,"modelMatrix",H.matrixWorld),j.uniformsGroups!==void 0){let Mt=j.uniformsGroups;for(let Nt=0,_n=Mt.length;Nt<_n;Nt++){let Ii=Mt[Nt];Re.update(Ii,rn),Re.bind(Ii,rn)}}return rn}function ss(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Pi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return pe},this.setRenderTargetTextures=function(C,G,ne){let j=qe.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),qe.get(C.texture).__webglTexture=G,qe.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:ne,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let ne=qe.get(C);ne.__webglFramebuffer=G,ne.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,ne=0){pe=C,ue=G,Q=ne;let j=null,H=!1,Pe=!1;if(C){let Ie=qe.get(C);if(Ie.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(V.FRAMEBUFFER,Ie.__webglFramebuffer),Fe.copy(C.viewport),Ge.copy(C.scissor),lt=C.scissorTest,be.viewport(Fe),be.scissor(Ge),be.setScissorTest(lt),se=-1;return}else if(Ie.__webglFramebuffer===void 0)tt.setupRenderTarget(C);else if(Ie.__hasExternalTextures)tt.rebindTextures(C,qe.get(C.texture).__webglTexture,qe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let je=C.depthTexture;if(Ie.__boundDepthTexture!==je){if(je!==null&&qe.has(je)&&(C.width!==je.image.width||C.height!==je.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(C)}}let Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Pe=!0);let Xe=qe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Xe[G])?j=Xe[G][ne]:j=Xe[G],H=!0):C.samples>0&&tt.useMultisampledRTT(C)===!1?j=qe.get(C).__webglMultisampledFramebuffer:Array.isArray(Xe)?j=Xe[ne]:j=Xe,Fe.copy(C.viewport),Ge.copy(C.scissor),lt=C.scissorTest}else Fe.copy(ge).multiplyScalar(we).round(),Ge.copy(Ue).multiplyScalar(we).round(),lt=Lt;if(ne!==0&&(j=X),be.bindFramebuffer(V.FRAMEBUFFER,j)&&be.drawBuffers(C,j),be.viewport(Fe),be.scissor(Ge),be.setScissorTest(lt),H){let Ie=qe.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ie.__webglTexture,ne)}else if(Pe){let Ie=G;for(let Le=0;Le<C.textures.length;Le++){let Xe=qe.get(C.textures[Le]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Le,Xe.__webglTexture,ne,Ie)}}else if(C!==null&&ne!==0){let Ie=qe.get(C.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ie.__webglTexture,ne)}se=-1};function as(C){let G=qe.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=At.textureFormatReadable(C.format),G.__typeReadable=At.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,ne,j,H,Pe,He,Ie=0){if(!(C&&C.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Array.isArray(Le)&&(Le=Le[0]),Le){let Xe=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,Le);try{let je=C.textures[Ie],ft=je.format,Ve=je.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie);let ht=as(je);if(ht.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-j&&ne>=0&&ne<=C.height-H&&V.readPixels(G,ne,j,H,$.convert(ft),$.convert(Ve),Pe)}finally{be.bindFramebuffer(V.READ_FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(C,G,ne,j,H,Pe,He,Ie=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=qe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Array.isArray(Le)&&(Le=Le[0]),Le)if(G>=0&&G<=C.width-j&&ne>=0&&ne<=C.height-H){let Xe=be.getBoundFramebuffer(V.READ_FRAMEBUFFER);be.bindFramebuffer(V.READ_FRAMEBUFFER,Le);let je=C.textures[Ie],ft=je.format,Ve=je.type;C.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie);let ht=as(je);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.bufferData(V.PIXEL_PACK_BUFFER,Pe.byteLength,V.STREAM_READ),V.readPixels(G,ne,j,H,$.convert(ft),$.convert(Ve),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(V.READ_FRAMEBUFFER,Xe);let b=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Sd(V,b,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(kt),V.deleteSync(b),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,ne=0){let j=Math.pow(2,-ne),H=Math.floor(C.image.width*j),Pe=Math.floor(C.image.height*j),He=G!==null?G.x:0,Ie=G!==null?G.y:0;tt.setTexture2D(C,0),be.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ne,0,0,He,Ie,H,Pe),be.unbindTexture()},this.copyTextureToTexture=function(C,G,ne=null,j=null,H=0,Pe=0){let He,Ie,Le,Xe,je,ft,Ve,ht,kt,b=C.isCompressedTexture?C.mipmaps[Pe]:C.image;if(ne!==null)He=ne.max.x-ne.min.x,Ie=ne.max.y-ne.min.y,Le=ne.isBox3?ne.max.z-ne.min.z:1,Xe=ne.min.x,je=ne.min.y,ft=ne.isBox3?ne.min.z:0;else{let _t=Math.pow(2,-H);He=Math.floor(C.width*_t),Ie=Math.floor(C.height*_t),C.isDataArrayTexture?Le=b.depth:C.isData3DTexture?Le=Math.floor(b.depth*_t):Le=1,Xe=0,je=0,ft=0}j!==null?(Ve=j.x,ht=j.y,kt=j.z):(Ve=0,ht=0,kt=0);let Je=$.convert(G.format),nn=$.convert(G.type),ke;G.isData3DTexture?(tt.setTexture3D(G,0),ke=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(tt.setTexture2DArray(G,0),ke=V.TEXTURE_2D_ARRAY):(tt.setTexture2D(G,0),ke=V.TEXTURE_2D),be.activeTexture(V.TEXTURE0),be.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),be.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),be.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Vt=be.getParameter(V.UNPACK_ROW_LENGTH),xt=be.getParameter(V.UNPACK_IMAGE_HEIGHT),gi=be.getParameter(V.UNPACK_SKIP_PIXELS),rn=be.getParameter(V.UNPACK_SKIP_ROWS),gr=be.getParameter(V.UNPACK_SKIP_IMAGES);be.pixelStorei(V.UNPACK_ROW_LENGTH,b.width),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b.height),be.pixelStorei(V.UNPACK_SKIP_PIXELS,Xe),be.pixelStorei(V.UNPACK_SKIP_ROWS,je),be.pixelStorei(V.UNPACK_SKIP_IMAGES,ft);let Kn=C.isDataArrayTexture||C.isData3DTexture,_i=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let _t=qe.get(C),qt=qe.get(G),bt=qe.get(_t.__renderTarget),Mt=qe.get(qt.__renderTarget);be.bindFramebuffer(V.READ_FRAMEBUFFER,bt.__webglFramebuffer),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Nt=0;Nt<Le;Nt++)Kn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.get(C).__webglTexture,H,ft+Nt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qe.get(G).__webglTexture,Pe,kt+Nt)),V.blitFramebuffer(Xe,je,Xe+He,je+Ie,Ve,ht,Ve+He,ht+Ie,V.DEPTH_BUFFER_BIT,V.NEAREST);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(H!==0||C.isRenderTargetTexture||qe.has(C)){let _t=qe.get(C),qt=qe.get(G);be.bindFramebuffer(V.READ_FRAMEBUFFER,te),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,ie);for(let bt=0;bt<Le;bt++)Kn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,_t.__webglTexture,H,ft+bt):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,_t.__webglTexture,H),_i?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,qt.__webglTexture,Pe,kt+bt):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,qt.__webglTexture,Pe),H!==0?V.blitFramebuffer(Xe,je,Xe+He,je+Ie,Ve,ht,Ve+He,ht+Ie,V.COLOR_BUFFER_BIT,V.NEAREST):_i?V.copyTexSubImage3D(ke,Pe,Ve,ht,kt+bt,Xe,je,He,Ie):V.copyTexSubImage2D(ke,Pe,Ve,ht,Xe,je,He,Ie);be.bindFramebuffer(V.READ_FRAMEBUFFER,null),be.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else _i?C.isDataTexture||C.isData3DTexture?V.texSubImage3D(ke,Pe,Ve,ht,kt,He,Ie,Le,Je,nn,b.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(ke,Pe,Ve,ht,kt,b.width,b.height,Le,Je,b.data):V.texSubImage3D(ke,Pe,Ve,ht,kt,He,Ie,Le,Je,nn,b):C.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pe,Ve,ht,He,Ie,Je,nn,b.data):C.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pe,Ve,ht,b.width,b.height,Je,b.data):V.texSubImage2D(V.TEXTURE_2D,Pe,Ve,ht,He,Ie,Je,nn,b);be.pixelStorei(V.UNPACK_ROW_LENGTH,Vt),be.pixelStorei(V.UNPACK_IMAGE_HEIGHT,xt),be.pixelStorei(V.UNPACK_SKIP_PIXELS,gi),be.pixelStorei(V.UNPACK_SKIP_ROWS,rn),be.pixelStorei(V.UNPACK_SKIP_IMAGES,gr),Pe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(ke),be.unbindTexture()},this.initRenderTarget=function(C){qe.get(C).__webglFramebuffer===void 0&&tt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?tt.setTextureCube(C,0):C.isData3DTexture?tt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?tt.setTexture2DArray(C,0):tt.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){ue=0,Q=0,pe=null,be.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var ia=new J;function kn(i,e,t,n,s,o){let l=2*Math.PI*s/4,h=Math.max(o-2*s,0),d=Math.PI/4;ia.copy(e),ia[n]=0,ia.normalize();let f=.5*l/(l+h),m=1-ia.angleTo(i)/d;return Math.sign(ia[t])===1?m*f:h/(l+h)+f+f*(1-m)}var dr=class i extends xn{constructor(e=1,t=1,n=1,s=2,o=.1){let l=s*2+1;if(o=Math.min(e/2,t/2,n/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:o},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let d=new J,f=new J,m=new J(e,t,n).divideScalar(2).subScalar(o),x=this.attributes.position.array,g=this.attributes.normal.array,y=this.attributes.uv.array,w=x.length/6,P=new J,S=.5/l;for(let v=0,I=0;v<x.length;v+=3,I+=2)switch(d.fromArray(x,v),f.copy(d),f.x-=Math.sign(f.x)*S,f.y-=Math.sign(f.y)*S,f.z-=Math.sign(f.z)*S,f.normalize(),x[v+0]=m.x*Math.sign(d.x)+f.x*o,x[v+1]=m.y*Math.sign(d.y)+f.y*o,x[v+2]=m.z*Math.sign(d.z)+f.z*o,g[v+0]=f.x,g[v+1]=f.y,g[v+2]=f.z,Math.floor(v/w)){case 0:P.set(1,0,0),y[I+0]=kn(P,f,"z","y",o,n),y[I+1]=1-kn(P,f,"y","z",o,t);break;case 1:P.set(-1,0,0),y[I+0]=1-kn(P,f,"z","y",o,n),y[I+1]=1-kn(P,f,"y","z",o,t);break;case 2:P.set(0,1,0),y[I+0]=1-kn(P,f,"x","z",o,e),y[I+1]=kn(P,f,"z","x",o,n);break;case 3:P.set(0,-1,0),y[I+0]=1-kn(P,f,"x","z",o,e),y[I+1]=1-kn(P,f,"z","x",o,n);break;case 4:P.set(0,0,1),y[I+0]=1-kn(P,f,"x","y",o,e),y[I+1]=1-kn(P,f,"y","x",o,t);break;case 5:P.set(0,0,-1),y[I+0]=kn(P,f,"x","y",o,e),y[I+1]=1-kn(P,f,"y","x",o,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Tl=class extends sr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new xn;e.deleteAttribute("uv");let t=new Bn({side:on}),n=new Bn,s=new Gi(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new ut(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new Rs(e,n,6),h=new Kt;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let d=new ut(e,Qr(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new ut(e,Qr(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new ut(e,Qr(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new ut(e,Qr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new ut(e,Qr(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let y=new ut(e,Qr(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Qr(i){return new Os({color:0,emissive:16777215,emissiveIntensity:i})}var of=Math.PI/180,af=35,Al=50*of,ph=.3;function Cl(i,e,{repeat:t=!1}={}){let n=document.createElement("canvas");n.width=i,n.height=i;let s=n.getContext("2d");e(s,i);let o=new Is(n);return o.colorSpace=un,t&&(o.wrapS=rr,o.wrapT=rr),o}function aM(i){let e=i.halfSize+.08;return Cl(1024,(t,n)=>{let s=y=>(y+e)/(2*e)*n,o=y=>(1-(y+e)/(2*e))*n,l=t.createLinearGradient(0,0,n,n);l.addColorStop(0,"#0a1727"),l.addColorStop(.48,"#081321"),l.addColorStop(1,"#050c17"),t.fillStyle=l,t.fillRect(0,0,n,n);let h=t.createRadialGradient(n*.55,n*.42,0,n*.55,n*.42,n*.58);h.addColorStop(0,"rgba(47, 154, 204, 0.16)"),h.addColorStop(.45,"rgba(26, 93, 145, 0.07)"),h.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=h,t.fillRect(0,0,n,n),t.lineWidth=1;for(let y=-i.halfSize;y<=i.halfSize+.001;y+=.25){let w=Math.abs(y-Math.round(y))<.001;t.strokeStyle=w?"rgba(128, 189, 225, 0.15)":"rgba(105, 169, 211, 0.065)",t.beginPath(),t.moveTo(s(y),o(-i.halfSize)),t.lineTo(s(y),o(i.halfSize)),t.stroke(),t.beginPath(),t.moveTo(s(-i.halfSize),o(y)),t.lineTo(s(i.halfSize),o(y)),t.stroke()}t.save(),t.globalAlpha=.055,t.strokeStyle="#b4e5ff",t.lineWidth=1.2;for(let y=-1;y<8;y+=1)t.beginPath(),t.moveTo(s(-i.halfSize)+y*170,o(-i.halfSize)),t.lineTo(s(-i.halfSize)+y*170+380,o(i.halfSize)),t.stroke();t.restore(),t.strokeStyle="rgba(98, 191, 236, 0.3)",t.lineWidth=2,t.strokeRect(s(-i.halfSize),o(i.halfSize),s(i.halfSize)-s(-i.halfSize),o(-i.halfSize)-o(i.halfSize)),t.strokeStyle="rgba(164, 226, 255, 0.35)",t.lineWidth=2;let d=26,f=s(-i.halfSize),m=o(i.halfSize),x=s(i.halfSize),g=o(-i.halfSize);for(let[y,w,P,S]of[[f,m,1,1],[x,m,-1,1],[f,g,1,-1],[x,g,-1,-1]])t.beginPath(),t.moveTo(y+P*d,w),t.lineTo(y,w),t.lineTo(y,w+S*d),t.stroke()})}function oM(){return Cl(512,(i,e)=>{let t=i.createLinearGradient(0,0,0,e);t.addColorStop(0,"#f7fbff"),t.addColorStop(.5,"#e8eef7"),t.addColorStop(1,"#c6d2e2"),i.fillStyle=t,i.fillRect(0,0,e,e),i.fillStyle="#ffad3d",i.fillRect(0,e*.43,e,e*.075),i.fillStyle="#ffd68a",i.fillRect(0,e*.43,e,e*.012),i.fillStyle="#e58a1f",i.fillRect(0,e*.492,e,e*.008),i.fillStyle="rgba(63, 200, 255, 0.85)",i.fillRect(e*.22,0,e*.022,e),i.fillRect(e*.72,0,e*.022,e),i.fillStyle="rgba(5, 18, 33, 0.72)";for(let[n,s,o]of[[.1,.24,12],[.36,.3,8],[.61,.7,11],[.86,.62,7]])i.beginPath(),i.arc(e*n,e*s,o,0,Math.PI*2),i.fill();i.fillStyle="#0d263a",i.fillRect(0,0,e,e*.035),i.fillRect(0,e*.965,e,e*.035)})}function lM(){return Cl(256,(i,e)=>{i.fillStyle="#ee9c2e",i.fillRect(0,0,e,e),i.save(),i.translate(e/2,e/2),i.rotate(-Math.PI/4),i.translate(-e,-e);for(let n=-e;n<e*3;n+=42)i.fillStyle="rgba(93, 40, 4, 0.46)",i.fillRect(n,0,17,e*2),i.fillStyle="rgba(255, 222, 137, 0.3)",i.fillRect(n+17,0,3,e*2);i.restore();let t=i.createLinearGradient(0,0,e,e);t.addColorStop(0,"rgba(255, 255, 255, 0.35)"),t.addColorStop(.5,"rgba(255, 255, 255, 0)"),t.addColorStop(1,"rgba(255, 255, 255, 0.08)"),i.fillStyle=t,i.fillRect(0,0,e,e)},{repeat:!0})}function cM(){return Cl(512,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(78, 164, 255, 0.36)"),t.addColorStop(.28,"rgba(53, 128, 235, 0.17)"),t.addColorStop(.62,"rgba(25, 77, 168, 0.06)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})}var Rl=class{constructor(e,t){this.canvas=e,this.level=t,this.renderer=new bl({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=un,this.renderer.toneMapping=Vs,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ar,this.scene=new sr,this.camera=new dn(af,1,.1,120),this.camera.up.set(0,0,1),this.cameraTarget=new J(0,0,.08),this.board=new On,this.scene.add(this.board),this.tiltX=0,this.tiltY=0,this._qx=new Rn,this._qy=new Rn,this._axisX=new J(1,0,0),this._axisY=new J(0,1,0),this._tempObject=new Kt,this.pulseItems=[],this.goalOrbit=null,this.dust=null,this.elapsed=0,this._setupEnvironment(),this._setupLights(),this._buildStage(),this._buildBoard(),this._buildWalls(),this._buildGoal(),this._buildStart(),this._buildDust(),this._buildBall(),this.resize()}_setupEnvironment(){let e=new Jr(this.renderer),t=new Tl;this.scene.environment=e.fromScene(t,.04).texture,this.scene.environmentIntensity=.58,t.dispose?.(),e.dispose()}_setupLights(){let e=new ks(10471167,330002,1.15);this.scene.add(e);let t=new Wr(15923199,2.55);t.position.set(-3.8,-5.4,10),t.target.position.set(0,0,0),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.left=-5.6,t.shadow.camera.right=5.6,t.shadow.camera.top=5.6,t.shadow.camera.bottom=-5.6,t.shadow.camera.near=.5,t.shadow.camera.far=26,t.shadow.bias=-25e-5,t.shadow.normalBias=.025,this.scene.add(t,t.target),this.keyLight=t;let n=new Wr(7523839,.62);n.position.set(6,4.5,6),n.target.position.set(0,0,0),this.scene.add(n,n.target);let s=new Gi(16754237,8,5.5,2);s.position.set(.5,-1.7,1.55),this.scene.add(s);let o=new Gi(3784181,7,5.5,2);o.position.set(-2.5,1.8,1.4),this.scene.add(o)}_buildStage(){let e=cM(),t=new ut(new Ti(18,18),new pn({map:e,transparent:!0,depthWrite:!1,blending:hi,opacity:.8}));t.position.set(0,0,-.68),t.renderOrder=-3,this.scene.add(t),this.stageGlow=t;let n=new ut(new Ti(36,36),new Us({color:1034,opacity:.54,depthWrite:!1}));n.position.set(0,0,-.64),n.receiveShadow=!0,n.renderOrder=-2,this.scene.add(n)}_buildBoard(){let{level:e}=this,t=e.halfSize+.08,n=2*(t+.02),s=new dr(6.68,6.68,.3,6,.17),o=new Bn({color:660772,roughness:.34,metalness:.76,envMapIntensity:.9}),l=new ut(s,o);l.position.z=-.17,l.castShadow=!0,l.receiveShadow=!0,this.board.add(l);let h=new ut(new dr(6.92,6.92,.07,4,.06),new Bn({color:264466,roughness:.3,metalness:.82,envMapIntensity:.6}));h.position.z=-.33,h.castShadow=!0,h.receiveShadow=!0,this.board.add(h);let d=aM(e);d.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let f=new ut(new Ti(n,n),new Bn({map:d,roughness:.5,metalness:.34,envMapIntensity:.62}));f.position.z=.002,f.receiveShadow=!0,this.board.add(f),this.surface=f;let m=new Oi({color:860210,roughness:.27,metalness:.56,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:.9}),x=new pn({color:5819639,transparent:!0,opacity:.82,toneMapped:!1}),g=.08,y=2*t,w=[[y,2*g,0,t],[y,2*g,0,-t],[2*g,y,t,0],[2*g,y,-t,0]];for(let[v,I,k,L]of w){let O=new ut(new dr(v,I,.34,3,.03),m);O.position.set(k,L,.34/2),O.castShadow=!0,O.receiveShadow=!0,this.board.add(O);let D=new ut(new xn(v*.995,I*.62,.012),x);D.position.set(k,L,.34+.007),this.board.add(D)}let P=new pn({color:2989008,transparent:!0,opacity:.24,toneMapped:!1}),S=.012;for(let[v,I,k,L]of[[e.halfSize*2-.06,S,0,e.halfSize-.045],[e.halfSize*2-.06,S,0,-e.halfSize+.045],[S,e.halfSize*2-.06,e.halfSize-.045,0],[S,e.halfSize*2-.06,-e.halfSize+.045,0]]){let O=new ut(new xn(v,I,.004),P);O.position.set(k,L,.008),this.board.add(O)}}_buildWalls(){let e=lM();this.wallMaterials=[];for(let t of this.level.walls){let n=_r[t.type]??_r.solid,s=t.hx*2,o=t.hy*2,l=t.type==="bouncy",h=l?new Oi({map:e,color:16777215,roughness:.28,metalness:.18,clearcoat:.65,clearcoatRoughness:.25,emissive:new nt(8008704),emissiveIntensity:.28,envMapIntensity:.75}):new Oi({color:1190462,roughness:.32,metalness:.62,clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:1}),d=new ut(new dr(s,o,ph,3,.035),h);d.position.set(t.x,t.y,ph/2),d.castShadow=!0,d.receiveShadow=!0,this.board.add(d);let f=new pn({color:l?16766842:6806015,transparent:!0,opacity:l?.94:.75,toneMapped:!1}),m=new ut(new xn(Math.max(.02,s*.86),Math.max(.02,o*.86),.012),f);if(m.position.set(t.x,t.y,ph+.007),this.board.add(m),l){this.wallMaterials.push({material:h,capMat:f,phase:t.x*1.7+t.y*2.1});let x=new ut(new xn(s*1.004,o*1.004,.022),new pn({color:16755506,transparent:!0,opacity:.36,blending:hi,depthWrite:!1,toneMapped:!1}));x.position.set(t.x,t.y,.045),this.board.add(x)}}}_buildGoal(){let{level:e}=this,t=new On;t.position.set(e.goal.x,e.goal.y,0),this.board.add(t);let n=new ut(new zr(e.goal.radius*.82,64),new pn({color:3600821,transparent:!0,opacity:.14,depthWrite:!1,blending:hi,toneMapped:!1}));n.position.z=.006,t.add(n);let s=new ut(new Hr(e.goal.radius,.022,16,96),new Bn({color:880725,emissive:1765550,emissiveIntensity:1.65,roughness:.26,metalness:.3}));s.position.z=.035,t.add(s);let o=new ut(new Hr(e.goal.radius*.74,.007,12,96),new pn({color:10158047,transparent:!0,opacity:.74,toneMapped:!1}));o.position.z=.04,t.add(o);let l=new ut(new Fs(e.goal.radius*.78,e.goal.radius*.98,.58,48,1,!0),new pn({color:3138734,transparent:!0,opacity:.055,depthWrite:!1,side:Sn,blending:hi,toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.z=.3,t.add(l);let h=new On,d=new pn({color:11141094,toneMapped:!1});for(let f=0;f<3;f+=1){let m=new ut(new Gr(.018,12,12),d),x=f/3*Math.PI*2;m.position.set(Math.cos(x)*e.goal.radius,Math.sin(x)*e.goal.radius,.14),h.add(m)}t.add(h),this.goal={group:t,ring:s,innerRing:o,beam:l,orbit:h,disc:n}}_buildStart(){let{level:e}=this,t=new On;t.position.set(e.start.x,e.start.y,0),this.board.add(t);let n=new ut(new Ns(e.ballRadius*1.7,e.ballRadius*1.86,48),new pn({color:6473716,transparent:!0,opacity:.38,side:Sn,depthWrite:!1,toneMapped:!1}));n.position.z=.006,t.add(n);let s=new ut(new zr(e.ballRadius*1.2,40),new pn({color:4041178,transparent:!0,opacity:.08,depthWrite:!1,side:Sn,blending:hi,toneMapped:!1}));s.position.z=.007,t.add(s),this.startPad=t}_buildDust(){let t=new Float32Array(420),n=1234567,s=()=>(n=n*1664525+1013904223>>>0,n/4294967296);for(let h=0;h<140;h+=1)t[h*3]=(s()-.5)*16,t[h*3+1]=(s()-.5)*14,t[h*3+2]=.3+s()*5;let o=new fn;o.setAttribute("position",new An(t,3));let l=new Cs(o,new kr({color:9422591,size:.025,transparent:!0,opacity:.42,depthWrite:!1,sizeAttenuation:!0,blending:hi,toneMapped:!1}));l.position.z=.1,this.scene.add(l),this.dust=l}_buildBall(){let{level:e}=this,t=oM();t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let n=new Oi({map:t,color:16777215,roughness:.19,metalness:.24,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.25}),s=new ut(new Gr(e.ballRadius,64,48),n);s.castShadow=!0,s.receiveShadow=!0,s.position.set(e.start.x,e.start.y,e.ballRadius+.02),this.board.add(s),this.ball=s}setTilt(e,t){this.tiltX=e,this.tiltY=t,this._qx.setFromAxisAngle(this._axisX,e),this._qy.setFromAxisAngle(this._axisY,t),this.board.quaternion.copy(this._qy).multiply(this._qx)}setBall(e){this.ball.position.set(e.x,e.y,e.z),this.ball.quaternion.set(e.qx,e.qy,e.qz,e.qw)}_fitCamera(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight,n=e/Math.max(1,t);this.camera.aspect=n;let s=new J(0,-Math.cos(Al),Math.sin(Al)),o=new J(1,0,0),l=new J(0,Math.sin(Al),Math.cos(Al)),h=Math.tan(af*of/2),d=n<.75?.9:.84,f=n<.75?.8:.79,m=this.level.halfSize+.08+.26,x=[];for(let w of[-m,m])for(let P of[-m,m])for(let S of[-.9,.68])x.push(new J(w,P,S));let g=0,y=new J;for(let w of x){y.copy(w).sub(this.cameraTarget);let P=y.dot(s),S=P+Math.abs(y.dot(o))/(d*h*n),v=P+Math.abs(y.dot(l))/(f*h);g=Math.max(g,S,v)}g=Math.max(g+.3,8.6),this.camera.position.copy(this.cameraTarget).addScaledVector(s,g),this.camera.lookAt(this.cameraTarget),this.camera.near=.1,this.camera.far=Math.max(80,g*4),this.camera.updateProjectionMatrix()}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this._fitCamera()}update(e,t){this.elapsed=t;let n=.5+.5*Math.sin(t*2.6);if(this.goal){let s=1+n*.035;this.goal.ring.scale.setScalar(s),this.goal.innerRing.scale.setScalar(1.01+n*.055),this.goal.beam.material.opacity=.04+n*.035,this.goal.orbit.rotation.z=t*.7,this.goal.orbit.position.z=Math.sin(t*1.4)*.012}for(let s of this.wallMaterials)s.material.emissiveIntensity=.24+.1*Math.sin(t*3.1+s.phase),s.capMat.opacity=.82+.16*(.5+.5*Math.sin(t*3.1+s.phase));this.dust&&(this.dust.rotation.z=t*.005,this.dust.position.y=Math.sin(t*.12)*.12)}render(){this.renderer.render(this.scene,this.camera)}};var Pl=Math.PI/180,ln={maxPhoneTiltDeg:16,maxSin:Math.sin(16*Pl),flatMaxDeg:12,stabilityMaxDeg:3.2,holdStabilityMaxDeg:4,pickupDeg:7,pickupHoldMs:260,captureMs:1400,staleMs:1e3,filterTau:.027,deadzone:.035,holdWindowMs:450},Dl="landscape-left",lf={portrait:{id:"portrait",label:"\u7AD6\u5C4F\u63E1\u6301",short:"\u7AD6\u5C4F"},"landscape-left":{id:"landscape-left",label:"\u6A2A\u5C4F\u63E1\u6301\uFF08\u624B\u673A\u9876\u90E8\u671D\u5DE6\uFF09",short:"\u6A2A\u5C4F\xB7\u9876\u5DE6"},"landscape-right":{id:"landscape-right",label:"\u6A2A\u5C4F\u63E1\u6301\uFF08\u624B\u673A\u9876\u90E8\u671D\u53F3\uFF09",short:"\u6A2A\u5C4F\xB7\u9876\u53F3"}};function gh(i){return lf[i]?i:Dl}function hM(i,e,t){return t==="landscape-left"?{x:-e,y:i}:t==="landscape-right"?{x:e,y:-i}:{x:i,y:e}}function _h(i,e,t){return t==="landscape-left"?{x:e,y:-i}:t==="landscape-right"?{x:-e,y:i}:{x:i,y:e}}var sa=(i,e,t)=>Math.min(t,Math.max(e,i));function ra(i){let e=Number(i?.[0]),t=Number(i?.[1]),n=Number(i?.[2]);if(![e,t,n].every(Number.isFinite))return null;let s=Math.hypot(e,t,n);return!Number.isFinite(s)||s<.15?null:[e/s,t/s,n/s]}function mh(i,e){if(!i||!e)return 0;let t=sa(i[0]*e[0]+i[1]*e[1]+i[2]*e[2],-1,1);return Math.acos(t)/Pl}var Il=class{constructor(){this.resetAll()}resetAll(){this.raw=null,this.filtered=null,this.source="gravity",this.lastRawAt=-1/0,this.lastTimestamp=0,this.frameCount=0,this.baseline=null,this.capture=null,this.liftStart=null,this.window=[],this.invertX=!1,this.invertY=!1,this.grip=Dl,this.holdReference=null,this.holdCenter=null}resetCalibration(){this.baseline=null,this.filtered=null,this.capture=null,this.liftStart=null,this.holdReference=null,this.holdCenter=null}resetWindow(){this.window=[],this.lastRawAt=-1/0,this.raw=null,this.filtered=null}get calibrated(){return this.baseline!==null}isFresh(e=performance.now()){return e-this.lastRawAt<=ln.staleMs}ingest(e,t=performance.now()){let n=null,s="gravity";if(Array.isArray(e.gravity)&&(n=ra(e.gravity)),!n&&Array.isArray(e.accel)&&(n=ra(e.accel),s="accel"),!n)return!1;let o=sa((t-this.lastRawAt)/1e3,1/200,.1);if(this.raw=n,this.source=s,this.lastRawAt=t,this.lastTimestamp=Number(e.ts)||0,this.frameCount+=1,this.calibrated)if(!this.filtered)this.filtered=n.slice();else{let h=1-Math.exp(-o/ln.filterTau);for(let d=0;d<3;d+=1)this.filtered[d]+=(n[d]-this.filtered[d])*h}this.window.push({t,g:n});let l=t-1100;for(;this.window.length&&this.window[0].t<l;)this.window.shift();return this.capture&&this.capture.samples.push({t,g:n}),!0}flatAngleDeg(){return this.raw?Math.acos(sa(Math.abs(this.raw[2]),0,1))/Pl:null}stabilityAngleDeg(e=750,t=performance.now()){let n=this.window.filter(d=>t-d.t<=e);if(n.length<6||n[n.length-1].t-n[0].t<300)return null;let o=[0,0,0];for(let d of n)o[0]+=d.g[0],o[1]+=d.g[1],o[2]+=d.g[2];let l=ra(o);if(!l)return null;let h=0;for(let d of n)h=Math.max(h,mh(d.g,l));return h}readyToCalibrate(e=performance.now()){if(!this.raw||!this.isFresh(e))return!1;let t=this.flatAngleDeg(),n=this.stabilityAngleDeg(750,e);return t!==null&&t<=ln.flatMaxDeg&&n!==null&&n<=ln.stabilityMaxDeg}startCapture(e=performance.now()){return this.capture={start:e,samples:[]},this.liftStart=null,!0}cancelCapture(){this.capture=null}captureProgress(e=performance.now()){return this.capture?sa((e-this.capture.start)/ln.captureMs,0,1):0}updateCapture(e=performance.now()){if(!this.capture||e-this.capture.start<ln.captureMs)return null;let t=this.capture;this.capture=null;let n=t.samples,s=n.length?e-n[n.length-1].t:1/0;if(n.length<12||s>450)return{ok:!1,reason:"no-data"};let o=[0,0,0];for(let f of n)o[0]+=f.g[0],o[1]+=f.g[1],o[2]+=f.g[2];let l=ra(o);if(!l)return{ok:!1,reason:"no-data"};let h=Math.acos(sa(Math.abs(l[2]),0,1))/Pl,d=0;for(let f of n)d=Math.max(d,mh(f.g,l));return h>ln.flatMaxDeg?{ok:!1,reason:"not-flat",flatAngle:h,stability:d}:d>ln.stabilityMaxDeg?{ok:!1,reason:"unstable",flatAngle:h,stability:d}:(this.baseline=l,this.filtered=l.slice(),this.liftStart=null,this.holdReference=null,this.holdCenter=null,this.window=[],{ok:!0,flatAngle:h,stability:d,sampleCount:n.length,baseline:l})}liftAngleDeg(){return!this.baseline||!this.raw?0:mh(this.raw,this.baseline)}resetPickup(){this.liftStart=null}updatePickup(e=performance.now()){return!this.baseline||!this.raw||!this.isFresh(e)?(this.liftStart=null,!1):this.liftAngleDeg()<ln.pickupDeg?(this.liftStart=null,!1):this.liftStart===null?(this.liftStart=e,!1):e-this.liftStart>=ln.pickupHoldMs}beginHoldCenter(e=performance.now()){this.holdReference=null,this.holdCenter={startedAt:e},this.window=[],this.liftStart=null,this.filtered=this.raw?this.raw.slice():null}updateHoldCenter(e=performance.now()){if(!this.holdCenter)return{done:!1};if(!this.raw||!this.isFresh(e))return{done:!1,reason:"no-data"};let t=this.stabilityAngleDeg(ln.holdWindowMs,e);if(t===null||t>ln.holdStabilityMaxDeg)return{done:!1,stability:t};let n=this.window.filter(l=>e-l.t<=600);if(n.length<10)return{done:!1,stability:t};let s=[0,0,0];for(let l of n)s[0]+=l.g[0],s[1]+=l.g[1],s[2]+=l.g[2];let o=ra(s);return o?(this.holdReference=o,this.filtered=o.slice(),this.holdCenter=null,{done:!0,stability:t,reference:o}):{done:!1,reason:"no-data"}}axes(e=performance.now()){let t={x:0,y:0,magnitude:0,active:!1};if(!this.calibrated||!this.filtered||!this.isFresh(e))return t;let n=this.holdReference??this.baseline,s=(this.filtered[0]-n[0])/ln.maxSin,o=(this.filtered[1]-n[1])/ln.maxSin,{x:l,y:h}=hM(s,o,this.grip);this.invertX&&(l=-l),this.invertY&&(h=-h);let d=Math.hypot(l,h);return d<ln.deadzone?{...t,active:!0}:(d>1&&(l/=d,h/=d,d=1),{x:l,y:h,magnitude:Math.min(1,d),active:!0})}};var mf=lu[0],gf=Math.PI/180,uM=13*gf,dM=11*gf,fM=.055,_f=`tiltmaze.best.${mf.id}`,vf="tiltmaze.grip",cf="tiltmaze.invert.x",hf="tiltmaze.invert.y",uf=520,pM=3.6,df=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function vh(i,e,t){return Math.min(t,Math.max(e,i))}function mM(i){return i instanceof Element?i.isContentEditable?!0:!!i.closest("input, textarea, select"):!1}function es(){try{let i=localStorage.getItem(_f);if(i===null)return null;let e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function gM(i){try{localStorage.setItem(_f,String(i))}catch{}}function _M(){try{return gh(localStorage.getItem(vf))}catch{return Dl}}function vM(i){try{localStorage.setItem(vf,i)}catch{}}function ff(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}function pf(i,e){try{localStorage.setItem(i,e?"1":"0")}catch{}}function yM(i){if(!i||!i.length)return null;let e=[0,0,0];for(let n of i)e[0]+=n[0],e[1]+=n[1],e[2]+=n[2];let t=Math.hypot(e[0],e[1],e[2]);return!Number.isFinite(t)||t<1e-6?null:[e[0]/t,e[1]/t,e[2]/t]}function Ll(i){let e=Math.max(0,i||0),t=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/10);return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}.${String(s).padStart(2,"0")}`}var yh=class{constructor(e,t={}){this.canvas=e,this.options=t,this.level=mf,this.ready=!1,this.active=!1,this.paused=!1,this.hiddenPaused=!1,this.phase="boot",this.mode="keyboard",this.timer=this._createTimer(),this.accumulator=0,this.lastFrame=performance.now(),this.lastEmit=0,this.tilt={x:0,y:0},this.keys=new Set,this.scene=null,this.sim=null,this.mujoco=null,this.raf=0,this.winTimeMs=0,this.winBestMs=null,this.isRecord=!1,this.phoneTilt=new Il,this.grip=_M(),this.invertX=ff(cf),this.invertY=ff(hf),this.phoneTilt.grip=this.grip,this.phoneTilt.invertX=this.invertX,this.phoneTilt.invertY=this.invertY,this.phoneCentered=!1,this.phoneNeedsCenter=!0,this.phoneCenterStartedAt=0,this.imuAvailable=!1,this.imuFresh=!1,this.imuDemo=!1,this.lastImuAt=0,this.lastDemoSent=null,this.resizeObserver=null,this.boundFrame=this._frame.bind(this),this.boundKeyDown=this._onKeyDown.bind(this),this.boundKeyUp=this._onKeyUp.bind(this),this.boundBlur=this._onBlur.bind(this),this.boundVisibility=this._onVisibility.bind(this),this.boundResize=this._onResize.bind(this),this.eventsBound=!1}_createTimer(){return{accumulatedMs:0,startedAt:null,running:!1,start(e=performance.now()){this.startedAt===null&&(this.startedAt=e,this.running=!0)},pause(e=performance.now()){this.startedAt!==null&&(this.accumulatedMs+=Math.max(0,e-this.startedAt),this.startedAt=null),this.running=!1},reset(){this.accumulatedMs=0,this.startedAt=null,this.running=!1},value(e=performance.now()){return this.accumulatedMs+(this.startedAt!==null?Math.max(0,e-this.startedAt):0)}}}async init(){this.ready||(this.mujoco=await ou({locateFile:e=>new URL(`./${e}`,import.meta.url).href}),this.sim=new Ta(this.mujoco,this.level),this.scene=new Rl(this.canvas,this.level),this._bindEvents(),this.resetRun(),this.phase="ready",this.ready=!0,this._emitState(!0))}_bindEvents(){this.eventsBound||(this.eventsBound=!0,window.addEventListener("keydown",this.boundKeyDown),window.addEventListener("keyup",this.boundKeyUp),window.addEventListener("blur",this.boundBlur),window.addEventListener("resize",this.boundResize),document.addEventListener("visibilitychange",this.boundVisibility),"ResizeObserver"in window&&(this.resizeObserver=new ResizeObserver(()=>{this.scene?.resize()}),this.resizeObserver.observe(this.canvas)))}_blockedByInterface(){return!!document.body.classList.contains("drawer-open")}_onKeyDown(e){if(!(!this.ready||!this.active)&&!(e.ctrlKey||e.metaKey||e.altKey)&&!(this._blockedByInterface()||mM(e.target))){if(e.code==="KeyR"){if(e.repeat||this.phase==="boot")return;e.preventDefault(),this.restart();return}df.has(e.code)&&(this.paused||this.phase==="won"||this.phase==="boot"||this.phase!=="ready"&&this.phase!=="playing"||(this.keys.add(e.code),e.preventDefault()))}}_onKeyUp(e){this.keys.has(e.code)&&(this.keys.delete(e.code),df.has(e.code)&&e.preventDefault())}_onBlur(){this._clearKeys(),this._sendDemoDevice(0,0,!0)}_onVisibility(){document.hidden?(this._clearKeys(),this._sendDemoDevice(0,0,!0),this.phase==="playing"&&this.timer.running&&(this.timer.pause(),this.hiddenPaused=!0)):(this.lastFrame=performance.now(),this.accumulator=0,this.hiddenPaused&&(this.phase==="playing"&&!this.paused&&this.timer.start(),this.hiddenPaused=!1))}_onResize(){this.scene?.resize()}_clearKeys(){this.keys.clear()}keyboardAxes(){let e=this.keys.has("KeyA")||this.keys.has("ArrowLeft"),t=this.keys.has("KeyD")||this.keys.has("ArrowRight"),n=this.keys.has("KeyW")||this.keys.has("ArrowUp"),s=this.keys.has("KeyS")||this.keys.has("ArrowDown"),o=(t?1:0)-(e?1:0),l=(n?1:0)-(s?1:0),h=Math.hypot(o,l);return h>1&&(o/=h,l/=h),{x:o,y:l,magnitude:Math.min(1,h),active:h>0}}_sendDemoDevice(e,t,n=!1){if(!this.imuDemo)return;let s=vh(Number(e)||0,-1,1),o=vh(Number(t)||0,-1,1);!n&&this.lastDemoSent&&Math.abs(s-this.lastDemoSent.x)<.004&&Math.abs(o-this.lastDemoSent.y)<.004||(this.lastDemoSent={x:s,y:o},this.options.onDemoTilt?.(s,o))}_sendDemoTilt(e,t,n=!1){let s=_h(e,t,this.grip);this._sendDemoDevice(s.x,s.y,n)}_tryCenterPhone(e){let t=this.phoneTilt.window.filter(o=>e-o.t<=uf);if(t.length<8)return this.phoneCenterStartedAt||=e,!1;let n=this.phoneTilt.stabilityAngleDeg(uf,e);if(n===null||n>pM)return this.phoneCenterStartedAt||=e,!1;let s=yM(t.map(o=>o.g));return s?(this.phoneTilt.baseline=s,this.phoneTilt.holdReference=s,this.phoneTilt.filtered=s.slice(),this.phoneTilt.capture=null,this.phoneTilt.liftStart=null,this.phoneTilt.holdCenter=null,this.phoneCentered=!0,this.phoneNeedsCenter=!1,this.phoneCenterStartedAt=e,!0):!1}_emitState(e=!1){let t=performance.now();if(!e&&t-this.lastEmit<80)return;this.lastEmit=t;let n=this.sim?this.sim.getBallState():null;this.options.onState?.({ready:this.ready,active:this.active,paused:this.paused,phase:this.phase,mode:this.mode,timerMs:this.timer.value(t),timerText:Ll(this.timer.value(t)),bestMs:es(),bestText:es()===null?"\u2014":Ll(es()),winTimeMs:this.winTimeMs,winBestMs:this.winBestMs,isRecord:this.isRecord,ball:n,goal:this.level.goal,grip:this.grip,invertX:this.invertX,invertY:this.invertY,phoneCentered:this.phoneCentered,phoneNeedsCenter:this.phoneNeedsCenter,phoneDemo:this.imuDemo,imuAvailable:this.imuAvailable,imuFresh:this.imuFresh,level:{id:this.level.id,name:this.level.name}})}activate({fresh:e=!0}={}){return this.ready?(this.active=!0,this.paused=!1,this.hiddenPaused=!1,e&&this.resetRun(),this.lastFrame=performance.now(),this.accumulator=0,this.scene?.resize(),this.raf||(this.raf=window.requestAnimationFrame(this.boundFrame)),this._emitState(!0),!0):!1}deactivate(){this.active=!1,this._clearKeys(),this._sendDemoDevice(0,0,!0),this.raf&&(window.cancelAnimationFrame(this.raf),this.raf=0),this.timer.running&&this.timer.pause(),this._emitState(!0)}setPaused(e){let t=!!e;t!==this.paused&&(this.paused=t,t?(this._clearKeys(),this._sendDemoDevice(0,0,!0),this.phase==="playing"&&this.timer.running&&(this.timer.pause(),this.hiddenPaused=!0)):(this.lastFrame=performance.now(),this.accumulator=0,this.hiddenPaused&&(this.phase==="playing"&&!this.paused&&this.timer.start(),this.hiddenPaused=!1)),this._emitState(!0))}resetRun(){this._clearKeys(),this._sendDemoDevice(0,0,!0),this.timer.reset(),this.sim&&(this.sim.reset(),this.scene?.setBall(this.sim.getBallState()),this.scene?.setTilt(0,0),this.scene?.update(0,0)),this.tilt={x:0,y:0},this.accumulator=0,this.lastFrame=performance.now(),this.winTimeMs=0,this.winBestMs=null,this.isRecord=!1,this.phase="ready",this._emitState(!0)}restart(){this.resetRun()}setImuDemo(e){this.imuDemo=!!e,this.imuDemo||this._sendDemoDevice(0,0,!0)}pushImu(e,t=performance.now()){e&&(this.imuAvailable=!0,this.lastImuAt=t,this.phoneTilt.ingest(e,t))}clearImu(){this.imuAvailable=!1,this.imuFresh=!1,this.lastImuAt=0,this.phoneCentered=!1,this.phoneNeedsCenter=!0,this.phoneTilt.resetWindow(),this.mode="keyboard",this._sendDemoDevice(0,0,!0),this._emitState(!0)}setGrip(e){this.grip=gh(e),this.phoneTilt.grip=this.grip,vM(this.grip),this._emitState(!0)}setInvert(e,t){this.invertX=!!e,this.invertY=!!t,this.phoneTilt.invertX=this.invertX,this.phoneTilt.invertY=this.invertY,pf(cf,this.invertX),pf(hf,this.invertY),this._emitState(!0)}teleportBall(e,t){return!this.sim||this.phase!=="playing"?!1:(this.sim.teleportBall(Number(e),Number(t)),this.scene?.setBall(this.sim.getBallState()),!0)}placeBallAtGoal(){return this.teleportBall(this.level.goal.x,this.level.goal.y)}recenterPhone(){this.phoneCentered=!1,this.phoneNeedsCenter=!0,this.phoneCenterStartedAt=performance.now(),this.phoneTilt.baseline=null,this.phoneTilt.holdReference=null,this.phoneTilt.filtered=null,this.phoneTilt.window=[],this.imuDemo&&this._sendDemoDevice(0,0,!0),this._emitState(!0)}_finish(e){if(this.phase!=="playing")return;this.timer.pause(e);let t=this.timer.value(e),n=es(),s=n===null||t<n;s&&gM(t),this.winTimeMs=t,this.winBestMs=es()??t,this.isRecord=s,this.phase="won",this._clearKeys(),this._sendDemoDevice(0,0,!0),this.options.onWin?.({timeMs:t,bestMs:this.winBestMs,isRecord:s,timeText:Ll(t),bestText:Ll(this.winBestMs)}),this._emitState(!0)}_frame(e){if(!this.active){this.raf=0;return}if(this.raf=window.requestAnimationFrame(this.boundFrame),!this.ready||!this.sim||!this.scene)return;let t=(e-this.lastFrame)/1e3;this.lastFrame=e;let n=vh(Number.isFinite(t)?t:0,0,.12),s=document.hidden,o=this._blockedByInterface(),l=this.paused||o||this.hiddenPaused||s,h=this.keyboardAxes(),d=this.imuAvailable&&this.lastImuAt>0&&e-this.lastImuAt<=ln.staleMs;d!==this.imuFresh&&(this.imuFresh=d,d||(this.mode="keyboard",this.phoneCentered=!1,this.phoneNeedsCenter=!0,this.phoneTilt.resetWindow(),this._sendDemoDevice(0,0,!0))),d&&this.mode!=="phone"&&(this.mode="phone",this.phoneNeedsCenter=!0,this._sendDemoDevice(0,0,!0)),d||(this.mode="keyboard");let f={x:0,y:0,magnitude:0,active:!1};if(l)this.imuDemo&&this._sendDemoDevice(0,0,!0);else if(this.mode==="phone")if(!this.phoneCentered||this.phoneNeedsCenter)this.imuDemo&&this._sendDemoDevice(0,0,!0),this._tryCenterPhone(e),f={x:0,y:0,magnitude:0,active:!1};else{if(this.imuDemo){let g=_h(h.x,h.y,this.grip);this._sendDemoDevice(g.x,g.y)}f=this.phoneTilt.axes(e)}else this.imuDemo&&this._sendDemoDevice(0,0,!0),f=h;!l&&this.phase==="ready"&&(this.mode==="keyboard"||this.imuDemo?h.magnitude>.05:this.phoneCentered&&f.magnitude>.15)&&(this.phase="playing",this.timer.start(e),this._emitState(!0));let m=0,x=0;if(this.phase==="playing"&&!l){let g=this.mode==="phone"?uM:dM;m=-f.y*g,x=f.x*g}if(l)this.accumulator=0;else{let g=1-Math.exp(-n/fM);if(this.tilt.x+=(m-this.tilt.x)*g,this.tilt.y+=(x-this.tilt.y)*g,this.scene.setTilt(this.tilt.x,this.tilt.y),this.sim.setTilt(this.tilt.x,this.tilt.y),this.phase==="ready"||this.phase==="playing"){this.accumulator=Math.min(this.accumulator+n,.18);let y=0;for(;this.accumulator>=Aa&&y<16;)this.sim.tick(),this.accumulator-=Aa,y+=1;y===16&&(this.accumulator=0),this.phase==="playing"&&this.sim.isAtGoal()&&this._finish(e)}}this.sim&&this.scene.setBall(this.sim.getBallState()),this.scene.update(n,e/1e3),this.scene.render(),this._emitState()}getState(){let e=performance.now();return{ready:this.ready,active:this.active,paused:this.paused,phase:this.phase,mode:this.mode,timerMs:this.timer.value(e),bestMs:es(),winTimeMs:this.winTimeMs,winBestMs:this.winBestMs,isRecord:this.isRecord,ball:this.sim?this.sim.getBallState():null,goal:{...this.level.goal},grip:this.grip,invertX:this.invertX,invertY:this.invertY,phoneCentered:this.phoneCentered,phoneNeedsCenter:this.phoneNeedsCenter,phoneDemo:this.imuDemo,imuAvailable:this.imuAvailable,imuFresh:this.imuFresh}}};function pT(i,e={}){return new yh(i,e)}export{yh as EmbeddedMaze,lf as GRIP_MODES,pT as createEmbeddedMaze,Ll as formatTime};
//# sourceMappingURL=embedded.js.map
