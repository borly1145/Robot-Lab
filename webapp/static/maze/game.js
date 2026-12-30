var A0=(async function(i={}){var e,t=i,n=typeof window=="object",s=typeof WorkerGlobalScope<"u",o=typeof process=="object"&&process.versions?.node&&process.type!="renderer",l=!n&&!o&&!s;if(o){let{createRequire:r}=await import("module");var h=r(import.meta.url)}var d=[],f="./this.program",m=(r,a)=>{throw a},x=import.meta.url,g="";function y(r){return t.locateFile?t.locateFile(r,g):g+r}var w,P;if(o){if(!(typeof process=="object"&&process.versions?.node&&process.type!="renderer"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");var S=process.versions.node,v=S.split(".").slice(0,3);if(v=v[0]*1e4+v[1]*100+v[2].split("-")[0]*1,v<16e4)throw new Error("This emscripten-generated code requires node v16.0.0 (detected v"+S+")");var I=h("fs");x.startsWith("file:")&&(g=h("path").dirname(h("url").fileURLToPath(x))+"/"),P=a=>{a=Z(a)?new URL(a):a;var c=I.readFileSync(a);return T(Buffer.isBuffer(c)),c},w=async(a,c=!0)=>{a=Z(a)?new URL(a):a;var u=I.readFileSync(a,c?void 0:"utf8");return T(c?Buffer.isBuffer(u):typeof u=="string"),u},process.argv.length>1&&(f=process.argv[1].replace(/\\/g,"/")),d=process.argv.slice(2),m=(a,c)=>{throw process.exitCode=a,c}}else if(l){if(typeof process=="object"&&process.versions?.node&&process.type!="renderer"||typeof window=="object"||typeof WorkerGlobalScope<"u")throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)")}else if(n||s){try{g=new URL(".",x).href}catch{}if(!(typeof window=="object"||typeof WorkerGlobalScope<"u"))throw new Error("not compiled for this environment (did you build to HTML and try to run it not on the web, or set ENVIRONMENT to something - like node - and run it someplace else - like on the web?)");s&&(P=r=>{var a=new XMLHttpRequest;return a.open("GET",r,!1),a.responseType="arraybuffer",a.send(null),new Uint8Array(a.response)}),w=async r=>{if(Z(r))return new Promise((c,u)=>{var p=new XMLHttpRequest;p.open("GET",r,!0),p.responseType="arraybuffer",p.onload=()=>{if(p.status==200||p.status==0&&p.response){c(p.response);return}u(p.status)},p.onerror=u,p.send(null)});var a=await fetch(r,{credentials:"same-origin"});if(a.ok)return a.arrayBuffer();throw new Error(a.status+" : "+a.url)}}else throw new Error("environment detection error");var z=console.log.bind(console),D=console.error.bind(console);T(!l,"shell environment detected but not enabled at build time.  Add `shell` to `-sENVIRONMENT` to enable.");var O;typeof WebAssembly!="object"&&D("no native wasm support detected");var L=!1,M;function T(r,a){r||Ee("Assertion failed"+(a?": "+a:""))}var Z=r=>r.startsWith("file://");function H(){var r=Cc();T((r&3)==0),r==0&&(r+=4),ke[r>>2]=34821223,ke[r+4>>2]=2310721022,ke[0]=1668509029}function K(){if(!L){var r=Cc();r==0&&(r+=4);var a=ke[r>>2],c=ke[r+4>>2];(a!=34821223||c!=2310721022)&&Ee(`Stack overflow! Stack cookie has been overwritten at ${ye(r)}, expected hex dwords 0x89BACDFE and 0x2135467, but received ${ye(c)} ${ye(a)}`),ke[0]!=1668509029&&Ee("Runtime error: The application has corrupted its heap memory area (address zero)!")}}class U extends Error{}class q extends U{}class ie extends U{constructor(a){super(a),this.excPtr=a;let c=Fh(a);this.name=c[0],this.message=c[1]}}var se=!0;(()=>{var r=new Int16Array(1),a=new Int8Array(r.buffer);if(r[0]=25459,a[0]!==115||a[1]!==99)throw"Runtime error: expected the system to be little-endian! (Run with -sSUPPORT_BIG_ENDIAN to bypass)"})();function fe(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,set(){Ee(`Attempt to set \`Module.${r}\` after it has already been processed.  This can happen, for example, when code is injected via '--post-js' rather than '--pre-js'`)}})}function te(r){return()=>T(!1,`call to '${r}' via reference taken before Wasm module initialization`)}function ge(r){Object.getOwnPropertyDescriptor(t,r)&&Ee(`\`Module.${r}\` was supplied but \`${r}\` not included in INCOMING_MODULE_JS_API`)}function oe(r){return r==="FS_createPath"||r==="FS_createDataFile"||r==="FS_createPreloadedFile"||r==="FS_unlink"||r==="addRunDependency"||r==="FS_createLazyFile"||r==="FS_createDevice"||r==="removeRunDependency"}function _e(r,a){typeof globalThis<"u"&&!Object.getOwnPropertyDescriptor(globalThis,r)&&Object.defineProperty(globalThis,r,{configurable:!0,get(){a()}})}function Ue(r,a){_e(r,()=>{Pe(`\`${r}\` is not longer defined by emscripten. ${a}`)})}Ue("buffer","Please use HEAP8.buffer or wasmMemory.buffer"),Ue("asm","Please use wasmExports instead");function We(r){_e(r,()=>{var a=`\`${r}\` is a library symbol and not included by default; add it to your library.js __deps or to DEFAULT_LIBRARY_FUNCS_TO_INCLUDE on the command line`,c=r;c.startsWith("_")||(c="$"+r),a+=` (e.g. -sDEFAULT_LIBRARY_FUNCS_TO_INCLUDE='${c}')`,oe(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Pe(a)}),ft(r)}function ft(r){Object.getOwnPropertyDescriptor(t,r)||Object.defineProperty(t,r,{configurable:!0,get(){var a=`'${r}' was not exported. add it to EXPORTED_RUNTIME_METHODS (see the Emscripten FAQ)`;oe(r)&&(a+=". Alternatively, forcing filesystem support (-sFORCE_FILESYSTEM) can export this for you"),Ee(a)}})}var pe,Fe,ze,He,Te,Qe,Ft,ve,ke,kt,pt,Nt,$t,hn=!1;function zt(){var r=ze.buffer;He=new Int8Array(r),Qe=new Int16Array(r),Te=new Uint8Array(r),Ft=new Uint16Array(r),ve=new Int32Array(r),ke=new Uint32Array(r),kt=new Float32Array(r),pt=new Float64Array(r),Nt=new BigInt64Array(r),$t=new BigUint64Array(r)}T(typeof Int32Array<"u"&&typeof Float64Array<"u"&&Int32Array.prototype.subarray!=null&&Int32Array.prototype.set!=null,"JS engine does not provide full typed array support");function Fn(){if(t.preRun)for(typeof t.preRun=="function"&&(t.preRun=[t.preRun]);t.preRun.length;)B(t.preRun.shift());fe("preRun"),ce(Ve)}function an(){T(!hn),hn=!0,K(),!t.noFSInit&&!b.initialized&&b.init(),re.init(),gr.__wasm_call_ctors(),b.ignorePermissions=!1}function Tn(){if(K(),t.postRun)for(typeof t.postRun=="function"&&(t.postRun=[t.postRun]);t.postRun.length;)Ce(t.postRun.shift());fe("postRun"),ce(ue)}var en=0,dn=null,W={},tn=null;function Ut(r){en++,t.monitorRunDependencies?.(en),r?(T(!W[r]),W[r]=1,tn===null&&typeof setInterval<"u"&&(tn=setInterval(()=>{if(L){clearInterval(tn),tn=null;return}var a=!1;for(var c in W)a||(a=!0,D("still waiting on run dependencies:")),D(`dependency: ${c}`);a&&D("(end of list)")},1e4))):D("warning: run dependency added without ID")}function Dt(r){if(en--,t.monitorRunDependencies?.(en),r?(T(W[r]),delete W[r]):D("warning: run dependency removed without ID"),en==0&&(tn!==null&&(clearInterval(tn),tn=null),dn)){var a=dn;dn=null,a()}}function Ee(r){t.onAbort?.(r),r="Aborted("+r+")",D(r),L=!0;var a=new WebAssembly.RuntimeError(r);throw Fe?.(a),a}function wt(r,a){return(...c)=>{T(hn,`native function \`${r}\` called before runtime initialization`);var u=gr[r];return T(u,`exported native function \`${r}\` not found`),T(c.length<=a,`native function \`${r}\` called with ${c.length} args but expects ${a}`),u(...c)}}var Ke;function at(){return t.locateFile?y("mujoco.wasm"):new URL("mujoco.wasm",import.meta.url).href}function F(r){if(r==Ke&&O)return new Uint8Array(O);if(P)return P(r);throw"both async and sync fetching of the wasm failed"}async function R(r){if(!O)try{var a=await w(r);return new Uint8Array(a)}catch{}return F(r)}async function ne(r,a){try{var c=await R(r),u=await WebAssembly.instantiate(c,a);return u}catch(p){D(`failed to asynchronously prepare wasm: ${p}`),Z(Ke)&&D(`warning: Loading from a file URI (${Ke}) is not supported in most browsers. See https://emscripten.org/docs/getting_started/FAQ.html#how-do-i-run-a-local-webserver-for-testing-why-does-my-program-stall-in-downloading-or-preparing`),Ee(p)}}async function Me(r,a,c){if(!r&&typeof WebAssembly.instantiateStreaming=="function"&&!Z(a)&&!o)try{var u=fetch(a,{credentials:"same-origin"}),p=await WebAssembly.instantiateStreaming(u,c);return p}catch(_){D(`wasm streaming compile failed: ${_}`),D("falling back to ArrayBuffer instantiation")}return ne(a,c)}function me(){return{env:$h,wasi_snapshot_preview1:$h}}async function Ae(){function r(E,A){return gr=E.exports,ze=gr.memory,T(ze,"memory not found in wasm exports"),zt(),Ya=gr.__indirect_function_table,T(Ya,"table not found in wasm exports"),Pg(gr),Dt("wasm-instantiate"),gr}Ut("wasm-instantiate");var a=t;function c(E){return T(t===a,"the Module object should not be replaced during async compilation - perhaps the order of HTML elements is wrong?"),a=null,r(E.instance)}var u=me();if(t.instantiateWasm)return new Promise((E,A)=>{try{t.instantiateWasm(u,(N,$)=>{E(r(N,$))})}catch(N){D(`Module.instantiateWasm callback failed with error: ${N}`),A(N)}});Ke??=at();var p=await Me(O,Ke,u),_=c(p);return _}class Ie{name="ExitStatus";constructor(a){this.message=`Program terminated with exit(${a})`,this.status=a}}var ce=r=>{for(;r.length>0;)r.shift()(t)},ue=[],Ce=r=>ue.push(r),Ve=[],B=r=>Ve.push(r),le=!0,ye=r=>(T(typeof r=="number"),r>>>=0,"0x"+r.toString(16).padStart(8,"0")),Y=r=>zh(r),J=()=>Gh(),Pe=r=>{Pe.shown||={},Pe.shown[r]||(Pe.shown[r]=1,o&&(r="warning: "+r),D(r))},et=typeof TextDecoder<"u"?new TextDecoder:void 0,xe=(r,a=0,c=NaN)=>{for(var u=a+c,p=a;r[p]&&!(p>=u);)++p;if(p-a>16&&r.buffer&&et)return et.decode(r.subarray(a,p));for(var _="";a<p;){var E=r[a++];if(!(E&128)){_+=String.fromCharCode(E);continue}var A=r[a++]&63;if((E&224)==192){_+=String.fromCharCode((E&31)<<6|A);continue}var N=r[a++]&63;if((E&240)==224?E=(E&15)<<12|A<<6|N:((E&248)!=240&&Pe("Invalid UTF-8 leading byte "+ye(E)+" encountered when deserializing a UTF-8 string in wasm memory to a JS string!"),E=(E&7)<<18|A<<12|N<<6|r[a++]&63),E<65536)_+=String.fromCharCode(E);else{var $=E-65536;_+=String.fromCharCode(55296|$>>10,56320|$&1023)}}return _},nt=(r,a)=>(T(typeof r=="number",`UTF8ToString expects a number (got ${typeof r})`),r?xe(Te,r,a):""),Ye=(r,a,c,u)=>Ee(`Assertion failed: ${nt(r)}, at: `+[a?nt(a):"unknown filename",c,u?nt(u):"unknown function"]),Re=[],ct=0,Kt=r=>{var a=new Or(r);return a.get_caught()||(a.set_caught(!0),ct--),a.set_rethrown(!1),Re.push(a),eo(r),Xh(r)},Nn=()=>{if(!Re.length)return 0;var r=Re[Re.length-1];return eo(r.excPtr),r.excPtr},Xn=0,Rs=()=>{be(0,0),T(Re.length>0);var r=Re.pop();Pc(r.excPtr),Xn=0};class Or{constructor(a){this.excPtr=a,this.ptr=a-24}set_type(a){ke[this.ptr+4>>2]=a}get_type(){return ke[this.ptr+4>>2]}set_destructor(a){ke[this.ptr+8>>2]=a}get_destructor(){return ke[this.ptr+8>>2]}set_caught(a){a=a?1:0,He[this.ptr+12]=a}get_caught(){return He[this.ptr+12]!=0}set_rethrown(a){a=a?1:0,He[this.ptr+13]=a}get_rethrown(){return He[this.ptr+13]!=0}init(a,c){this.set_adjusted_ptr(0),this.set_type(a),this.set_destructor(c)}set_adjusted_ptr(a){ke[this.ptr+16>>2]=a}get_adjusted_ptr(){return ke[this.ptr+16>>2]}}var hr=r=>Bh(r),Br=r=>{var a=Xn?.excPtr;if(!a)return hr(0),0;var c=new Or(a);c.set_adjusted_ptr(a);var u=c.get_type();if(!u)return hr(0),a;for(var p of r){if(p===0||p===u)break;var _=c.ptr+16;if(Wh(p,u,_))return hr(p),a}return hr(u),a},Fi=()=>Br([]),Cs=r=>Br([r]),Ua=(r,a)=>Br([r,a]),Ps=()=>{var r=Re.pop();r||Ee("no exception to throw");var a=r.excPtr;throw r.get_rethrown()||(Re.push(r),r.set_rethrown(!0),r.set_caught(!1),ct++),Xn=new ie(a),Xn},kr=r=>{if(r){var a=new Or(r);Re.push(a),a.set_rethrown(!0),Ps()}},Oa=(r,a,c)=>{var u=new Or(r);throw u.init(a,c),Xn=new ie(r),ct++,Xn},Ba=()=>ct,dr=r=>{throw Xn||(Xn=new ie(r)),Xn},Pt={isAbs:r=>r.charAt(0)==="/",splitPath:r=>{var a=/^(\/?|)([\s\S]*?)((?:\.{1,2}|[^\/]+?|)(\.[^.\/]*|))(?:[\/]*)$/;return a.exec(r).slice(1)},normalizeArray:(r,a)=>{for(var c=0,u=r.length-1;u>=0;u--){var p=r[u];p==="."?r.splice(u,1):p===".."?(r.splice(u,1),c++):c&&(r.splice(u,1),c--)}if(a)for(;c;c--)r.unshift("..");return r},normalize:r=>{var a=Pt.isAbs(r),c=r.slice(-1)==="/";return r=Pt.normalizeArray(r.split("/").filter(u=>!!u),!a).join("/"),!r&&!a&&(r="."),r&&c&&(r+="/"),(a?"/":"")+r},dirname:r=>{var a=Pt.splitPath(r),c=a[0],u=a[1];return!c&&!u?".":(u&&(u=u.slice(0,-1)),c+u)},basename:r=>r&&r.match(/([^\/]+|\/)\/*$/)[1],join:(...r)=>Pt.normalize(r.join("/")),join2:(r,a)=>Pt.normalize(r+"/"+a)},ka=()=>{if(o){var r=h("crypto");return a=>r.randomFillSync(a)}return a=>crypto.getRandomValues(a)},Is=r=>{(Is=ka())(r)},Yi={resolve:(...r)=>{for(var a="",c=!1,u=r.length-1;u>=-1&&!c;u--){var p=u>=0?r[u]:b.cwd();if(typeof p!="string")throw new TypeError("Arguments to path.resolve must be strings");if(!p)return"";a=p+"/"+a,c=Pt.isAbs(p)}return a=Pt.normalizeArray(a.split("/").filter(_=>!!_),!c).join("/"),(c?"/":"")+a||"."},relative:(r,a)=>{r=Yi.resolve(r).slice(1),a=Yi.resolve(a).slice(1);function c($){for(var Q=0;Q<$.length&&$[Q]==="";Q++);for(var ae=$.length-1;ae>=0&&$[ae]==="";ae--);return Q>ae?[]:$.slice(Q,ae-Q+1)}for(var u=c(r.split("/")),p=c(a.split("/")),_=Math.min(u.length,p.length),E=_,A=0;A<_;A++)if(u[A]!==p[A]){E=A;break}for(var N=[],A=E;A<u.length;A++)N.push("..");return N=N.concat(p.slice(E)),N.join("/")}},Ls=[],Zi=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.charCodeAt(c);u<=127?a++:u<=2047?a+=2:u>=55296&&u<=57343?(a+=4,++c):a+=3}return a},Ds=(r,a,c,u)=>{if(T(typeof r=="string",`stringToUTF8Array expects a string (got ${typeof r})`),!(u>0))return 0;for(var p=c,_=c+u-1,E=0;E<r.length;++E){var A=r.codePointAt(E);if(A<=127){if(c>=_)break;a[c++]=A}else if(A<=2047){if(c+1>=_)break;a[c++]=192|A>>6,a[c++]=128|A&63}else if(A<=65535){if(c+2>=_)break;a[c++]=224|A>>12,a[c++]=128|A>>6&63,a[c++]=128|A&63}else{if(c+3>=_)break;A>1114111&&Pe("Invalid Unicode code point "+ye(A)+" encountered when serializing a JS string to a UTF-8 string in wasm memory! (Valid unicode code points should be in range 0-0x10FFFF)."),a[c++]=240|A>>18,a[c++]=128|A>>12&63,a[c++]=128|A>>6&63,a[c++]=128|A&63,E++}}return a[c]=0,c-p},C=(r,a,c)=>{var u=c>0?c:Zi(r)+1,p=new Array(u),_=Ds(r,p,0,p.length);return a&&(p.length=_),p},G=()=>{if(!Ls.length){var r=null;if(o){var a=256,c=Buffer.alloc(a),u=0,p=process.stdin.fd;try{u=I.readSync(p,c,0,a)}catch(_){if(_.toString().includes("EOF"))u=0;else throw _}u>0&&(r=c.slice(0,u).toString("utf-8"))}else typeof window<"u"&&typeof window.prompt=="function"&&(r=window.prompt("Input: "),r!==null&&(r+=`
`));if(!r)return null;Ls=C(r,!0)}return Ls.shift()},re={ttys:[],init(){},shutdown(){},register(r,a){re.ttys[r]={input:[],output:[],ops:a},b.registerDevice(r,re.stream_ops)},stream_ops:{open(r){var a=re.ttys[r.node.rdev];if(!a)throw new b.ErrnoError(43);r.tty=a,r.seekable=!1},close(r){r.tty.ops.fsync(r.tty)},fsync(r){r.tty.ops.fsync(r.tty)},read(r,a,c,u,p){if(!r.tty||!r.tty.ops.get_char)throw new b.ErrnoError(60);for(var _=0,E=0;E<u;E++){var A;try{A=r.tty.ops.get_char(r.tty)}catch{throw new b.ErrnoError(29)}if(A===void 0&&_===0)throw new b.ErrnoError(6);if(A==null)break;_++,a[c+E]=A}return _&&(r.node.atime=Date.now()),_},write(r,a,c,u,p){if(!r.tty||!r.tty.ops.put_char)throw new b.ErrnoError(60);try{for(var _=0;_<u;_++)r.tty.ops.put_char(r.tty,a[c+_])}catch{throw new b.ErrnoError(29)}return u&&(r.node.mtime=r.node.ctime=Date.now()),_}},default_tty_ops:{get_char(r){return G()},put_char(r,a){a===null||a===10?(z(xe(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(z(xe(r.output)),r.output=[])},ioctl_tcgets(r){return{c_iflag:25856,c_oflag:5,c_cflag:191,c_lflag:35387,c_cc:[3,28,127,21,4,0,1,0,17,19,26,0,18,15,23,22,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]}},ioctl_tcsets(r,a,c){return 0},ioctl_tiocgwinsz(r){return[24,80]}},default_tty1_ops:{put_char(r,a){a===null||a===10?(D(xe(r.output)),r.output=[]):a!=0&&r.output.push(a)},fsync(r){r.output?.length>0&&(D(xe(r.output)),r.output=[])}}},ee=r=>{Ee("internal error: mmapAlloc called but `emscripten_builtin_memalign` native symbol not exported")},V={ops_table:null,mount(r){return V.createNode(null,"/",16895,0)},createNode(r,a,c,u){if(b.isBlkdev(c)||b.isFIFO(c))throw new b.ErrnoError(63);V.ops_table||={dir:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr,lookup:V.node_ops.lookup,mknod:V.node_ops.mknod,rename:V.node_ops.rename,unlink:V.node_ops.unlink,rmdir:V.node_ops.rmdir,readdir:V.node_ops.readdir,symlink:V.node_ops.symlink},stream:{llseek:V.stream_ops.llseek}},file:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr},stream:{llseek:V.stream_ops.llseek,read:V.stream_ops.read,write:V.stream_ops.write,mmap:V.stream_ops.mmap,msync:V.stream_ops.msync}},link:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr,readlink:V.node_ops.readlink},stream:{}},chrdev:{node:{getattr:V.node_ops.getattr,setattr:V.node_ops.setattr},stream:b.chrdev_stream_ops}};var p=b.createNode(r,a,c,u);return b.isDir(p.mode)?(p.node_ops=V.ops_table.dir.node,p.stream_ops=V.ops_table.dir.stream,p.contents={}):b.isFile(p.mode)?(p.node_ops=V.ops_table.file.node,p.stream_ops=V.ops_table.file.stream,p.usedBytes=0,p.contents=null):b.isLink(p.mode)?(p.node_ops=V.ops_table.link.node,p.stream_ops=V.ops_table.link.stream):b.isChrdev(p.mode)&&(p.node_ops=V.ops_table.chrdev.node,p.stream_ops=V.ops_table.chrdev.stream),p.atime=p.mtime=p.ctime=Date.now(),r&&(r.contents[a]=p,r.atime=r.mtime=r.ctime=p.atime),p},getFileDataAsTypedArray(r){return r.contents?r.contents.subarray?r.contents.subarray(0,r.usedBytes):new Uint8Array(r.contents):new Uint8Array(0)},expandFileStorage(r,a){var c=r.contents?r.contents.length:0;if(!(c>=a)){var u=1024*1024;a=Math.max(a,c*(c<u?2:1.125)>>>0),c!=0&&(a=Math.max(a,256));var p=r.contents;r.contents=new Uint8Array(a),r.usedBytes>0&&r.contents.set(p.subarray(0,r.usedBytes),0)}},resizeFileStorage(r,a){if(r.usedBytes!=a)if(a==0)r.contents=null,r.usedBytes=0;else{var c=r.contents;r.contents=new Uint8Array(a),c&&r.contents.set(c.subarray(0,Math.min(a,r.usedBytes))),r.usedBytes=a}},node_ops:{getattr(r){var a={};return a.dev=b.isChrdev(r.mode)?r.id:1,a.ino=r.id,a.mode=r.mode,a.nlink=1,a.uid=0,a.gid=0,a.rdev=r.rdev,b.isDir(r.mode)?a.size=4096:b.isFile(r.mode)?a.size=r.usedBytes:b.isLink(r.mode)?a.size=r.link.length:a.size=0,a.atime=new Date(r.atime),a.mtime=new Date(r.mtime),a.ctime=new Date(r.ctime),a.blksize=4096,a.blocks=Math.ceil(a.size/a.blksize),a},setattr(r,a){for(let c of["mode","atime","mtime","ctime"])a[c]!=null&&(r[c]=a[c]);a.size!==void 0&&V.resizeFileStorage(r,a.size)},lookup(r,a){throw new b.ErrnoError(44)},mknod(r,a,c,u){return V.createNode(r,a,c,u)},rename(r,a,c){var u;try{u=b.lookupNode(a,c)}catch{}if(u){if(b.isDir(r.mode))for(var p in u.contents)throw new b.ErrnoError(55);b.hashRemoveNode(u)}delete r.parent.contents[r.name],a.contents[c]=r,r.name=c,a.ctime=a.mtime=r.parent.ctime=r.parent.mtime=Date.now()},unlink(r,a){delete r.contents[a],r.ctime=r.mtime=Date.now()},rmdir(r,a){var c=b.lookupNode(r,a);for(var u in c.contents)throw new b.ErrnoError(55);delete r.contents[a],r.ctime=r.mtime=Date.now()},readdir(r){return[".","..",...Object.keys(r.contents)]},symlink(r,a,c){var u=V.createNode(r,a,41471,0);return u.link=c,u},readlink(r){if(!b.isLink(r.mode))throw new b.ErrnoError(28);return r.link}},stream_ops:{read(r,a,c,u,p){var _=r.node.contents;if(p>=r.node.usedBytes)return 0;var E=Math.min(r.node.usedBytes-p,u);if(T(E>=0),E>8&&_.subarray)a.set(_.subarray(p,p+E),c);else for(var A=0;A<E;A++)a[c+A]=_[p+A];return E},write(r,a,c,u,p,_){if(T(!(a instanceof ArrayBuffer)),a.buffer===He.buffer&&(_=!1),!u)return 0;var E=r.node;if(E.mtime=E.ctime=Date.now(),a.subarray&&(!E.contents||E.contents.subarray)){if(_)return T(p===0,"canOwn must imply no weird position inside the file"),E.contents=a.subarray(c,c+u),E.usedBytes=u,u;if(E.usedBytes===0&&p===0)return E.contents=a.slice(c,c+u),E.usedBytes=u,u;if(p+u<=E.usedBytes)return E.contents.set(a.subarray(c,c+u),p),u}if(V.expandFileStorage(E,p+u),E.contents.subarray&&a.subarray)E.contents.set(a.subarray(c,c+u),p);else for(var A=0;A<u;A++)E.contents[p+A]=a[c+A];return E.usedBytes=Math.max(E.usedBytes,p+u),u},llseek(r,a,c){var u=a;if(c===1?u+=r.position:c===2&&b.isFile(r.node.mode)&&(u+=r.node.usedBytes),u<0)throw new b.ErrnoError(28);return u},mmap(r,a,c,u,p){if(!b.isFile(r.node.mode))throw new b.ErrnoError(43);var _,E,A=r.node.contents;if(!(p&2)&&A&&A.buffer===He.buffer)E=!1,_=A.byteOffset;else{if(E=!0,_=ee(a),!_)throw new b.ErrnoError(48);A&&((c>0||c+a<A.length)&&(A.subarray?A=A.subarray(c,c+a):A=Array.prototype.slice.call(A,c,c+a)),He.set(A,_))}return{ptr:_,allocated:E}},msync(r,a,c,u,p){return V.stream_ops.write(r,a,0,u,c,!1),0}}},Le=async r=>{var a=await w(r);return T(a,`Loading data file "${r}" failed (no arrayBuffer).`),new Uint8Array(a)},Xe=(...r)=>b.createDataFile(...r),De=r=>{for(var a=r;;){if(!W[r])return r;r=a+Math.random()}},Ne=[],Ze=(r,a,c,u)=>{typeof Browser<"u"&&Browser.init();var p=!1;return Ne.forEach(_=>{p||_.canHandle(a)&&(_.handle(r,a,c,u),p=!0)}),p},it=(r,a,c,u,p,_,E,A,N,$)=>{var Q=a?Yi.resolve(Pt.join2(r,a)):r,ae=De(`cp ${Q}`);function he(de){function Se(Je){$?.(),A||Xe(r,a,Je,u,p,N),_?.(),Dt(ae)}Ze(de,Q,Se,()=>{E?.(),Dt(ae)})||Se(de)}Ut(ae),typeof c=="string"?Le(c).then(he,E):he(c)},vt=r=>{var a={r:0,"r+":2,w:577,"w+":578,a:1089,"a+":1090},c=a[r];if(typeof c>"u")throw new Error(`Unknown file open mode: ${r}`);return c},$e=(r,a)=>{var c=0;return r&&(c|=365),a&&(c|=146),c},mt=r=>nt(Oh(r)),qt={EPERM:63,ENOENT:44,ESRCH:71,EINTR:27,EIO:29,ENXIO:60,E2BIG:1,ENOEXEC:45,EBADF:8,ECHILD:12,EAGAIN:6,EWOULDBLOCK:6,ENOMEM:48,EACCES:2,EFAULT:21,ENOTBLK:105,EBUSY:10,EEXIST:20,EXDEV:75,ENODEV:43,ENOTDIR:54,EISDIR:31,EINVAL:28,ENFILE:41,EMFILE:33,ENOTTY:59,ETXTBSY:74,EFBIG:22,ENOSPC:51,ESPIPE:70,EROFS:69,EMLINK:34,EPIPE:64,EDOM:18,ERANGE:68,ENOMSG:49,EIDRM:24,ECHRNG:106,EL2NSYNC:156,EL3HLT:107,EL3RST:108,ELNRNG:109,EUNATCH:110,ENOCSI:111,EL2HLT:112,EDEADLK:16,ENOLCK:46,EBADE:113,EBADR:114,EXFULL:115,ENOANO:104,EBADRQC:103,EBADSLT:102,EDEADLOCK:16,EBFONT:101,ENOSTR:100,ENODATA:116,ETIME:117,ENOSR:118,ENONET:119,ENOPKG:120,EREMOTE:121,ENOLINK:47,EADV:122,ESRMNT:123,ECOMM:124,EPROTO:65,EMULTIHOP:36,EDOTDOT:125,EBADMSG:9,ENOTUNIQ:126,EBADFD:127,EREMCHG:128,ELIBACC:129,ELIBBAD:130,ELIBSCN:131,ELIBMAX:132,ELIBEXEC:133,ENOSYS:52,ENOTEMPTY:55,ENAMETOOLONG:37,ELOOP:32,EOPNOTSUPP:138,EPFNOSUPPORT:139,ECONNRESET:15,ENOBUFS:42,EAFNOSUPPORT:5,EPROTOTYPE:67,ENOTSOCK:57,ENOPROTOOPT:50,ESHUTDOWN:140,ECONNREFUSED:14,EADDRINUSE:3,ECONNABORTED:13,ENETUNREACH:40,ENETDOWN:38,ETIMEDOUT:73,EHOSTDOWN:142,EHOSTUNREACH:23,EINPROGRESS:26,EALREADY:7,EDESTADDRREQ:17,EMSGSIZE:35,EPROTONOSUPPORT:66,ESOCKTNOSUPPORT:137,EADDRNOTAVAIL:4,ENETRESET:39,EISCONN:30,ENOTCONN:53,ETOOMANYREFS:141,EUSERS:136,EDQUOT:19,ESTALE:72,ENOTSUP:138,ENOMEDIUM:148,EILSEQ:25,EOVERFLOW:61,ECANCELED:11,ENOTRECOVERABLE:56,EOWNERDEAD:62,ESTRPIPE:135},b={root:null,mounts:[],devices:{},streams:[],nextInode:1,nameTable:null,currentPath:"/",initialized:!1,ignorePermissions:!0,filesystems:null,syncFSRequests:0,readFiles:{},ErrnoError:class extends Error{name="ErrnoError";constructor(r){super(hn?mt(r):""),this.errno=r;for(var a in qt)if(qt[a]===r){this.code=a;break}}},FSStream:class{shared={};get object(){return this.node}set object(r){this.node=r}get isRead(){return(this.flags&2097155)!==1}get isWrite(){return(this.flags&2097155)!==0}get isAppend(){return this.flags&1024}get flags(){return this.shared.flags}set flags(r){this.shared.flags=r}get position(){return this.shared.position}set position(r){this.shared.position=r}},FSNode:class{node_ops={};stream_ops={};readMode=365;writeMode=146;mounted=null;constructor(r,a,c,u){r||(r=this),this.parent=r,this.mount=r.mount,this.id=b.nextInode++,this.name=a,this.mode=c,this.rdev=u,this.atime=this.mtime=this.ctime=Date.now()}get read(){return(this.mode&this.readMode)===this.readMode}set read(r){r?this.mode|=this.readMode:this.mode&=~this.readMode}get write(){return(this.mode&this.writeMode)===this.writeMode}set write(r){r?this.mode|=this.writeMode:this.mode&=~this.writeMode}get isFolder(){return b.isDir(this.mode)}get isDevice(){return b.isChrdev(this.mode)}},lookupPath(r,a={}){if(!r)throw new b.ErrnoError(44);a.follow_mount??=!0,Pt.isAbs(r)||(r=b.cwd()+"/"+r);e:for(var c=0;c<40;c++){for(var u=r.split("/").filter($=>!!$),p=b.root,_="/",E=0;E<u.length;E++){var A=E===u.length-1;if(A&&a.parent)break;if(u[E]!=="."){if(u[E]===".."){if(_=Pt.dirname(_),b.isRoot(p)){r=_+"/"+u.slice(E+1).join("/");continue e}else p=p.parent;continue}_=Pt.join2(_,u[E]);try{p=b.lookupNode(p,u[E])}catch($){if($?.errno===44&&A&&a.noent_okay)return{path:_};throw $}if(b.isMountpoint(p)&&(!A||a.follow_mount)&&(p=p.mounted.root),b.isLink(p.mode)&&(!A||a.follow)){if(!p.node_ops.readlink)throw new b.ErrnoError(52);var N=p.node_ops.readlink(p);Pt.isAbs(N)||(N=Pt.dirname(_)+"/"+N),r=N+"/"+u.slice(E+1).join("/");continue e}}}return{path:_,node:p}}throw new b.ErrnoError(32)},getPath(r){for(var a;;){if(b.isRoot(r)){var c=r.mount.mountpoint;return a?c[c.length-1]!=="/"?`${c}/${a}`:c+a:c}a=a?`${r.name}/${a}`:r.name,r=r.parent}},hashName(r,a){for(var c=0,u=0;u<a.length;u++)c=(c<<5)-c+a.charCodeAt(u)|0;return(r+c>>>0)%b.nameTable.length},hashAddNode(r){var a=b.hashName(r.parent.id,r.name);r.name_next=b.nameTable[a],b.nameTable[a]=r},hashRemoveNode(r){var a=b.hashName(r.parent.id,r.name);if(b.nameTable[a]===r)b.nameTable[a]=r.name_next;else for(var c=b.nameTable[a];c;){if(c.name_next===r){c.name_next=r.name_next;break}c=c.name_next}},lookupNode(r,a){var c=b.mayLookup(r);if(c)throw new b.ErrnoError(c);for(var u=b.hashName(r.id,a),p=b.nameTable[u];p;p=p.name_next){var _=p.name;if(p.parent.id===r.id&&_===a)return p}return b.lookup(r,a)},createNode(r,a,c,u){T(typeof r=="object");var p=new b.FSNode(r,a,c,u);return b.hashAddNode(p),p},destroyNode(r){b.hashRemoveNode(r)},isRoot(r){return r===r.parent},isMountpoint(r){return!!r.mounted},isFile(r){return(r&61440)===32768},isDir(r){return(r&61440)===16384},isLink(r){return(r&61440)===40960},isChrdev(r){return(r&61440)===8192},isBlkdev(r){return(r&61440)===24576},isFIFO(r){return(r&61440)===4096},isSocket(r){return(r&49152)===49152},flagsToPermissionString(r){var a=["r","w","rw"][r&3];return r&512&&(a+="w"),a},nodePermissions(r,a){return b.ignorePermissions?0:a.includes("r")&&!(r.mode&292)||a.includes("w")&&!(r.mode&146)||a.includes("x")&&!(r.mode&73)?2:0},mayLookup(r){if(!b.isDir(r.mode))return 54;var a=b.nodePermissions(r,"x");return a||(r.node_ops.lookup?0:2)},mayCreate(r,a){if(!b.isDir(r.mode))return 54;try{var c=b.lookupNode(r,a);return 20}catch{}return b.nodePermissions(r,"wx")},mayDelete(r,a,c){var u;try{u=b.lookupNode(r,a)}catch(_){return _.errno}var p=b.nodePermissions(r,"wx");if(p)return p;if(c){if(!b.isDir(u.mode))return 54;if(b.isRoot(u)||b.getPath(u)===b.cwd())return 10}else if(b.isDir(u.mode))return 31;return 0},mayOpen(r,a){return r?b.isLink(r.mode)?32:b.isDir(r.mode)&&(b.flagsToPermissionString(a)!=="r"||a&576)?31:b.nodePermissions(r,b.flagsToPermissionString(a)):44},checkOpExists(r,a){if(!r)throw new b.ErrnoError(a);return r},MAX_OPEN_FDS:4096,nextfd(){for(var r=0;r<=b.MAX_OPEN_FDS;r++)if(!b.streams[r])return r;throw new b.ErrnoError(33)},getStreamChecked(r){var a=b.getStream(r);if(!a)throw new b.ErrnoError(8);return a},getStream:r=>b.streams[r],createStream(r,a=-1){return T(a>=-1),r=Object.assign(new b.FSStream,r),a==-1&&(a=b.nextfd()),r.fd=a,b.streams[a]=r,r},closeStream(r){b.streams[r]=null},dupStream(r,a=-1){var c=b.createStream(r,a);return c.stream_ops?.dup?.(c),c},doSetAttr(r,a,c){var u=r?.stream_ops.setattr,p=u?r:a;u??=a.node_ops.setattr,b.checkOpExists(u,63),u(p,c)},chrdev_stream_ops:{open(r){var a=b.getDevice(r.node.rdev);r.stream_ops=a.stream_ops,r.stream_ops.open?.(r)},llseek(){throw new b.ErrnoError(70)}},major:r=>r>>8,minor:r=>r&255,makedev:(r,a)=>r<<8|a,registerDevice(r,a){b.devices[r]={stream_ops:a}},getDevice:r=>b.devices[r],getMounts(r){for(var a=[],c=[r];c.length;){var u=c.pop();a.push(u),c.push(...u.mounts)}return a},syncfs(r,a){typeof r=="function"&&(a=r,r=!1),b.syncFSRequests++,b.syncFSRequests>1&&D(`warning: ${b.syncFSRequests} FS.syncfs operations in flight at once, probably just doing extra work`);var c=b.getMounts(b.root.mount),u=0;function p(E){return T(b.syncFSRequests>0),b.syncFSRequests--,a(E)}function _(E){if(E)return _.errored?void 0:(_.errored=!0,p(E));++u>=c.length&&p(null)}c.forEach(E=>{if(!E.type.syncfs)return _(null);E.type.syncfs(E,r,_)})},mount(r,a,c){if(typeof r=="string")throw r;var u=c==="/",p=!c,_;if(u&&b.root)throw new b.ErrnoError(10);if(!u&&!p){var E=b.lookupPath(c,{follow_mount:!1});if(c=E.path,_=E.node,b.isMountpoint(_))throw new b.ErrnoError(10);if(!b.isDir(_.mode))throw new b.ErrnoError(54)}var A={type:r,opts:a,mountpoint:c,mounts:[]},N=r.mount(A);return N.mount=A,A.root=N,u?b.root=N:_&&(_.mounted=A,_.mount&&_.mount.mounts.push(A)),N},unmount(r){var a=b.lookupPath(r,{follow_mount:!1});if(!b.isMountpoint(a.node))throw new b.ErrnoError(28);var c=a.node,u=c.mounted,p=b.getMounts(u);Object.keys(b.nameTable).forEach(E=>{for(var A=b.nameTable[E];A;){var N=A.name_next;p.includes(A.mount)&&b.destroyNode(A),A=N}}),c.mounted=null;var _=c.mount.mounts.indexOf(u);T(_!==-1),c.mount.mounts.splice(_,1)},lookup(r,a){return r.node_ops.lookup(r,a)},mknod(r,a,c){var u=b.lookupPath(r,{parent:!0}),p=u.node,_=Pt.basename(r);if(!_)throw new b.ErrnoError(28);if(_==="."||_==="..")throw new b.ErrnoError(20);var E=b.mayCreate(p,_);if(E)throw new b.ErrnoError(E);if(!p.node_ops.mknod)throw new b.ErrnoError(63);return p.node_ops.mknod(p,_,a,c)},statfs(r){return b.statfsNode(b.lookupPath(r,{follow:!0}).node)},statfsStream(r){return b.statfsNode(r.node)},statfsNode(r){var a={bsize:4096,frsize:4096,blocks:1e6,bfree:5e5,bavail:5e5,files:b.nextInode,ffree:b.nextInode-1,fsid:42,flags:2,namelen:255};return r.node_ops.statfs&&Object.assign(a,r.node_ops.statfs(r.mount.opts.root)),a},create(r,a=438){return a&=4095,a|=32768,b.mknod(r,a,0)},mkdir(r,a=511){return a&=1023,a|=16384,b.mknod(r,a,0)},mkdirTree(r,a){var c=r.split("/"),u="";for(var p of c)if(p){(u||Pt.isAbs(r))&&(u+="/"),u+=p;try{b.mkdir(u,a)}catch(_){if(_.errno!=20)throw _}}},mkdev(r,a,c){return typeof c>"u"&&(c=a,a=438),a|=8192,b.mknod(r,a,c)},symlink(r,a){if(!Yi.resolve(r))throw new b.ErrnoError(44);var c=b.lookupPath(a,{parent:!0}),u=c.node;if(!u)throw new b.ErrnoError(44);var p=Pt.basename(a),_=b.mayCreate(u,p);if(_)throw new b.ErrnoError(_);if(!u.node_ops.symlink)throw new b.ErrnoError(63);return u.node_ops.symlink(u,p,r)},rename(r,a){var c=Pt.dirname(r),u=Pt.dirname(a),p=Pt.basename(r),_=Pt.basename(a),E,A,N;if(E=b.lookupPath(r,{parent:!0}),A=E.node,E=b.lookupPath(a,{parent:!0}),N=E.node,!A||!N)throw new b.ErrnoError(44);if(A.mount!==N.mount)throw new b.ErrnoError(75);var $=b.lookupNode(A,p),Q=Yi.relative(r,u);if(Q.charAt(0)!==".")throw new b.ErrnoError(28);if(Q=Yi.relative(a,c),Q.charAt(0)!==".")throw new b.ErrnoError(55);var ae;try{ae=b.lookupNode(N,_)}catch{}if($!==ae){var he=b.isDir($.mode),de=b.mayDelete(A,p,he);if(de)throw new b.ErrnoError(de);if(de=ae?b.mayDelete(N,_,he):b.mayCreate(N,_),de)throw new b.ErrnoError(de);if(!A.node_ops.rename)throw new b.ErrnoError(63);if(b.isMountpoint($)||ae&&b.isMountpoint(ae))throw new b.ErrnoError(10);if(N!==A&&(de=b.nodePermissions(A,"w"),de))throw new b.ErrnoError(de);b.hashRemoveNode($);try{A.node_ops.rename($,N,_),$.parent=N}catch(Se){throw Se}finally{b.hashAddNode($)}}},rmdir(r){var a=b.lookupPath(r,{parent:!0}),c=a.node,u=Pt.basename(r),p=b.lookupNode(c,u),_=b.mayDelete(c,u,!0);if(_)throw new b.ErrnoError(_);if(!c.node_ops.rmdir)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.rmdir(c,u),b.destroyNode(p)},readdir(r){var a=b.lookupPath(r,{follow:!0}),c=a.node,u=b.checkOpExists(c.node_ops.readdir,54);return u(c)},unlink(r){var a=b.lookupPath(r,{parent:!0}),c=a.node;if(!c)throw new b.ErrnoError(44);var u=Pt.basename(r),p=b.lookupNode(c,u),_=b.mayDelete(c,u,!1);if(_)throw new b.ErrnoError(_);if(!c.node_ops.unlink)throw new b.ErrnoError(63);if(b.isMountpoint(p))throw new b.ErrnoError(10);c.node_ops.unlink(c,u),b.destroyNode(p)},readlink(r){var a=b.lookupPath(r),c=a.node;if(!c)throw new b.ErrnoError(44);if(!c.node_ops.readlink)throw new b.ErrnoError(28);return c.node_ops.readlink(c)},stat(r,a){var c=b.lookupPath(r,{follow:!a}),u=c.node,p=b.checkOpExists(u.node_ops.getattr,63);return p(u)},fstat(r){var a=b.getStreamChecked(r),c=a.node,u=a.stream_ops.getattr,p=u?a:c;return u??=c.node_ops.getattr,b.checkOpExists(u,63),u(p)},lstat(r){return b.stat(r,!0)},doChmod(r,a,c,u){b.doSetAttr(r,a,{mode:c&4095|a.mode&-4096,ctime:Date.now(),dontFollow:u})},chmod(r,a,c){var u;if(typeof r=="string"){var p=b.lookupPath(r,{follow:!c});u=p.node}else u=r;b.doChmod(null,u,a,c)},lchmod(r,a){b.chmod(r,a,!0)},fchmod(r,a){var c=b.getStreamChecked(r);b.doChmod(c,c.node,a,!1)},doChown(r,a,c){b.doSetAttr(r,a,{timestamp:Date.now(),dontFollow:c})},chown(r,a,c,u){var p;if(typeof r=="string"){var _=b.lookupPath(r,{follow:!u});p=_.node}else p=r;b.doChown(null,p,u)},lchown(r,a,c){b.chown(r,a,c,!0)},fchown(r,a,c){var u=b.getStreamChecked(r);b.doChown(u,u.node,!1)},doTruncate(r,a,c){if(b.isDir(a.mode))throw new b.ErrnoError(31);if(!b.isFile(a.mode))throw new b.ErrnoError(28);var u=b.nodePermissions(a,"w");if(u)throw new b.ErrnoError(u);b.doSetAttr(r,a,{size:c,timestamp:Date.now()})},truncate(r,a){if(a<0)throw new b.ErrnoError(28);var c;if(typeof r=="string"){var u=b.lookupPath(r,{follow:!0});c=u.node}else c=r;b.doTruncate(null,c,a)},ftruncate(r,a){var c=b.getStreamChecked(r);if(a<0||(c.flags&2097155)===0)throw new b.ErrnoError(28);b.doTruncate(c,c.node,a)},utime(r,a,c){var u=b.lookupPath(r,{follow:!0}),p=u.node,_=b.checkOpExists(p.node_ops.setattr,63);_(p,{atime:a,mtime:c})},open(r,a,c=438){if(r==="")throw new b.ErrnoError(44);a=typeof a=="string"?vt(a):a,a&64?c=c&4095|32768:c=0;var u,p;if(typeof r=="object")u=r;else{p=r.endsWith("/");var _=b.lookupPath(r,{follow:!(a&131072),noent_okay:!0});u=_.node,r=_.path}var E=!1;if(a&64)if(u){if(a&128)throw new b.ErrnoError(20)}else{if(p)throw new b.ErrnoError(31);u=b.mknod(r,c|511,0),E=!0}if(!u)throw new b.ErrnoError(44);if(b.isChrdev(u.mode)&&(a&=-513),a&65536&&!b.isDir(u.mode))throw new b.ErrnoError(54);if(!E){var A=b.mayOpen(u,a);if(A)throw new b.ErrnoError(A)}a&512&&!E&&b.truncate(u,0),a&=-131713;var N=b.createStream({node:u,path:b.getPath(u),flags:a,seekable:!0,position:0,stream_ops:u.stream_ops,ungotten:[],error:!1});return N.stream_ops.open&&N.stream_ops.open(N),E&&b.chmod(u,c&511),t.logReadFiles&&!(a&1)&&(r in b.readFiles||(b.readFiles[r]=1)),N},close(r){if(b.isClosed(r))throw new b.ErrnoError(8);r.getdents&&(r.getdents=null);try{r.stream_ops.close&&r.stream_ops.close(r)}catch(a){throw a}finally{b.closeStream(r.fd)}r.fd=null},isClosed(r){return r.fd===null},llseek(r,a,c){if(b.isClosed(r))throw new b.ErrnoError(8);if(!r.seekable||!r.stream_ops.llseek)throw new b.ErrnoError(70);if(c!=0&&c!=1&&c!=2)throw new b.ErrnoError(28);return r.position=r.stream_ops.llseek(r,a,c),r.ungotten=[],r.position},read(r,a,c,u,p){if(T(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===1)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.read)throw new b.ErrnoError(28);var _=typeof p<"u";if(!_)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var E=r.stream_ops.read(r,a,c,u,p);return _||(r.position+=E),E},write(r,a,c,u,p,_){if(T(c>=0),u<0||p<0)throw new b.ErrnoError(28);if(b.isClosed(r))throw new b.ErrnoError(8);if((r.flags&2097155)===0)throw new b.ErrnoError(8);if(b.isDir(r.node.mode))throw new b.ErrnoError(31);if(!r.stream_ops.write)throw new b.ErrnoError(28);r.seekable&&r.flags&1024&&b.llseek(r,0,2);var E=typeof p<"u";if(!E)p=r.position;else if(!r.seekable)throw new b.ErrnoError(70);var A=r.stream_ops.write(r,a,c,u,p,_);return E||(r.position+=A),A},mmap(r,a,c,u,p){if((u&2)!==0&&(p&2)===0&&(r.flags&2097155)!==2)throw new b.ErrnoError(2);if((r.flags&2097155)===1)throw new b.ErrnoError(2);if(!r.stream_ops.mmap)throw new b.ErrnoError(43);if(!a)throw new b.ErrnoError(28);return r.stream_ops.mmap(r,a,c,u,p)},msync(r,a,c,u,p){return T(c>=0),r.stream_ops.msync?r.stream_ops.msync(r,a,c,u,p):0},ioctl(r,a,c){if(!r.stream_ops.ioctl)throw new b.ErrnoError(59);return r.stream_ops.ioctl(r,a,c)},readFile(r,a={}){if(a.flags=a.flags||0,a.encoding=a.encoding||"binary",a.encoding!=="utf8"&&a.encoding!=="binary")throw new Error(`Invalid encoding type "${a.encoding}"`);var c=b.open(r,a.flags),u=b.stat(r),p=u.size,_=new Uint8Array(p);return b.read(c,_,0,p,0),a.encoding==="utf8"&&(_=xe(_)),b.close(c),_},writeFile(r,a,c={}){c.flags=c.flags||577;var u=b.open(r,c.flags,c.mode);if(typeof a=="string"&&(a=new Uint8Array(C(a,!0))),ArrayBuffer.isView(a))b.write(u,a,0,a.byteLength,void 0,c.canOwn);else throw new Error("Unsupported data type");b.close(u)},cwd:()=>b.currentPath,chdir(r){var a=b.lookupPath(r,{follow:!0});if(a.node===null)throw new b.ErrnoError(44);if(!b.isDir(a.node.mode))throw new b.ErrnoError(54);var c=b.nodePermissions(a.node,"x");if(c)throw new b.ErrnoError(c);b.currentPath=a.path},createDefaultDirectories(){b.mkdir("/tmp"),b.mkdir("/home"),b.mkdir("/home/web_user")},createDefaultDevices(){b.mkdir("/dev"),b.registerDevice(b.makedev(1,3),{read:()=>0,write:(u,p,_,E,A)=>E,llseek:()=>0}),b.mkdev("/dev/null",b.makedev(1,3)),re.register(b.makedev(5,0),re.default_tty_ops),re.register(b.makedev(6,0),re.default_tty1_ops),b.mkdev("/dev/tty",b.makedev(5,0)),b.mkdev("/dev/tty1",b.makedev(6,0));var r=new Uint8Array(1024),a=0,c=()=>(a===0&&(Is(r),a=r.byteLength),r[--a]);b.createDevice("/dev","random",c),b.createDevice("/dev","urandom",c),b.mkdir("/dev/shm"),b.mkdir("/dev/shm/tmp")},createSpecialDirectories(){b.mkdir("/proc");var r=b.mkdir("/proc/self");b.mkdir("/proc/self/fd"),b.mount({mount(){var a=b.createNode(r,"fd",16895,73);return a.stream_ops={llseek:V.stream_ops.llseek},a.node_ops={lookup(c,u){var p=+u,_=b.getStreamChecked(p),E={parent:null,mount:{mountpoint:"fake"},node_ops:{readlink:()=>_.path},id:p+1};return E.parent=E,E},readdir(){return Array.from(b.streams.entries()).filter(([c,u])=>u).map(([c,u])=>c.toString())}},a}},{},"/proc/self/fd")},createStandardStreams(r,a,c){r?b.createDevice("/dev","stdin",r):b.symlink("/dev/tty","/dev/stdin"),a?b.createDevice("/dev","stdout",null,a):b.symlink("/dev/tty","/dev/stdout"),c?b.createDevice("/dev","stderr",null,c):b.symlink("/dev/tty1","/dev/stderr");var u=b.open("/dev/stdin",0),p=b.open("/dev/stdout",1),_=b.open("/dev/stderr",1);T(u.fd===0,`invalid handle for stdin (${u.fd})`),T(p.fd===1,`invalid handle for stdout (${p.fd})`),T(_.fd===2,`invalid handle for stderr (${_.fd})`)},staticInit(){b.nameTable=new Array(4096),b.mount(V,{},"/"),b.createDefaultDirectories(),b.createDefaultDevices(),b.createSpecialDirectories(),b.filesystems={MEMFS:V}},init(r,a,c){T(!b.initialized,"FS.init was previously called. If you want to initialize later with custom parameters, remove any earlier calls (note that one is automatically added to the generated code)"),b.initialized=!0,r??=t.stdin,a??=t.stdout,c??=t.stderr,b.createStandardStreams(r,a,c)},quit(){b.initialized=!1,Rc(0);for(var r of b.streams)r&&b.close(r)},findObject(r,a){var c=b.analyzePath(r,a);return c.exists?c.object:null},analyzePath(r,a){try{var c=b.lookupPath(r,{follow:!a});r=c.path}catch{}var u={isRoot:!1,exists:!1,error:0,name:null,path:null,object:null,parentExists:!1,parentPath:null,parentObject:null};try{var c=b.lookupPath(r,{parent:!0});u.parentExists=!0,u.parentPath=c.path,u.parentObject=c.node,u.name=Pt.basename(r),c=b.lookupPath(r,{follow:!a}),u.exists=!0,u.path=c.path,u.object=c.node,u.name=c.node.name,u.isRoot=c.path==="/"}catch(p){u.error=p.errno}return u},createPath(r,a,c,u){r=typeof r=="string"?r:b.getPath(r);for(var p=a.split("/").reverse();p.length;){var _=p.pop();if(_){var E=Pt.join2(r,_);try{b.mkdir(E)}catch(A){if(A.errno!=20)throw A}r=E}}return E},createFile(r,a,c,u,p){var _=Pt.join2(typeof r=="string"?r:b.getPath(r),a),E=$e(u,p);return b.create(_,E)},createDataFile(r,a,c,u,p,_){var E=a;r&&(r=typeof r=="string"?r:b.getPath(r),E=a?Pt.join2(r,a):r);var A=$e(u,p),N=b.create(E,A);if(c){if(typeof c=="string"){for(var $=new Array(c.length),Q=0,ae=c.length;Q<ae;++Q)$[Q]=c.charCodeAt(Q);c=$}b.chmod(N,A|146);var he=b.open(N,577);b.write(he,c,0,c.length,0,_),b.close(he),b.chmod(N,A)}},createDevice(r,a,c,u){var p=Pt.join2(typeof r=="string"?r:b.getPath(r),a),_=$e(!!c,!!u);b.createDevice.major??=64;var E=b.makedev(b.createDevice.major++,0);return b.registerDevice(E,{open(A){A.seekable=!1},close(A){u?.buffer?.length&&u(10)},read(A,N,$,Q,ae){for(var he=0,de=0;de<Q;de++){var Se;try{Se=c()}catch{throw new b.ErrnoError(29)}if(Se===void 0&&he===0)throw new b.ErrnoError(6);if(Se==null)break;he++,N[$+de]=Se}return he&&(A.node.atime=Date.now()),he},write(A,N,$,Q,ae){for(var he=0;he<Q;he++)try{u(N[$+he])}catch{throw new b.ErrnoError(29)}return Q&&(A.node.mtime=A.node.ctime=Date.now()),he}}),b.mkdev(p,_,E)},forceLoadFile(r){if(r.isDevice||r.isFolder||r.link||r.contents)return!0;if(typeof XMLHttpRequest<"u")throw new Error("Lazy loading should have been performed (contents set) in createLazyFile, but it was not. Lazy loading only works in web workers. Use --embed-file or --preload-file in emcc on the main thread.");try{r.contents=P(r.url),r.usedBytes=r.contents.length}catch{throw new b.ErrnoError(29)}},createLazyFile(r,a,c,u,p){class _{lengthKnown=!1;chunks=[];get(de){if(!(de>this.length-1||de<0)){var Se=de%this.chunkSize,Je=de/this.chunkSize|0;return this.getter(Je)[Se]}}setDataGetter(de){this.getter=de}cacheLength(){var de=new XMLHttpRequest;if(de.open("HEAD",c,!1),de.send(null),!(de.status>=200&&de.status<300||de.status===304))throw new Error("Couldn't load "+c+". Status: "+de.status);var Se=Number(de.getResponseHeader("Content-length")),Je,dt=(Je=de.getResponseHeader("Accept-Ranges"))&&Je==="bytes",ht=(Je=de.getResponseHeader("Content-Encoding"))&&Je==="gzip",Ot=1024*1024;dt||(Ot=Se);var bt=(Qt,_n)=>{if(Qt>_n)throw new Error("invalid range ("+Qt+", "+_n+") or no bytes requested!");if(_n>Se-1)throw new Error("only "+Se+" bytes available! programmer error!");var It=new XMLHttpRequest;if(It.open("GET",c,!1),Se!==Ot&&It.setRequestHeader("Range","bytes="+Qt+"-"+_n),It.responseType="arraybuffer",It.overrideMimeType&&It.overrideMimeType("text/plain; charset=x-user-defined"),It.send(null),!(It.status>=200&&It.status<300||It.status===304))throw new Error("Couldn't load "+c+". Status: "+It.status);return It.response!==void 0?new Uint8Array(It.response||[]):C(It.responseText||"",!0)},mn=this;mn.setDataGetter(Qt=>{var _n=Qt*Ot,It=(Qt+1)*Ot-1;if(It=Math.min(It,Se-1),typeof mn.chunks[Qt]>"u"&&(mn.chunks[Qt]=bt(_n,It)),typeof mn.chunks[Qt]>"u")throw new Error("doXHR failed!");return mn.chunks[Qt]}),(ht||!Se)&&(Ot=Se=1,Se=this.getter(0).length,Ot=Se,z("LazyFiles on gzip forces download of the whole file when length is accessed")),this._length=Se,this._chunkSize=Ot,this.lengthKnown=!0}get length(){return this.lengthKnown||this.cacheLength(),this._length}get chunkSize(){return this.lengthKnown||this.cacheLength(),this._chunkSize}}if(typeof XMLHttpRequest<"u"){if(!s)throw"Cannot do synchronous binary XHRs outside webworkers in modern browsers. Use --embed-file or --preload-file in emcc";var E=new _,A={isDevice:!1,contents:E}}else var A={isDevice:!1,url:c};var N=b.createFile(r,a,A,u,p);A.contents?N.contents=A.contents:A.url&&(N.contents=null,N.url=A.url),Object.defineProperties(N,{usedBytes:{get:function(){return this.contents.length}}});var $={},Q=Object.keys(N.stream_ops);Q.forEach(he=>{var de=N.stream_ops[he];$[he]=(...Se)=>(b.forceLoadFile(N),de(...Se))});function ae(he,de,Se,Je,dt){var ht=he.node.contents;if(dt>=ht.length)return 0;var Ot=Math.min(ht.length-dt,Je);if(T(Ot>=0),ht.slice)for(var bt=0;bt<Ot;bt++)de[Se+bt]=ht[dt+bt];else for(var bt=0;bt<Ot;bt++)de[Se+bt]=ht.get(dt+bt);return Ot}return $.read=(he,de,Se,Je,dt)=>(b.forceLoadFile(N),ae(he,de,Se,Je,dt)),$.mmap=(he,de,Se,Je,dt)=>{b.forceLoadFile(N);var ht=ee(de);if(!ht)throw new b.ErrnoError(48);return ae(he,He,ht,de,Se),{ptr:ht,allocated:!0}},N.stream_ops=$,N},absolutePath(){Ee("FS.absolutePath has been removed; use PATH_FS.resolve instead")},createFolder(){Ee("FS.createFolder has been removed; use FS.mkdir instead")},createLink(){Ee("FS.createLink has been removed; use FS.symlink instead")},joinPath(){Ee("FS.joinPath has been removed; use PATH.join instead")},mmapAlloc(){Ee("FS.mmapAlloc has been replaced by the top level function mmapAlloc")},standardizePath(){Ee("FS.standardizePath has been removed; use PATH.normalize instead")}},tt={DEFAULT_POLLMASK:5,calculateAt(r,a,c){if(Pt.isAbs(a))return a;var u;if(r===-100)u=b.cwd();else{var p=tt.getStreamFromFD(r);u=p.path}if(a.length==0){if(!c)throw new b.ErrnoError(44);return u}return u+"/"+a},writeStat(r,a){ve[r>>2]=a.dev,ve[r+4>>2]=a.mode,ke[r+8>>2]=a.nlink,ve[r+12>>2]=a.uid,ve[r+16>>2]=a.gid,ve[r+20>>2]=a.rdev,Nt[r+24>>3]=BigInt(a.size),ve[r+32>>2]=4096,ve[r+36>>2]=a.blocks;var c=a.atime.getTime(),u=a.mtime.getTime(),p=a.ctime.getTime();return Nt[r+40>>3]=BigInt(Math.floor(c/1e3)),ke[r+48>>2]=c%1e3*1e3*1e3,Nt[r+56>>3]=BigInt(Math.floor(u/1e3)),ke[r+64>>2]=u%1e3*1e3*1e3,Nt[r+72>>3]=BigInt(Math.floor(p/1e3)),ke[r+80>>2]=p%1e3*1e3*1e3,Nt[r+88>>3]=BigInt(a.ino),0},writeStatFs(r,a){ve[r+4>>2]=a.bsize,ve[r+40>>2]=a.bsize,ve[r+8>>2]=a.blocks,ve[r+12>>2]=a.bfree,ve[r+16>>2]=a.bavail,ve[r+20>>2]=a.files,ve[r+24>>2]=a.ffree,ve[r+28>>2]=a.fsid,ve[r+44>>2]=a.flags,ve[r+36>>2]=a.namelen},doMsync(r,a,c,u,p){if(!b.isFile(a.node.mode))throw new b.ErrnoError(43);if(u&2)return 0;var _=Te.slice(r,r+c);b.msync(a,_,p,c,u)},getStreamFromFD(r){var a=b.getStreamChecked(r);return a},varargs:void 0,getStr(r){var a=nt(r);return a}};function fn(r,a,c){try{var u=tt.getStreamFromFD(r);if(T(!c),u.fd===a)return-28;if(a<0||a>=b.MAX_OPEN_FDS)return-8;var p=b.getStream(a);return p&&b.close(p),b.dupStream(u,a).fd}catch(_){if(typeof b>"u"||_.name!=="ErrnoError")throw _;return-_.errno}}var Ge=()=>{T(tt.varargs!=null);var r=ve[+tt.varargs>>2];return tt.varargs+=4,r},jt=Ge;function Et(r,a,c){tt.varargs=c;try{var u=tt.getStreamFromFD(r);switch(a){case 0:{var p=Ge();if(p<0)return-28;for(;b.streams[p];)p++;var _;return _=b.dupStream(u,p),_.fd}case 1:case 2:return 0;case 3:return u.flags;case 4:{var p=Ge();return u.flags|=p,0}case 12:{var p=jt(),E=0;return Qe[p+E>>1]=2,0}case 13:case 14:return 0}return-28}catch(A){if(typeof b>"u"||A.name!=="ErrnoError")throw A;return-A.errno}}function Ni(r,a){try{return tt.writeStat(a,b.fstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function pn(r,a,c){tt.varargs=c;try{var u=tt.getStreamFromFD(r);switch(a){case 21509:return u.tty?0:-59;case 21505:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcgets){var p=u.tty.ops.ioctl_tcgets(u),_=jt();ve[_>>2]=p.c_iflag||0,ve[_+4>>2]=p.c_oflag||0,ve[_+8>>2]=p.c_cflag||0,ve[_+12>>2]=p.c_lflag||0;for(var E=0;E<32;E++)He[_+E+17]=p.c_cc[E]||0;return 0}return 0}case 21510:case 21511:case 21512:return u.tty?0:-59;case 21506:case 21507:case 21508:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tcsets){for(var _=jt(),A=ve[_>>2],N=ve[_+4>>2],$=ve[_+8>>2],Q=ve[_+12>>2],ae=[],E=0;E<32;E++)ae.push(He[_+E+17]);return u.tty.ops.ioctl_tcsets(u.tty,a,{c_iflag:A,c_oflag:N,c_cflag:$,c_lflag:Q,c_cc:ae})}return 0}case 21519:{if(!u.tty)return-59;var _=jt();return ve[_>>2]=0,0}case 21520:return u.tty?-28:-59;case 21531:{var _=jt();return b.ioctl(u,a,_)}case 21523:{if(!u.tty)return-59;if(u.tty.ops.ioctl_tiocgwinsz){var he=u.tty.ops.ioctl_tiocgwinsz(u.tty),_=jt();Qe[_>>1]=he[0],Qe[_+2>>1]=he[1]}return 0}case 21524:return u.tty?0:-59;case 21515:return u.tty?0:-59;default:return-28}}catch(de){if(typeof b>"u"||de.name!=="ErrnoError")throw de;return-de.errno}}function zr(r,a){try{return r=tt.getStr(r),tt.writeStat(a,b.lstat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}function di(r,a,c,u){try{a=tt.getStr(a);var p=u&256,_=u&4096;return u=u&-6401,T(!u,`unknown flags in __syscall_newfstatat: ${u}`),a=tt.calculateAt(r,a,_),tt.writeStat(c,p?b.lstat(a):b.stat(a))}catch(E){if(typeof b>"u"||E.name!=="ErrnoError")throw E;return-E.errno}}function Ui(r,a,c,u){tt.varargs=u;try{a=tt.getStr(a),a=tt.calculateAt(r,a);var p=u?Ge():0;return b.open(a,c,p).fd}catch(_){if(typeof b>"u"||_.name!=="ErrnoError")throw _;return-_.errno}}function Mt(r,a){try{return r=tt.getStr(r),tt.writeStat(a,b.stat(r))}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return-c.errno}}var nn=()=>Ee("native code called abort()"),Ct=r=>{for(var a="";;){var c=Te[r++];if(!c)return a;a+=String.fromCharCode(c)}},Rt={},Ht={},An={},Ji=class extends Error{constructor(a){super(a),this.name="BindingError"}},xt=r=>{throw new Ji(r)};function Mp(r,a,c={}){var u=a.name;if(r||xt(`type "${u}" must have a positive integer typeid pointer`),Ht.hasOwnProperty(r)){if(c.ignoreDuplicateRegistrations)return;xt(`Cannot register type '${u}' twice`)}if(Ht[r]=a,delete An[r],Rt.hasOwnProperty(r)){var p=Rt[r];delete Rt[r],p.forEach(_=>_())}}function $n(r,a,c={}){if(a.argPackAdvance===void 0)throw new TypeError("registerType registeredInstance requires argPackAdvance");return Mp(r,a,c)}var lh=(r,a,c)=>{switch(a){case 1:return c?u=>He[u]:u=>Te[u];case 2:return c?u=>Qe[u>>1]:u=>Ft[u>>1];case 4:return c?u=>ve[u>>2]:u=>ke[u>>2];case 8:return c?u=>Nt[u>>3]:u=>$t[u>>3];default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},fr=r=>{if(r===null)return"null";var a=typeof r;return a==="object"||a==="array"||a==="function"?r.toString():""+r},ch=(r,a,c,u)=>{if(a<c||a>u)throw new TypeError(`Passing a number "${fr(a)}" from JS side to C/C++ side to an argument of type "${r}", which is outside the valid range [${c}, ${u}]!`)},bp=(r,a,c,u,p)=>{a=Ct(a);let _=u===0n,E=A=>A;if(_){let A=c*8;E=N=>BigInt.asUintN(A,N),p=E(p)}$n(r,{name:a,fromWireType:E,toWireType:(A,N)=>{if(typeof N=="number")N=BigInt(N);else if(typeof N!="bigint")throw new TypeError(`Cannot convert "${fr(N)}" to ${this.name}`);return ch(a,N,u,p),N},argPackAdvance:fi,readValueFromPointer:lh(a,c,!_),destructorFunction:null})},fi=8,wp=(r,a,c,u)=>{a=Ct(a),$n(r,{name:a,fromWireType:function(p){return!!p},toWireType:function(p,_){return _?c:u},argPackAdvance:fi,readValueFromPointer:function(p){return this.fromWireType(Te[p])},destructorFunction:null})},Ep=r=>({count:r.count,deleteScheduled:r.deleteScheduled,preservePointerOnDelete:r.preservePointerOnDelete,ptr:r.ptr,ptrType:r.ptrType,smartPtr:r.smartPtr,smartPtrType:r.smartPtrType}),_c=r=>{function a(c){return c.$$.ptrType.registeredClass.name}xt(a(r)+" instance already deleted")},vc=!1,uh=r=>{},Tp=r=>{r.smartPtr?r.smartPtrType.rawDestructor(r.smartPtr):r.ptrType.registeredClass.rawDestructor(r.ptr)},hh=r=>{r.count.value-=1;var a=r.count.value===0;a&&Tp(r)},dh=(r,a,c)=>{if(a===c)return r;if(c.baseClass===void 0)return null;var u=dh(r,a,c.baseClass);return u===null?null:c.downcast(u)},fh={},Ap={},Rp=(r,a)=>{for(a===void 0&&xt("ptr should not be undefined");r.baseClass;)a=r.upcast(a),r=r.baseClass;return a},Cp=(r,a)=>(a=Rp(r,a),Ap[a]),Pp=class extends Error{constructor(a){super(a),this.name="InternalError"}},za=r=>{throw new Pp(r)},Ha=(r,a)=>{(!a.ptrType||!a.ptr)&&za("makeClassHandle requires ptr and ptrType");var c=!!a.smartPtrType,u=!!a.smartPtr;return c!==u&&za("Both smartPtrType and smartPtr must be specified"),a.count={value:1},Fs(Object.create(r,{$$:{value:a,writable:!0}}))};function ph(r){var a=this.getPointee(r);if(!a)return this.destructor(r),null;var c=Cp(this.registeredClass,a);if(c!==void 0){if(c.$$.count.value===0)return c.$$.ptr=a,c.$$.smartPtr=r,c.clone();var u=c.clone();return this.destructor(r),u}function p(){return this.isSmartPointer?Ha(this.registeredClass.instancePrototype,{ptrType:this.pointeeType,ptr:a,smartPtrType:this,smartPtr:r}):Ha(this.registeredClass.instancePrototype,{ptrType:this,ptr:r})}var _=this.registeredClass.getActualType(a),E=fh[_];if(!E)return p.call(this);var A;this.isConst?A=E.constPointerType:A=E.pointerType;var N=dh(a,this.registeredClass,A.registeredClass);return N===null?p.call(this):this.isSmartPointer?Ha(A.registeredClass.instancePrototype,{ptrType:A,ptr:N,smartPtrType:this,smartPtr:r}):Ha(A.registeredClass.instancePrototype,{ptrType:A,ptr:N})}var Fs=r=>typeof FinalizationRegistry>"u"?(Fs=a=>a,r):(vc=new FinalizationRegistry(a=>{console.warn(a.leakWarning),hh(a.$$)}),Fs=a=>{var c=a.$$,u=!!c.smartPtr;if(u){var p={$$:c},_=c.ptrType.registeredClass,E=new Error(`Embind found a leaked C++ instance ${_.name} <${ye(c.ptr)}>.
We'll free it automatically in this case, but this functionality is not reliable across various environments.
Make sure to invoke .delete() manually once you're done with the instance instead.
Originally allocated`);"captureStackTrace"in Error&&Error.captureStackTrace(E,ph),p.leakWarning=E.stack.replace(/^Error: /,""),vc.register(a,p,a)}return a},uh=a=>vc.unregister(a),Fs(r)),Ga=[],Ip=()=>{for(;Ga.length;){var r=Ga.pop();r.$$.deleteScheduled=!1,r.delete()}},mh,Lp=()=>{let r=Va.prototype;Object.assign(r,{isAliasOf(c){if(!(this instanceof Va)||!(c instanceof Va))return!1;var u=this.$$.ptrType.registeredClass,p=this.$$.ptr;c.$$=c.$$;for(var _=c.$$.ptrType.registeredClass,E=c.$$.ptr;u.baseClass;)p=u.upcast(p),u=u.baseClass;for(;_.baseClass;)E=_.upcast(E),_=_.baseClass;return u===_&&p===E},clone(){if(this.$$.ptr||_c(this),this.$$.preservePointerOnDelete)return this.$$.count.value+=1,this;var c=Fs(Object.create(Object.getPrototypeOf(this),{$$:{value:Ep(this.$$)}}));return c.$$.count.value+=1,c.$$.deleteScheduled=!1,c},delete(){this.$$.ptr||_c(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&xt("Object already scheduled for deletion"),uh(this),hh(this.$$),this.$$.preservePointerOnDelete||(this.$$.smartPtr=void 0,this.$$.ptr=void 0)},isDeleted(){return!this.$$.ptr},deleteLater(){return this.$$.ptr||_c(this),this.$$.deleteScheduled&&!this.$$.preservePointerOnDelete&&xt("Object already scheduled for deletion"),Ga.push(this),Ga.length===1&&mh&&mh(Ip),this.$$.deleteScheduled=!0,this}});let a=Symbol.dispose;a&&(r[a]=r.delete)};function Va(){}var Wa=(r,a)=>Object.defineProperty(a,"name",{value:r}),yc=(r,a,c)=>{if(r[a].overloadTable===void 0){var u=r[a];r[a]=function(...p){return r[a].overloadTable.hasOwnProperty(p.length)||xt(`Function '${c}' called with an invalid number of arguments (${p.length}) - expects one of (${r[a].overloadTable})!`),r[a].overloadTable[p.length].apply(this,p)},r[a].overloadTable=[],r[a].overloadTable[u.argCount]=u}},xc=(r,a,c)=>{t.hasOwnProperty(r)?((c===void 0||t[r].overloadTable!==void 0&&t[r].overloadTable[c]!==void 0)&&xt(`Cannot register public name '${r}' twice`),yc(t,r,r),t[r].overloadTable.hasOwnProperty(c)&&xt(`Cannot register multiple overloads of a function with the same number of arguments (${c})!`),t[r].overloadTable[c]=a):(t[r]=a,t[r].argCount=c)},Dp=48,Fp=57,Np=r=>{T(typeof r=="string"),r=r.replace(/[^a-zA-Z0-9_]/g,"$");var a=r.charCodeAt(0);return a>=Dp&&a<=Fp?`_${r}`:r};function Up(r,a,c,u,p,_,E,A){this.name=r,this.constructor=a,this.instancePrototype=c,this.rawDestructor=u,this.baseClass=p,this.getActualType=_,this.upcast=E,this.downcast=A,this.pureVirtualFunctions=[]}var Xa=(r,a,c)=>{for(;a!==c;)a.upcast||xt(`Expected null or instance of ${c.name}, got an instance of ${a.name}`),r=a.upcast(r),a=a.baseClass;return r};function Op(r,a){if(a===null)return this.isReference&&xt(`null is not a valid ${this.name}`),0;a.$$||xt(`Cannot pass "${fr(a)}" as a ${this.name}`),a.$$.ptr||xt(`Cannot pass deleted object as a pointer of type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=Xa(a.$$.ptr,c,this.registeredClass);return u}function Bp(r,a){var c;if(a===null)return this.isReference&&xt(`null is not a valid ${this.name}`),this.isSmartPointer?(c=this.rawConstructor(),r!==null&&r.push(this.rawDestructor,c),c):0;(!a||!a.$$)&&xt(`Cannot pass "${fr(a)}" as a ${this.name}`),a.$$.ptr||xt(`Cannot pass deleted object as a pointer of type ${this.name}`),!this.isConst&&a.$$.ptrType.isConst&&xt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);var u=a.$$.ptrType.registeredClass;if(c=Xa(a.$$.ptr,u,this.registeredClass),this.isSmartPointer)switch(a.$$.smartPtr===void 0&&xt("Passing raw pointer to smart pointer is illegal"),this.sharingPolicy){case 0:a.$$.smartPtrType===this?c=a.$$.smartPtr:xt(`Cannot convert argument of type ${a.$$.smartPtrType?a.$$.smartPtrType.name:a.$$.ptrType.name} to parameter type ${this.name}`);break;case 1:c=a.$$.smartPtr;break;case 2:if(a.$$.smartPtrType===this)c=a.$$.smartPtr;else{var p=a.clone();c=this.rawShare(c,rn.toHandle(()=>p.delete())),r!==null&&r.push(this.rawDestructor,c)}break;default:xt("Unsupporting sharing policy")}return c}function kp(r,a){if(a===null)return this.isReference&&xt(`null is not a valid ${this.name}`),0;a.$$||xt(`Cannot pass "${fr(a)}" as a ${this.name}`),a.$$.ptr||xt(`Cannot pass deleted object as a pointer of type ${this.name}`),a.$$.ptrType.isConst&&xt(`Cannot convert argument of type ${a.$$.ptrType.name} to parameter type ${this.name}`);var c=a.$$.ptrType.registeredClass,u=Xa(a.$$.ptr,c,this.registeredClass);return u}function $a(r){return this.fromWireType(ke[r>>2])}var zp=()=>{Object.assign(qa.prototype,{getPointee(r){return this.rawGetPointee&&(r=this.rawGetPointee(r)),r},destructor(r){this.rawDestructor?.(r)},argPackAdvance:fi,readValueFromPointer:$a,fromWireType:ph})};function qa(r,a,c,u,p,_,E,A,N,$,Q){this.name=r,this.registeredClass=a,this.isReference=c,this.isConst=u,this.isSmartPointer=p,this.pointeeType=_,this.sharingPolicy=E,this.rawGetPointee=A,this.rawConstructor=N,this.rawShare=$,this.rawDestructor=Q,!p&&a.baseClass===void 0?u?(this.toWireType=Op,this.destructorFunction=null):(this.toWireType=kp,this.destructorFunction=null):this.toWireType=Bp}var gh=(r,a,c)=>{t.hasOwnProperty(r)||za("Replacing nonexistent public symbol"),t[r].overloadTable!==void 0&&c!==void 0?t[r].overloadTable[c]=a:(t[r]=a,t[r].argCount=c)},_h=[],Ya,we=r=>{var a=_h[r];return a||(_h[r]=a=Ya.get(r)),T(Ya.get(r)==a,"JavaScript-side Wasm function table mirror is out of date!"),a},pi=(r,a,c=!1)=>{T(!c,"Async bindings are only supported with JSPI."),r=Ct(r);function u(){var _=we(a);return _}var p=u();return typeof p!="function"&&xt(`unknown function pointer with signature ${r}: ${a}`),p};class Hp extends Error{}var vh=r=>{var a=Uh(r),c=Ct(a);return ni(a),c},pr=(r,a)=>{var c=[],u={};function p(_){if(!u[_]&&!Ht[_]){if(An[_]){An[_].forEach(p);return}c.push(_),u[_]=!0}}throw a.forEach(p),new Hp(`${r}: `+c.map(vh).join([", "]))},ti=(r,a,c)=>{r.forEach(A=>An[A]=a);function u(A){var N=c(A);N.length!==r.length&&za("Mismatched type converter count");for(var $=0;$<r.length;++$)$n(r[$],N[$])}var p=new Array(a.length),_=[],E=0;a.forEach((A,N)=>{Ht.hasOwnProperty(A)?p[N]=Ht[A]:(_.push(A),Rt.hasOwnProperty(A)||(Rt[A]=[]),Rt[A].push(()=>{p[N]=Ht[A],++E,E===_.length&&u(p)}))}),_.length===0&&u(p)},Gp=(r,a,c,u,p,_,E,A,N,$,Q,ae,he)=>{Q=Ct(Q),_=pi(p,_),A&&=pi(E,A),$&&=pi(N,$),he=pi(ae,he);var de=Np(Q);xc(de,function(){pr(`Cannot construct ${Q} due to unbound types`,[u])}),ti([r,a,c],u?[u]:[],Se=>{Se=Se[0];var Je,dt;u?(Je=Se.registeredClass,dt=Je.instancePrototype):dt=Va.prototype;var ht=Wa(Q,function(...It){if(Object.getPrototypeOf(this)!==Ot)throw new Ji(`Use 'new' to construct ${Q}`);if(bt.constructor_body===void 0)throw new Ji(`${Q} has no accessible constructor`);var gi=bt.constructor_body[It.length];if(gi===void 0)throw new Ji(`Tried to invoke ctor of ${Q} with invalid number of parameters (${It.length}) - expected (${Object.keys(bt.constructor_body).toString()}) parameters instead!`);return gi.apply(this,It)}),Ot=Object.create(dt,{constructor:{value:ht}});ht.prototype=Ot;var bt=new Up(Q,ht,Ot,he,Je,_,A,$);bt.baseClass&&(bt.baseClass.__derivedClasses??=[],bt.baseClass.__derivedClasses.push(bt));var mn=new qa(Q,bt,!0,!1,!1),Qt=new qa(Q+"*",bt,!1,!1,!1),_n=new qa(Q+" const*",bt,!1,!0,!1);return fh[r]={pointerType:Qt,constPointerType:_n},gh(de,ht),[mn,Qt,_n]})},Sc=r=>{for(;r.length;){var a=r.pop(),c=r.pop();c(a)}};function yh(r){for(var a=1;a<r.length;++a)if(r[a]!==null&&r[a].destructorFunction===void 0)return!0;return!1}function Vp(r,a,c,u,p){if(r<a||r>c){var _=a==c?a:`${a} to ${c}`;p(`function ${u} called with ${r} arguments, expected ${_}`)}}function Wp(r,a,c,u){var p=yh(r),_=r.length-2,E=[],A=["fn"];a&&A.push("thisWired");for(var N=0;N<_;++N)E.push(`arg${N}`),A.push(`arg${N}Wired`);E=E.join(","),A=A.join(",");var $=`return function (${E}) {
`;$+=`checkArgCount(arguments.length, minArgs, maxArgs, humanName, throwBindingError);
`,p&&($+=`var destructors = [];
`);var Q=p?"destructors":"null",ae=["humanName","throwBindingError","invoker","fn","runDestructors","retType","classParam"];a&&($+=`var thisWired = classParam['toWireType'](${Q}, this);
`);for(var N=0;N<_;++N)$+=`var arg${N}Wired = argType${N}['toWireType'](${Q}, arg${N});
`,ae.push(`argType${N}`);if($+=(c||u?"var rv = ":"")+`invoker(${A});
`,p)$+=`runDestructors(destructors);
`;else for(var N=a?1:2;N<r.length;++N){var he=N===1?"thisWired":"arg"+(N-2)+"Wired";r[N].destructorFunction!==null&&($+=`${he}_dtor(${he});
`,ae.push(`${he}_dtor`))}return c&&($+=`var ret = retType['fromWireType'](rv);
return ret;
`),$+=`}
`,ae.push("checkArgCount","minArgs","maxArgs"),$=`if (arguments.length !== ${ae.length}){ throw new Error(humanName + "Expected ${ae.length} closure arguments " + arguments.length + " given."); }
${$}`,[ae,$]}function Xp(r){for(var a=r.length-2,c=r.length-1;c>=2&&r[c].optional;--c)a--;return a}function Za(r,a,c,u,p,_){var E=a.length;E<2&&xt("argTypes array size mismatch! Must at least get return value and 'this' types!"),T(!_,"Async bindings are only supported with JSPI.");for(var A=a[1]!==null&&c!==null,N=yh(a),$=a[0].name!=="void",Q=E-2,ae=Xp(a),he=[r,xt,u,p,Sc,a[0],a[1]],de=0;de<E-2;++de)he.push(a[de+2]);if(!N)for(var de=A?1:2;de<a.length;++de)a[de].destructorFunction!==null&&he.push(a[de].destructorFunction);he.push(Vp,ae,Q);let[Se,Je]=Wp(a,A,$,_);var dt=new Function(...Se,Je)(...he);return Wa(r,dt)}var Ja=(r,a)=>{for(var c=[],u=0;u<r;u++)c.push(ke[a+u*4>>2]);return c},Mc=r=>{r=r.trim();let a=r.indexOf("(");return a===-1?r:(T(r.endsWith(")"),"Parentheses for argument names should match."),r.slice(0,a))},$p=(r,a,c,u,p,_,E,A,N)=>{var $=Ja(c,u);a=Ct(a),a=Mc(a),_=pi(p,_,A),ti([],[r],Q=>{Q=Q[0];var ae=`${Q.name}.${a}`;function he(){pr(`Cannot call ${ae} due to unbound types`,$)}a.startsWith("@@")&&(a=Symbol[a.substring(2)]);var de=Q.registeredClass.constructor;return de[a]===void 0?(he.argCount=c-1,de[a]=he):(yc(de,a,ae),de[a].overloadTable[c-1]=he),ti([],$,Se=>{var Je=[Se[0],null].concat(Se.slice(1)),dt=Za(ae,Je,null,_,E,A);if(de[a].overloadTable===void 0?(dt.argCount=c-1,de[a]=dt):de[a].overloadTable[c-1]=dt,Q.registeredClass.__derivedClasses)for(let ht of Q.registeredClass.__derivedClasses)ht.constructor.hasOwnProperty(a)||(ht.constructor[a]=dt);return[]}),[]})},qp=(r,a,c,u,p,_)=>{T(a>0);var E=Ja(a,c);p=pi(u,p),ti([],[r],A=>{A=A[0];var N=`constructor ${A.name}`;if(A.registeredClass.constructor_body===void 0&&(A.registeredClass.constructor_body=[]),A.registeredClass.constructor_body[a-1]!==void 0)throw new Ji(`Cannot register multiple constructors with identical number of parameters (${a-1}) for class '${A.name}'! Overload resolution is currently only performed using the parameter count, not actual type info!`);return A.registeredClass.constructor_body[a-1]=()=>{pr(`Cannot construct ${A.name} due to unbound types`,E)},ti([],E,$=>($.splice(1,0,null),A.registeredClass.constructor_body[a-1]=Za(N,$,null,p,_),[])),[]})},Yp=(r,a,c,u,p,_,E,A,N,$)=>{var Q=Ja(c,u);a=Ct(a),a=Mc(a),_=pi(p,_,N),ti([],[r],ae=>{ae=ae[0];var he=`${ae.name}.${a}`;a.startsWith("@@")&&(a=Symbol[a.substring(2)]),A&&ae.registeredClass.pureVirtualFunctions.push(a);function de(){pr(`Cannot call ${he} due to unbound types`,Q)}var Se=ae.registeredClass.instancePrototype,Je=Se[a];return Je===void 0||Je.overloadTable===void 0&&Je.className!==ae.name&&Je.argCount===c-2?(de.argCount=c-2,de.className=ae.name,Se[a]=de):(yc(Se,a,he),Se[a].overloadTable[c-2]=de),ti([],Q,dt=>{var ht=Za(he,dt,ae,_,E,N);return Se[a].overloadTable===void 0?(ht.argCount=c-2,Se[a]=ht):Se[a].overloadTable[c-2]=ht,[]}),[]})},xh=(r,a,c)=>(r instanceof Object||xt(`${c} with invalid "this": ${r}`),r instanceof a.registeredClass.constructor||xt(`${c} incompatible with "this" of type ${r.constructor.name}`),r.$$.ptr||xt(`cannot call emscripten binding method ${c} on deleted object`),Xa(r.$$.ptr,r.$$.ptrType.registeredClass,a.registeredClass)),Zp=(r,a,c,u,p,_,E,A,N,$)=>{a=Ct(a),p=pi(u,p),ti([],[r],Q=>{Q=Q[0];var ae=`${Q.name}.${a}`,he={get(){pr(`Cannot access ${ae} due to unbound types`,[c,E])},enumerable:!0,configurable:!0};return N?he.set=()=>pr(`Cannot access ${ae} due to unbound types`,[c,E]):he.set=de=>xt(ae+" is a read-only property"),Object.defineProperty(Q.registeredClass.instancePrototype,a,he),ti([],N?[c,E]:[c],de=>{var Se=de[0],Je={get(){var ht=xh(this,Q,ae+" getter");return Se.fromWireType(p(_,ht))},enumerable:!0};if(N){N=pi(A,N);var dt=de[1];Je.set=function(ht){var Ot=xh(this,Q,ae+" setter"),bt=[];N($,Ot,dt.toWireType(bt,ht)),Sc(bt)}}return Object.defineProperty(Q.registeredClass.instancePrototype,a,Je),[]}),[]})},Jp=(r,a,c)=>{r=Ct(r),ti([],[a],u=>(u=u[0],t[r]=u.fromWireType(c),[]))},Sh=[],mi=[0,1,,1,null,1,!0,1,!1,1],bc=r=>{r>9&&--mi[r+1]===0&&(T(mi[r]!==void 0,"Decref for unallocated handle."),mi[r]=void 0,Sh.push(r))},rn={toValue:r=>(r||xt(`Cannot use deleted val. handle = ${r}`),T(r===2||mi[r]!==void 0&&r%2===0,`invalid handle: ${r}`),mi[r]),toHandle:r=>{switch(r){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:{let a=Sh.pop()||mi.length;return mi[a]=r,mi[a+1]=1,a}}}},Mh={name:"emscripten::val",fromWireType:r=>{var a=rn.toValue(r);return bc(r),a},toWireType:(r,a)=>rn.toHandle(a),argPackAdvance:fi,readValueFromPointer:$a,destructorFunction:null},bh=r=>$n(r,Mh),Kp=(r,a,c)=>{switch(a){case 1:return c?function(u){return this.fromWireType(He[u])}:function(u){return this.fromWireType(Te[u])};case 2:return c?function(u){return this.fromWireType(Qe[u>>1])}:function(u){return this.fromWireType(Ft[u>>1])};case 4:return c?function(u){return this.fromWireType(ve[u>>2])}:function(u){return this.fromWireType(ke[u>>2])};default:throw new TypeError(`invalid integer width (${a}): ${r}`)}},jp=(r,a,c,u)=>{a=Ct(a);function p(){}p.values={},$n(r,{name:a,constructor:p,fromWireType:function(_){return this.constructor.values[_]},toWireType:(_,E)=>E.value,argPackAdvance:fi,readValueFromPointer:Kp(a,c,u),destructorFunction:null}),xc(a,p)},Ns=(r,a)=>{var c=Ht[r];return c===void 0&&xt(`${a} has unknown type ${vh(r)}`),c},Qp=(r,a,c)=>{var u=Ns(r,"enum");a=Ct(a);var p=u.constructor,_=Object.create(u.constructor.prototype,{value:{value:c},constructor:{value:Wa(`${u.name}_${a}`,function(){})}});p.values[c]=_,p[a]=_},em=(r,a)=>{switch(a){case 4:return function(c){return this.fromWireType(kt[c>>2])};case 8:return function(c){return this.fromWireType(pt[c>>3])};default:throw new TypeError(`invalid float width (${a}): ${r}`)}},tm=(r,a,c)=>{a=Ct(a),$n(r,{name:a,fromWireType:u=>u,toWireType:(u,p)=>{if(typeof p!="number"&&typeof p!="boolean")throw new TypeError(`Cannot convert ${fr(p)} to ${this.name}`);return p},argPackAdvance:fi,readValueFromPointer:em(a,c),destructorFunction:null})},nm=(r,a,c,u,p,_,E,A)=>{var N=Ja(a,c);r=Ct(r),r=Mc(r),p=pi(u,p,E),xc(r,function(){pr(`Cannot call ${r} due to unbound types`,N)},a-1),ti([],N,$=>{var Q=[$[0],null].concat($.slice(1));return gh(r,Za(r,Q,null,p,_,E),a-1),[]})},im=(r,a,c,u,p)=>{a=Ct(a);let _=u===0,E=N=>N;if(_){var A=32-8*c;E=N=>N<<A>>>A,p=E(p)}$n(r,{name:a,fromWireType:E,toWireType:(N,$)=>{if(typeof $!="number"&&typeof $!="boolean")throw new TypeError(`Cannot convert "${fr($)}" to ${a}`);return ch(a,$,u,p),$},argPackAdvance:fi,readValueFromPointer:lh(a,c,u!==0),destructorFunction:null})},rm=(r,a,c)=>{var u=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array],p=u[a];function _(E){var A=ke[E>>2],N=ke[E+4>>2];return new p(He.buffer,N,A)}c=Ct(c),$n(r,{name:c,fromWireType:_,argPackAdvance:fi,readValueFromPointer:_},{ignoreDuplicateRegistrations:!0})},sm=Object.assign({optional:!0},Mh),am=(r,a)=>{$n(r,sm)},mr=(r,a,c)=>(T(typeof c=="number","stringToUTF8(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),Ds(r,Te,a,c)),om=(r,a)=>{a=Ct(a);var c=!0;$n(r,{name:a,fromWireType(u){var p=ke[u>>2],_=u+4,E;if(c)for(var A=_,N=0;N<=p;++N){var $=_+N;if(N==p||Te[$]==0){var Q=$-A,ae=nt(A,Q);E===void 0?E=ae:(E+="\0",E+=ae),A=$+1}}else{for(var he=new Array(p),N=0;N<p;++N)he[N]=String.fromCharCode(Te[_+N]);E=he.join("")}return ni(u),E},toWireType(u,p){p instanceof ArrayBuffer&&(p=new Uint8Array(p));var _,E=typeof p=="string";E||ArrayBuffer.isView(p)&&p.BYTES_PER_ELEMENT==1||xt("Cannot pass non-string to std::string"),c&&E?_=Zi(p):_=p.length;var A=Ac(4+_+1),N=A+4;if(ke[A>>2]=_,E)if(c)mr(p,N,_+1);else for(var $=0;$<_;++$){var Q=p.charCodeAt($);Q>255&&(ni(A),xt("String has UTF-16 code units that do not fit in 8 bits")),Te[N+$]=Q}else Te.set(p,N);return u!==null&&u.push(ni,A),A},argPackAdvance:fi,readValueFromPointer:$a,destructorFunction(u){ni(u)}})},wh=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,lm=(r,a)=>{T(r%2==0,"Pointer passed to UTF16ToString must be aligned to two bytes!");for(var c=r>>1,u=c+a/2,p=c;!(p>=u)&&Ft[p];)++p;if(p-c>16&&wh)return wh.decode(Ft.subarray(c,p));for(var _="",E=c;!(E>=u);++E){var A=Ft[E];if(A==0)break;_+=String.fromCharCode(A)}return _},cm=(r,a,c)=>{if(T(a%2==0,"Pointer passed to stringToUTF16 must be aligned to two bytes!"),T(typeof c=="number","stringToUTF16(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<2)return 0;c-=2;for(var u=a,p=c<r.length*2?c/2:r.length,_=0;_<p;++_){var E=r.charCodeAt(_);Qe[a>>1]=E,a+=2}return Qe[a>>1]=0,a-u},um=r=>r.length*2,hm=(r,a)=>{T(r%4==0,"Pointer passed to UTF32ToString must be aligned to four bytes!");for(var c="",u=0;!(u>=a/4);u++){var p=ve[r+u*4>>2];if(!p)break;c+=String.fromCodePoint(p)}return c},dm=(r,a,c)=>{if(T(a%4==0,"Pointer passed to stringToUTF32 must be aligned to four bytes!"),T(typeof c=="number","stringToUTF32(str, outPtr, maxBytesToWrite) is missing the third parameter that specifies the length of the output buffer!"),c??=2147483647,c<4)return 0;for(var u=a,p=u+c-4,_=0;_<r.length;++_){var E=r.codePointAt(_);if(E>65535&&_++,ve[a>>2]=E,a+=4,a+4>p)break}return ve[a>>2]=0,a-u},fm=r=>{for(var a=0,c=0;c<r.length;++c){var u=r.codePointAt(c);u>65535&&c++,a+=4}return a},pm=(r,a,c)=>{c=Ct(c);var u,p,_,E;a===2?(u=lm,p=cm,E=um,_=A=>Ft[A>>1]):a===4&&(u=hm,p=dm,E=fm,_=A=>ke[A>>2]),$n(r,{name:c,fromWireType:A=>{for(var N=ke[A>>2],$,Q=A+4,ae=0;ae<=N;++ae){var he=A+4+ae*a;if(ae==N||_(he)==0){var de=he-Q,Se=u(Q,de);$===void 0?$=Se:($+="\0",$+=Se),Q=he+a}}return ni(A),$},toWireType:(A,N)=>{typeof N!="string"&&xt(`Cannot pass non-string to C++ string type ${c}`);var $=E(N),Q=Ac(4+$+a);return ke[Q>>2]=$/a,p(N,Q+4,$+a),A!==null&&A.push(ni,Q),Q},argPackAdvance:fi,readValueFromPointer:$a,destructorFunction(A){ni(A)}})},mm=(r,a)=>{bh(r)},gm=(r,a)=>{a=Ct(a),$n(r,{isVoid:!0,name:a,argPackAdvance:0,fromWireType:()=>{},toWireType:(c,u)=>{}})},_m=()=>{throw new q},Eh=(r,a,c)=>{var u=[],p=r.toWireType(u,c);return u.length&&(ke[a>>2]=rn.toHandle(u)),p},vm=(r,a,c)=>(r=rn.toValue(r),a=Ns(a,"emval::as"),Eh(a,c,r)),ym=(r,a)=>(r=rn.toValue(r),a=Ns(a,"emval::as"),a.toWireType(null,r)),Ka=[],xm=(r,a,c,u)=>(r=Ka[r],a=rn.toValue(a),r(null,a,c,u)),Sm={},wc=r=>{var a=Sm[r];return a===void 0?Ct(r):a},Mm=(r,a,c,u,p)=>(r=Ka[r],a=rn.toValue(a),c=wc(c),r(a,a[c],u,p)),Th=()=>globalThis,bm=r=>r===0?rn.toHandle(Th()):(r=wc(r),rn.toHandle(Th()[r])),wm=r=>{var a=Ka.length;return Ka.push(r),a},Em=(r,a)=>{for(var c=new Array(r),u=0;u<r;++u)c[u]=Ns(ke[a+u*4>>2],`parameter ${u}`);return c},Tm=(r,a,c)=>{var u=Em(r,a),p=u.shift();r--;var _=`return function (obj, func, destructorsRef, args) {
`,E=0,A=[];c===0&&A.push("obj");for(var N=["retType"],$=[p],Q=0;Q<r;++Q)A.push(`arg${Q}`),N.push(`argType${Q}`),$.push(u[Q]),_+=`  var arg${Q} = argType${Q}.readValueFromPointer(args${E?"+"+E:""});
`,E+=u[Q].argPackAdvance;var ae=c===1?"new func":"func.call";_+=`  var rv = ${ae}(${A.join(", ")});
`,p.isVoid||(N.push("emval_returnValue"),$.push(Eh),_+=`  return emval_returnValue(retType, destructorsRef, rv);
`),_+=`};
`;var he=new Function(...N,_)(...$),de=`methodCaller<(${u.map(Se=>Se.name).join(", ")}) => ${p.name}>`;return wm(Wa(de,he))},Am=(r,a)=>(r=rn.toValue(r),a=rn.toValue(a),rn.toHandle(r[a])),Rm=r=>{r>9&&(mi[r+1]+=1)},Cm=r=>(r=rn.toValue(r),typeof r=="number"),Pm=r=>(r=rn.toValue(r),typeof r=="string"),Im=()=>rn.toHandle([]),Lm=r=>rn.toHandle(wc(r)),Dm=r=>{var a=rn.toValue(r);Sc(a),bc(r)},Fm=(r,a)=>{r=Ns(r,"_emval_take_value");var c=r.readValueFromPointer(a);return rn.toHandle(c)},Nm=r=>{throw r=rn.toValue(r),r},Um=r=>r%4===0&&(r%100!==0||r%400===0),Om=[0,31,60,91,121,152,182,213,244,274,305,335],Bm=[0,31,59,90,120,151,181,212,243,273,304,334],Ah=r=>{var a=Um(r.getFullYear()),c=a?Om:Bm,u=c[r.getMonth()]+r.getDate()-1;return u},km=9007199254740992,zm=-9007199254740992,Ec=r=>r<zm||r>km?NaN:Number(r);function Hm(r,a){r=Ec(r);var c=new Date(r*1e3);ve[a>>2]=c.getSeconds(),ve[a+4>>2]=c.getMinutes(),ve[a+8>>2]=c.getHours(),ve[a+12>>2]=c.getDate(),ve[a+16>>2]=c.getMonth(),ve[a+20>>2]=c.getFullYear()-1900,ve[a+24>>2]=c.getDay();var u=Ah(c)|0;ve[a+28>>2]=u,ve[a+36>>2]=-(c.getTimezoneOffset()*60);var p=new Date(c.getFullYear(),0,1),_=new Date(c.getFullYear(),6,1).getTimezoneOffset(),E=p.getTimezoneOffset(),A=(_!=E&&c.getTimezoneOffset()==Math.min(E,_))|0;ve[a+32>>2]=A}var Gm=function(r){var a=(()=>{var c=new Date(ve[r+20>>2]+1900,ve[r+16>>2],ve[r+12>>2],ve[r+8>>2],ve[r+4>>2],ve[r>>2],0),u=ve[r+32>>2],p=c.getTimezoneOffset(),_=new Date(c.getFullYear(),0,1),E=new Date(c.getFullYear(),6,1).getTimezoneOffset(),A=_.getTimezoneOffset(),N=Math.min(A,E);if(u<0)ve[r+32>>2]=+(E!=A&&N==p);else if(u>0!=(N==p)){var $=Math.max(A,E),Q=u>0?N:$;c.setTime(c.getTime()+(Q-p)*6e4)}ve[r+24>>2]=c.getDay();var ae=Ah(c)|0;ve[r+28>>2]=ae,ve[r>>2]=c.getSeconds(),ve[r+4>>2]=c.getMinutes(),ve[r+8>>2]=c.getHours(),ve[r+12>>2]=c.getDate(),ve[r+16>>2]=c.getMonth(),ve[r+20>>2]=c.getYear();var he=c.getTime();return isNaN(he)?-1:he/1e3})();return BigInt(a)},Vm=(r,a,c,u)=>{var p=new Date().getFullYear(),_=new Date(p,0,1),E=new Date(p,6,1),A=_.getTimezoneOffset(),N=E.getTimezoneOffset(),$=Math.max(A,N);ke[r>>2]=$*60,ve[a>>2]=+(A!=N);var Q=de=>{var Se=de>=0?"-":"+",Je=Math.abs(de),dt=String(Math.floor(Je/60)).padStart(2,"0"),ht=String(Je%60).padStart(2,"0");return`UTC${Se}${dt}${ht}`},ae=Q(A),he=Q(N);T(ae),T(he),T(Zi(ae)<=16,`timezone name truncated to fit in TZNAME_MAX (${ae})`),T(Zi(he)<=16,`timezone name truncated to fit in TZNAME_MAX (${he})`),N<A?(mr(ae,c,17),mr(he,u,17)):(mr(ae,u,17),mr(he,c,17))},Rh=()=>performance.now(),Ch=()=>Date.now(),Wm=1,Xm=r=>r>=0&&r<=3;function $m(r,a,c){if(a=Ec(a),!Xm(r))return 28;var u;if(r===0)u=Ch();else if(Wm)u=Rh();else return 52;var p=Math.round(u*1e3*1e3);return Nt[c>>3]=BigInt(p),0}var ja=[],qm=(r,a)=>{T(Array.isArray(ja)),T(a%16==0),ja.length=0;for(var c;c=Te[r++];){var u=String.fromCharCode(c),p=["d","f","i","p"];p.push("j"),T(p.includes(u),`Invalid character ${c}("${u}") in readEmAsmArgs! Use only [${p}], and do not specify "v" for void return argument.`);var _=c!=105;_&=c!=112,a+=_&&a%8?4:0,ja.push(c==112?ke[a>>2]:c==106?Nt[a>>3]:c==105?ve[a>>2]:pt[a>>3]),a+=_?8:4}return ja},Ym=(r,a,c)=>{var u=qm(a,c);return T(Nh.hasOwnProperty(r),`No EM_ASM constant found at address ${r}.  The loaded WebAssembly file is likely out of sync with the generated JavaScript.`),Nh[r](...u)},Zm=(r,a,c)=>Ym(r,a,c),Ph=()=>2147483648,Jm=()=>Ph(),Km=(r,a)=>(T(a,"alignment argument is required"),Math.ceil(r/a)*a),jm=r=>{var a=ze.buffer,c=(r-a.byteLength+65535)/65536|0;try{return ze.grow(c),zt(),1}catch(u){D(`growMemory: Attempted to grow heap from ${a.byteLength} bytes to ${r} bytes, but got error: ${u}`)}},Qm=r=>{var a=Te.length;r>>>=0,T(r>a);var c=Ph();if(r>c)return D(`Cannot enlarge memory, requested ${r} bytes, but the limit is ${c} bytes!`),!1;for(var u=1;u<=4;u*=2){var p=a*(1+.2/u);p=Math.min(p,r+100663296);var _=Math.min(c,Km(Math.max(r,p),65536)),E=jm(_);if(E)return!0}return D(`Failed to grow the heap from ${a} bytes to ${_} bytes, not enough memory!`),!1},Tc={},eg=()=>f||"./this.program",Us=()=>{if(!Us.strings){var r=(typeof navigator=="object"&&navigator.language||"C").replace("-","_")+".UTF-8",a={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:r,_:eg()};for(var c in Tc)Tc[c]===void 0?delete a[c]:a[c]=Tc[c];var u=[];for(var c in a)u.push(`${c}=${a[c]}`);Us.strings=u}return Us.strings},tg=(r,a)=>{var c=0,u=0;for(var p of Us()){var _=a+c;ke[r+u>>2]=_,c+=mr(p,_,1/0)+1,u+=4}return 0},ng=(r,a)=>{var c=Us();ke[r>>2]=c.length;var u=0;for(var p of c)u+=Zi(p)+1;return ke[a>>2]=u,0},Ih=0,Lh=()=>le||Ih>0,ig=r=>{M=r,Lh()||(t.onExit?.(r),L=!0),m(r,new Ie(r))},rg=(r,a)=>{if(M=r,E0(),Lh()&&!a){var c=`program exited (with status: ${r}), but keepRuntimeAlive() is set (counter=${Ih}) due to an async operation, so halting execution but not exiting the runtime or preventing further async execution (you can use emscripten_force_exit, if you want to force a true shutdown)`;Fe?.(c),D(c)}ig(r)},sg=rg;function ag(r){try{var a=tt.getStreamFromFD(r);return b.close(a),0}catch(c){if(typeof b>"u"||c.name!=="ErrnoError")throw c;return c.errno}}var og=(r,a,c,u)=>{for(var p=0,_=0;_<c;_++){var E=ke[a>>2],A=ke[a+4>>2];a+=8;var N=b.read(r,He,E,A,u);if(N<0)return-1;if(p+=N,N<A)break;typeof u<"u"&&(u+=N)}return p};function lg(r,a,c,u){try{var p=tt.getStreamFromFD(r),_=og(p,a,c);return ke[u>>2]=_,0}catch(E){if(typeof b>"u"||E.name!=="ErrnoError")throw E;return E.errno}}function cg(r,a,c,u){a=Ec(a);try{if(isNaN(a))return 61;var p=tt.getStreamFromFD(r);return b.llseek(p,a,c),Nt[u>>3]=BigInt(p.position),p.getdents&&a===0&&c===0&&(p.getdents=null),0}catch(_){if(typeof b>"u"||_.name!=="ErrnoError")throw _;return _.errno}}var ug=(r,a,c,u)=>{for(var p=0,_=0;_<c;_++){var E=ke[a>>2],A=ke[a+4>>2];a+=8;var N=b.write(r,He,E,A,u);if(N<0)return-1;if(p+=N,N<A)break;typeof u<"u"&&(u+=N)}return p};function hg(r,a,c,u){try{var p=tt.getStreamFromFD(r),_=ug(p,a,c);return ke[u>>2]=_,0}catch(E){if(typeof b>"u"||E.name!=="ErrnoError")throw E;return E.errno}}var dg=r=>r,fg=r=>{var a=t["_"+r];return T(a,"Cannot call unknown function "+r+", make sure it is exported"),a},pg=(r,a)=>{T(r.length>=0,"writeArrayToMemory array must have a length (should be an array or typed array)"),He.set(r,a)},Qa=r=>Hh(r),mg=r=>{var a=Zi(r)+1,c=Qa(a);return mr(r,c,a),c},Dh=(r,a,c,u,p)=>{var _={string:Se=>{var Je=0;return Se!=null&&Se!==0&&(Je=mg(Se)),Je},array:Se=>{var Je=Qa(Se.length);return pg(Se,Je),Je}};function E(Se){return a==="string"?nt(Se):a==="boolean"?!!Se:Se}var A=fg(r),N=[],$=0;if(T(a!=="array",'Return type should not be "array".'),u)for(var Q=0;Q<u.length;Q++){var ae=_[c[Q]];ae?($===0&&($=J()),N[Q]=ae(u[Q])):N[Q]=u[Q]}var he=A(...N);function de(Se){return $!==0&&Y($),E(Se)}return he=de(he),he},gg=(r,a,c,u)=>(...p)=>Dh(r,a,c,p,u),_g=(...r)=>b.createPath(...r),vg=(...r)=>b.unlink(...r),yg=(...r)=>b.createLazyFile(...r),xg=(...r)=>b.createDevice(...r),Sg=r=>eo(r),Mg=r=>Pc(r),bg=r=>{var a=J(),c=Qa(4),u=Qa(4);Vh(r,c,u);var p=ke[c>>2],_=ke[u>>2],E=nt(p);ni(p);var A;return _&&(A=nt(_),ni(_)),Y(a),[E,A]},Fh=r=>bg(r);b.createPreloadedFile=it,b.staticInit(),Lp(),zp(),T(mi.length===10),t.noExitRuntime&&(le=t.noExitRuntime),t.preloadPlugins&&(Ne=t.preloadPlugins),t.print&&(z=t.print),t.printErr&&(D=t.printErr),t.wasmBinary&&(O=t.wasmBinary),Tg(),t.arguments&&(d=t.arguments),t.thisProgram&&(f=t.thisProgram),T(typeof t.memoryInitializerPrefixURL>"u","Module.memoryInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.pthreadMainPrefixURL>"u","Module.pthreadMainPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.cdInitializerPrefixURL>"u","Module.cdInitializerPrefixURL option was removed, use Module.locateFile instead"),T(typeof t.filePackagePrefixURL>"u","Module.filePackagePrefixURL option was removed, use Module.locateFile instead"),T(typeof t.read>"u","Module.read option was removed"),T(typeof t.readAsync>"u","Module.readAsync option was removed (modify readAsync in JS)"),T(typeof t.readBinary>"u","Module.readBinary option was removed (modify readBinary in JS)"),T(typeof t.setWindowTitle>"u","Module.setWindowTitle option was removed (modify emscripten_set_window_title in JS)"),T(typeof t.TOTAL_MEMORY>"u","Module.TOTAL_MEMORY has been renamed Module.INITIAL_MEMORY"),T(typeof t.ENVIRONMENT>"u","Module.ENVIRONMENT has been deprecated. To force the environment, use the ENVIRONMENT compile-time option (for example, -sENVIRONMENT=web or -sENVIRONMENT=node)"),T(typeof t.STACK_SIZE>"u","STACK_SIZE can no longer be set at runtime.  Use -sSTACK_SIZE at link time"),T(typeof t.wasmMemory>"u","Use of `wasmMemory` detected.  Use -sIMPORTED_MEMORY to define wasmMemory externally"),T(typeof t.INITIAL_MEMORY>"u","Detected runtime INITIAL_MEMORY setting.  Use -sIMPORTED_MEMORY to define wasmMemory dynamically"),t.addRunDependency=Ut,t.removeRunDependency=Dt,t.ccall=Dh,t.cwrap=gg,t.FS_createPreloadedFile=it,t.FS_unlink=vg,t.FS_createPath=_g,t.FS_createDevice=xg,t.FS=b,t.FS_createDataFile=Xe,t.FS_createLazyFile=yg,t.MEMFS=V;var wg=["writeI53ToI64","writeI53ToI64Clamped","writeI53ToI64Signaling","writeI53ToU64Clamped","writeI53ToU64Signaling","readI53FromI64","readI53FromU64","convertI32PairToI53","convertI32PairToI53Checked","convertU32PairToI53","getTempRet0","zeroMemory","withStackSave","inetPton4","inetNtop4","inetPton6","inetNtop6","readSockaddr","writeSockaddr","emscriptenLog","runMainThreadEmAsm","jstoi_q","autoResumeAudioContext","getDynCaller","dynCall","handleException","runtimeKeepalivePush","runtimeKeepalivePop","callUserCallback","maybeExit","asmjsMangle","HandleAllocator","getNativeTypeSize","addOnInit","addOnPostCtor","addOnPreMain","addOnExit","STACK_SIZE","STACK_ALIGN","POINTER_SIZE","ASSERTIONS","uleb128Encode","sigToWasmTypes","generateFuncType","convertJsFunctionToWasm","getEmptyTableSlot","updateTableMap","getFunctionAddress","addFunction","removeFunction","reallyNegative","unSign","strLen","reSign","formatString","intArrayToString","stringToAscii","stringToNewUTF8","registerKeyEventCallback","maybeCStringToJsString","findEventTarget","getBoundingClientRect","fillMouseEventData","registerMouseEventCallback","registerWheelEventCallback","registerUiEventCallback","registerFocusEventCallback","fillDeviceOrientationEventData","registerDeviceOrientationEventCallback","fillDeviceMotionEventData","registerDeviceMotionEventCallback","screenOrientation","fillOrientationChangeEventData","registerOrientationChangeEventCallback","fillFullscreenChangeEventData","registerFullscreenChangeEventCallback","JSEvents_requestFullscreen","JSEvents_resizeCanvasForFullscreen","registerRestoreOldStyle","hideEverythingExceptGivenElement","restoreHiddenElements","setLetterbox","softFullscreenResizeWebGLRenderTarget","doRequestFullscreen","fillPointerlockChangeEventData","registerPointerlockChangeEventCallback","registerPointerlockErrorEventCallback","requestPointerLock","fillVisibilityChangeEventData","registerVisibilityChangeEventCallback","registerTouchEventCallback","fillGamepadEventData","registerGamepadEventCallback","registerBeforeUnloadEventCallback","fillBatteryEventData","battery","registerBatteryEventCallback","setCanvasElementSize","getCanvasElementSize","jsStackTrace","getCallstack","convertPCtoSourceLocation","wasiRightsToMuslOFlags","wasiOFlagsToMuslOFlags","safeSetTimeout","setImmediateWrapped","safeRequestAnimationFrame","clearImmediateWrapped","registerPostMainLoop","registerPreMainLoop","getPromise","makePromise","idsToPromises","makePromiseCallback","Browser_asyncPrepareDataCounter","arraySum","addDays","getSocketFromFD","getSocketAddress","FS_mkdirTree","_setNetworkCallback","heapObjectForWebGLType","toTypedArrayIndex","webgl_enable_ANGLE_instanced_arrays","webgl_enable_OES_vertex_array_object","webgl_enable_WEBGL_draw_buffers","webgl_enable_WEBGL_multi_draw","webgl_enable_EXT_polygon_offset_clamp","webgl_enable_EXT_clip_control","webgl_enable_WEBGL_polygon_mode","emscriptenWebGLGet","computeUnpackAlignedImageSize","colorChannelsInGlTextureFormat","emscriptenWebGLGetTexPixelData","emscriptenWebGLGetUniform","webglGetUniformLocation","webglPrepareUniformLocationsBeforeFirstUse","webglGetLeftBracePos","emscriptenWebGLGetVertexAttrib","__glGetActiveAttribOrUniform","writeGLArray","registerWebGlEventCallback","runAndAbortIfError","ALLOC_NORMAL","ALLOC_STACK","allocate","writeStringToMemory","writeAsciiToMemory","demangle","stackTrace","getFunctionArgsName","createJsInvokerSignature","PureVirtualError","registerInheritedInstance","unregisterInheritedInstance","getInheritedInstanceCount","getLiveInheritedInstances","setDelayFunction","count_emval_handles"];wg.forEach(We);var Eg=["run","out","err","callMain","abort","wasmMemory","wasmExports","HEAPF32","HEAPF64","HEAP8","HEAPU8","HEAP16","HEAPU16","HEAP32","HEAPU32","HEAP64","HEAPU64","writeStackCookie","checkStackCookie","INT53_MAX","INT53_MIN","bigintToI53Checked","stackSave","stackRestore","stackAlloc","setTempRet0","ptrToString","exitJS","getHeapMax","growMemory","ENV","ERRNO_CODES","strError","DNS","Protocols","Sockets","timers","warnOnce","readEmAsmArgsArray","readEmAsmArgs","runEmAsmFunction","getExecutableName","keepRuntimeAlive","asyncLoad","alignMemory","mmapAlloc","wasmTable","getUniqueRunDependency","noExitRuntime","addOnPreRun","addOnPostRun","freeTableIndexes","functionsInTableMap","setValue","getValue","PATH","PATH_FS","UTF8Decoder","UTF8ArrayToString","UTF8ToString","stringToUTF8Array","stringToUTF8","lengthBytesUTF8","intArrayFromString","AsciiToString","UTF16Decoder","UTF16ToString","stringToUTF16","lengthBytesUTF16","UTF32ToString","stringToUTF32","lengthBytesUTF32","stringToUTF8OnStack","writeArrayToMemory","JSEvents","specialHTMLTargets","findCanvasEventTarget","currentFullscreenStrategy","restoreOldWindowedStyle","UNWIND_CACHE","ExitStatus","getEnvStrings","checkWasiClock","doReadv","doWritev","initRandomFill","randomFill","emSetImmediate","emClearImmediate_deps","emClearImmediate","promiseMap","uncaughtExceptionCount","exceptionLast","exceptionCaught","ExceptionInfo","findMatchingCatch","getExceptionMessageCommon","Browser","requestFullscreen","requestFullScreen","setCanvasSize","getUserMedia","createContext","getPreloadedImageData__data","wget","MONTH_DAYS_REGULAR","MONTH_DAYS_LEAP","MONTH_DAYS_REGULAR_CUMULATIVE","MONTH_DAYS_LEAP_CUMULATIVE","isLeapYear","ydayFromDate","SYSCALLS","preloadPlugins","FS_modeStringToFlags","FS_getMode","FS_stdin_getChar_buffer","FS_stdin_getChar","FS_readFile","FS_root","FS_mounts","FS_devices","FS_streams","FS_nextInode","FS_nameTable","FS_currentPath","FS_initialized","FS_ignorePermissions","FS_filesystems","FS_syncFSRequests","FS_readFiles","FS_lookupPath","FS_getPath","FS_hashName","FS_hashAddNode","FS_hashRemoveNode","FS_lookupNode","FS_createNode","FS_destroyNode","FS_isRoot","FS_isMountpoint","FS_isFile","FS_isDir","FS_isLink","FS_isChrdev","FS_isBlkdev","FS_isFIFO","FS_isSocket","FS_flagsToPermissionString","FS_nodePermissions","FS_mayLookup","FS_mayCreate","FS_mayDelete","FS_mayOpen","FS_checkOpExists","FS_nextfd","FS_getStreamChecked","FS_getStream","FS_createStream","FS_closeStream","FS_dupStream","FS_doSetAttr","FS_chrdev_stream_ops","FS_major","FS_minor","FS_makedev","FS_registerDevice","FS_getDevice","FS_getMounts","FS_syncfs","FS_mount","FS_unmount","FS_lookup","FS_mknod","FS_statfs","FS_statfsStream","FS_statfsNode","FS_create","FS_mkdir","FS_mkdev","FS_symlink","FS_rename","FS_rmdir","FS_readdir","FS_readlink","FS_stat","FS_fstat","FS_lstat","FS_doChmod","FS_chmod","FS_lchmod","FS_fchmod","FS_doChown","FS_chown","FS_lchown","FS_fchown","FS_doTruncate","FS_truncate","FS_ftruncate","FS_utime","FS_open","FS_close","FS_isClosed","FS_llseek","FS_read","FS_write","FS_mmap","FS_msync","FS_ioctl","FS_writeFile","FS_cwd","FS_chdir","FS_createDefaultDirectories","FS_createDefaultDevices","FS_createSpecialDirectories","FS_createStandardStreams","FS_staticInit","FS_init","FS_quit","FS_findObject","FS_analyzePath","FS_createFile","FS_forceLoadFile","FS_absolutePath","FS_createFolder","FS_createLink","FS_joinPath","FS_mmapAlloc","FS_standardizePath","TTY","PIPEFS","SOCKFS","tempFixedLengthArray","miniTempWebGLFloatBuffers","miniTempWebGLIntBuffers","GL","AL","GLUT","EGL","GLEW","IDBStore","SDL","SDL_gfx","allocateUTF8","allocateUTF8OnStack","print","printErr","jstoi_s","InternalError","BindingError","throwInternalError","throwBindingError","registeredTypes","awaitingDependencies","typeDependencies","tupleRegistrations","structRegistrations","sharedRegisterType","whenDependentTypesAreResolved","getTypeName","getFunctionName","heap32VectorToArray","requireRegisteredType","usesDestructorStack","checkArgCount","getRequiredArgCount","createJsInvoker","UnboundTypeError","GenericWireTypeSize","EmValType","EmValOptionalType","throwUnboundTypeError","ensureOverloadTable","exposePublicSymbol","replacePublicSymbol","createNamedFunction","embindRepr","registeredInstances","getBasestPointer","getInheritedInstance","registeredPointers","registerType","integerReadValueFromPointer","enumReadValueFromPointer","floatReadValueFromPointer","assertIntegerRange","readPointer","runDestructors","craftInvokerFunction","embind__requireFunction","genericPointerToWireType","constNoSmartPtrRawPointerToWireType","nonConstNoSmartPtrRawPointerToWireType","init_RegisteredPointer","RegisteredPointer","RegisteredPointer_fromWireType","runDestructor","releaseClassHandle","finalizationRegistry","detachFinalizer_deps","detachFinalizer","attachFinalizer","makeClassHandle","init_ClassHandle","ClassHandle","throwInstanceAlreadyDeleted","deletionQueue","flushPendingDeletes","delayFunction","RegisteredClass","shallowCopyInternalPointer","downcastPointer","upcastPointer","validateThis","char_0","char_9","makeLegalFunctionName","emval_freelist","emval_handles","emval_symbols","getStringOrSymbol","Emval","emval_get_global","emval_returnValue","emval_lookupTypes","emval_methodCallers","emval_addMethodCaller"];Eg.forEach(ft),t.incrementExceptionRefcount=Sg,t.decrementExceptionRefcount=Mg,t.getExceptionMessage=Fh;function Tg(){ge("fetchSettings")}var Nh={704648:()=>{typeof t<"u"&&"mjDISABLESTRING mjENABLESTRING mjFRAMESTRING mjLABELSTRING mjRNDSTRING mjTIMERSTRING mjVISSTRING".split(" ").forEach(function(r){Object.defineProperty(t,r,{get:function(){return t["get_"+r]()},set:function(a){},enumerable:!0,configurable:!0})})}},Uh=te("___getTypeName"),Ac=te("_malloc"),Ag=te("___cxa_free_exception"),Rc=te("_fflush"),ni=te("_free"),Cc=te("_emscripten_stack_get_end"),Rg=te("_emscripten_stack_get_base"),Oh=te("_strerror"),be=te("_setThrew"),Bh=te("__emscripten_tempret_set"),kh=te("_emscripten_stack_init"),Cg=te("_emscripten_stack_get_free"),zh=te("__emscripten_stack_restore"),Hh=te("__emscripten_stack_alloc"),Gh=te("_emscripten_stack_get_current"),Pc=te("___cxa_decrement_exception_refcount"),eo=te("___cxa_increment_exception_refcount"),Vh=te("___get_exception_message"),Wh=te("___cxa_can_catch"),Xh=te("___cxa_get_exception_ptr");function Pg(r){Uh=wt("__getTypeName",1),Ac=wt("malloc",1),Ag=wt("__cxa_free_exception",1),Rc=wt("fflush",1),ni=wt("free",1),Cc=r.emscripten_stack_get_end,Rg=r.emscripten_stack_get_base,Oh=wt("strerror",1),be=wt("setThrew",2),Bh=wt("_emscripten_tempret_set",1),kh=r.emscripten_stack_init,Cg=r.emscripten_stack_get_free,zh=r._emscripten_stack_restore,Hh=r._emscripten_stack_alloc,Gh=r.emscripten_stack_get_current,Pc=wt("__cxa_decrement_exception_refcount",1),eo=wt("__cxa_increment_exception_refcount",1),Vh=wt("__get_exception_message",3),Wh=wt("__cxa_can_catch",3),Xh=wt("__cxa_get_exception_ptr",1)}var $h={__assert_fail:Ye,__cxa_begin_catch:Kt,__cxa_current_primary_exception:Nn,__cxa_end_catch:Rs,__cxa_find_matching_catch_2:Fi,__cxa_find_matching_catch_3:Cs,__cxa_find_matching_catch_4:Ua,__cxa_rethrow:Ps,__cxa_rethrow_primary_exception:kr,__cxa_throw:Oa,__cxa_uncaught_exceptions:Ba,__resumeException:dr,__syscall_dup3:fn,__syscall_fcntl64:Et,__syscall_fstat64:Ni,__syscall_ioctl:pn,__syscall_lstat64:zr,__syscall_newfstatat:di,__syscall_openat:Ui,__syscall_stat64:Mt,_abort_js:nn,_embind_register_bigint:bp,_embind_register_bool:wp,_embind_register_class:Gp,_embind_register_class_class_function:$p,_embind_register_class_constructor:qp,_embind_register_class_function:Yp,_embind_register_class_property:Zp,_embind_register_constant:Jp,_embind_register_emval:bh,_embind_register_enum:jp,_embind_register_enum_value:Qp,_embind_register_float:tm,_embind_register_function:nm,_embind_register_integer:im,_embind_register_memory_view:rm,_embind_register_optional:am,_embind_register_std_string:om,_embind_register_std_wstring:pm,_embind_register_user_type:mm,_embind_register_void:gm,_emscripten_throw_longjmp:_m,_emval_as:vm,_emval_as_int64:ym,_emval_call:xm,_emval_call_method:Mm,_emval_decref:bc,_emval_get_global:bm,_emval_get_method_caller:Tm,_emval_get_property:Am,_emval_incref:Rm,_emval_is_number:Cm,_emval_is_string:Pm,_emval_new_array:Im,_emval_new_cstring:Lm,_emval_run_destructors:Dm,_emval_take_value:Fm,_emval_throw:Nm,_localtime_js:Hm,_mktime_js:Gm,_tzset_js:Vm,clock_time_get:$m,emscripten_asm_const_int:Zm,emscripten_date_now:Ch,emscripten_get_heap_max:Jm,emscripten_get_now:Rh,emscripten_resize_heap:Qm,environ_get:tg,environ_sizes_get:ng,exit:sg,fd_close:ag,fd_read:lg,fd_seek:cg,fd_write:hg,invoke_ddd:d0,invoke_dddi:M_,invoke_dddidi:b_,invoke_ddidi:S_,invoke_di:w_,invoke_didd:n0,invoke_dii:d_,invoke_diii:Xg,invoke_diiii:x_,invoke_diiiidd:v_,invoke_diiiidi:Yg,invoke_diiiii:kg,invoke_diiiiii:e_,invoke_diiiiiii:E_,invoke_diiiiiiiii:jg,invoke_diiiiiiiiiiii:Qg,invoke_fiii:S0,invoke_i:zg,invoke_id:k_,invoke_ii:Dg,invoke_iid:U_,invoke_iidiii:c_,invoke_iidiiid:o_,invoke_iidiiiiidi:u_,invoke_iif:m0,invoke_iii:Ig,invoke_iiid:h_,invoke_iiididdddddd:l_,invoke_iiidiiiiiiii:a_,invoke_iiii:Ug,invoke_iiiidddiiiii:A_,invoke_iiiii:Wg,invoke_iiiiid:e0,invoke_iiiiii:W_,invoke_iiiiiii:B_,invoke_iiiiiiii:N_,invoke_iiiiiiiidd:K_,invoke_iiiiiiiii:__,invoke_iiiiiiiiid:h0,invoke_iiiiiiiiii:G_,invoke_iiiiiiiiiidddiiiiiiiii:r_,invoke_iiiiiiiiiidddiiiiiiiiii:s_,invoke_iiiiiiiiiii:z_,invoke_iiiiiiiiiiii:M0,invoke_iiiiiiiiiiiii:x0,invoke_iiij:V_,invoke_iiji:H_,invoke_j:v0,invoke_ji:u0,invoke_jiiii:X_,invoke_jij:s0,invoke_v:Ng,invoke_vi:Fg,invoke_vid:O_,invoke_viddd:$_,invoke_vidddd:q_,invoke_vidi:y_,invoke_vidiii:n_,invoke_vif:g0,invoke_vii:Bg,invoke_viid:m_,invoke_viiddii:T_,invoke_viidi:p_,invoke_viidii:qg,invoke_viidiii:D_,invoke_viidiiid:I_,invoke_viidiiiii:i_,invoke_viidiiiiidi:F_,invoke_viidiiiiiiii:t_,invoke_viii:Lg,invoke_viiid:Jg,invoke_viiidd:Z_,invoke_viiidi:f_,invoke_viiididdddddd:L_,invoke_viiidiiiiiiii:P_,invoke_viiii:Gg,invoke_viiiid:j_,invoke_viiiiddddii:Q_,invoke_viiiidi:f0,invoke_viiiifi:p0,invoke_viiiii:Og,invoke_viiiiid:Zg,invoke_viiiiidd:t0,invoke_viiiiii:Hg,invoke_viiiiiii:$g,invoke_viiiiiiii:g_,invoke_viiiiiiiii:J_,invoke_viiiiiiiiii:i0,invoke_viiiiiiiiiidddiiiiiiiii:R_,invoke_viiiiiiiiiidddiiiiiiiiii:C_,invoke_viiiiiiiiiiid:Kg,invoke_viiiiiiiiiiii:o0,invoke_viiiiiiiiiiiii:l0,invoke_viiiiiiiiiiiiii:a0,invoke_viiiiiiiiiiiiiii:b0,invoke_viiiiiiiiiiiiiiiiii:c0,invoke_viiij:Vg,invoke_viij:_0,invoke_viijii:y0,invoke_vij:r0,invoke_vijji:Y_,llvm_eh_typeid_for:dg},gr=await Ae();function Ig(r,a,c){var u=J();try{return we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function Lg(r,a,c,u){var p=J();try{we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function Dg(r,a){var c=J();try{return we(r)(a)}catch(u){if(Y(c),!(u instanceof U))throw u;be(1,0)}}function Fg(r,a){var c=J();try{we(r)(a)}catch(u){if(Y(c),!(u instanceof U))throw u;be(1,0)}}function Ng(r){var a=J();try{we(r)()}catch(c){if(Y(a),!(c instanceof U))throw c;be(1,0)}}function Ug(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function Og(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function Bg(r,a,c){var u=J();try{we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function kg(r,a,c,u,p,_){var E=J();try{return we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function zg(r){var a=J();try{return we(r)()}catch(c){if(Y(a),!(c instanceof U))throw c;be(1,0)}}function Hg(r,a,c,u,p,_,E){var A=J();try{we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function Gg(r,a,c,u,p){var _=J();try{we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function Vg(r,a,c,u,p){var _=J();try{we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function Wg(r,a,c,u,p){var _=J();try{return we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function Xg(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function $g(r,a,c,u,p,_,E,A){var N=J();try{we(r)(a,c,u,p,_,E,A)}catch($){if(Y(N),!($ instanceof U))throw $;be(1,0)}}function qg(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function Yg(r,a,c,u,p,_,E){var A=J();try{return we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function Zg(r,a,c,u,p,_,E){var A=J();try{we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function Jg(r,a,c,u,p){var _=J();try{we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function Kg(r,a,c,u,p,_,E,A,N,$,Q,ae,he){var de=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he)}catch(Se){if(Y(de),!(Se instanceof U))throw Se;be(1,0)}}function jg(r,a,c,u,p,_,E,A,N,$){var Q=J();try{return we(r)(a,c,u,p,_,E,A,N,$)}catch(ae){if(Y(Q),!(ae instanceof U))throw ae;be(1,0)}}function Qg(r,a,c,u,p,_,E,A,N,$,Q,ae,he){var de=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he)}catch(Se){if(Y(de),!(Se instanceof U))throw Se;be(1,0)}}function e_(r,a,c,u,p,_,E){var A=J();try{return we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function t_(r,a,c,u,p,_,E,A,N,$,Q,ae){var he=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae)}catch(de){if(Y(he),!(de instanceof U))throw de;be(1,0)}}function n_(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function i_(r,a,c,u,p,_,E,A,N){var $=J();try{we(r)(a,c,u,p,_,E,A,N)}catch(Q){if(Y($),!(Q instanceof U))throw Q;be(1,0)}}function r_(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt){var _n=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt)}catch(It){if(Y(_n),!(It instanceof U))throw It;be(1,0)}}function s_(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt,_n){var It=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt,_n)}catch(gi){if(Y(It),!(gi instanceof U))throw gi;be(1,0)}}function a_(r,a,c,u,p,_,E,A,N,$,Q,ae){var he=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae)}catch(de){if(Y(he),!(de instanceof U))throw de;be(1,0)}}function o_(r,a,c,u,p,_,E){var A=J();try{return we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function l_(r,a,c,u,p,_,E,A,N,$,Q,ae){var he=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae)}catch(de){if(Y(he),!(de instanceof U))throw de;be(1,0)}}function c_(r,a,c,u,p,_){var E=J();try{return we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function u_(r,a,c,u,p,_,E,A,N,$){var Q=J();try{return we(r)(a,c,u,p,_,E,A,N,$)}catch(ae){if(Y(Q),!(ae instanceof U))throw ae;be(1,0)}}function h_(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function d_(r,a,c){var u=J();try{return we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function f_(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function p_(r,a,c,u,p){var _=J();try{we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function m_(r,a,c,u){var p=J();try{we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function g_(r,a,c,u,p,_,E,A,N){var $=J();try{we(r)(a,c,u,p,_,E,A,N)}catch(Q){if(Y($),!(Q instanceof U))throw Q;be(1,0)}}function __(r,a,c,u,p,_,E,A,N){var $=J();try{return we(r)(a,c,u,p,_,E,A,N)}catch(Q){if(Y($),!(Q instanceof U))throw Q;be(1,0)}}function v_(r,a,c,u,p,_,E){var A=J();try{return we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function y_(r,a,c,u){var p=J();try{we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function x_(r,a,c,u,p){var _=J();try{return we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function S_(r,a,c,u,p){var _=J();try{return we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function M_(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function b_(r,a,c,u,p,_){var E=J();try{return we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function w_(r,a){var c=J();try{return we(r)(a)}catch(u){if(Y(c),!(u instanceof U))throw u;be(1,0)}}function E_(r,a,c,u,p,_,E,A){var N=J();try{return we(r)(a,c,u,p,_,E,A)}catch($){if(Y(N),!($ instanceof U))throw $;be(1,0)}}function T_(r,a,c,u,p,_,E){var A=J();try{we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function A_(r,a,c,u,p,_,E,A,N,$,Q,ae){var he=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae)}catch(de){if(Y(he),!(de instanceof U))throw de;be(1,0)}}function R_(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt,_n){var It=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt,_n)}catch(gi){if(Y(It),!(gi instanceof U))throw gi;be(1,0)}}function C_(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt,_n,It){var gi=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot,bt,mn,Qt,_n,It)}catch(Yh){if(Y(gi),!(Yh instanceof U))throw Yh;be(1,0)}}function P_(r,a,c,u,p,_,E,A,N,$,Q,ae,he){var de=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he)}catch(Se){if(Y(de),!(Se instanceof U))throw Se;be(1,0)}}function I_(r,a,c,u,p,_,E,A){var N=J();try{we(r)(a,c,u,p,_,E,A)}catch($){if(Y(N),!($ instanceof U))throw $;be(1,0)}}function L_(r,a,c,u,p,_,E,A,N,$,Q,ae,he){var de=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he)}catch(Se){if(Y(de),!(Se instanceof U))throw Se;be(1,0)}}function D_(r,a,c,u,p,_,E){var A=J();try{we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function F_(r,a,c,u,p,_,E,A,N,$,Q){var ae=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q)}catch(he){if(Y(ae),!(he instanceof U))throw he;be(1,0)}}function N_(r,a,c,u,p,_,E,A){var N=J();try{return we(r)(a,c,u,p,_,E,A)}catch($){if(Y(N),!($ instanceof U))throw $;be(1,0)}}function U_(r,a,c){var u=J();try{return we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function O_(r,a,c){var u=J();try{we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function B_(r,a,c,u,p,_,E){var A=J();try{return we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function k_(r,a){var c=J();try{return we(r)(a)}catch(u){if(Y(c),!(u instanceof U))throw u;be(1,0)}}function z_(r,a,c,u,p,_,E,A,N,$,Q){var ae=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q)}catch(he){if(Y(ae),!(he instanceof U))throw he;be(1,0)}}function H_(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function G_(r,a,c,u,p,_,E,A,N,$){var Q=J();try{return we(r)(a,c,u,p,_,E,A,N,$)}catch(ae){if(Y(Q),!(ae instanceof U))throw ae;be(1,0)}}function V_(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function W_(r,a,c,u,p,_){var E=J();try{return we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function X_(r,a,c,u,p){var _=J();try{return we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;return be(1,0),0n}}function $_(r,a,c,u,p){var _=J();try{we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function q_(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function Y_(r,a,c,u,p){var _=J();try{we(r)(a,c,u,p)}catch(E){if(Y(_),!(E instanceof U))throw E;be(1,0)}}function Z_(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function J_(r,a,c,u,p,_,E,A,N,$){var Q=J();try{we(r)(a,c,u,p,_,E,A,N,$)}catch(ae){if(Y(Q),!(ae instanceof U))throw ae;be(1,0)}}function K_(r,a,c,u,p,_,E,A,N,$){var Q=J();try{return we(r)(a,c,u,p,_,E,A,N,$)}catch(ae){if(Y(Q),!(ae instanceof U))throw ae;be(1,0)}}function j_(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function Q_(r,a,c,u,p,_,E,A,N,$,Q){var ae=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q)}catch(he){if(Y(ae),!(he instanceof U))throw he;be(1,0)}}function e0(r,a,c,u,p,_){var E=J();try{return we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function t0(r,a,c,u,p,_,E,A){var N=J();try{we(r)(a,c,u,p,_,E,A)}catch($){if(Y(N),!($ instanceof U))throw $;be(1,0)}}function n0(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function i0(r,a,c,u,p,_,E,A,N,$,Q){var ae=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q)}catch(he){if(Y(ae),!(he instanceof U))throw he;be(1,0)}}function r0(r,a,c){var u=J();try{we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function s0(r,a,c){var u=J();try{return we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;return be(1,0),0n}}function a0(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se){var Je=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se)}catch(dt){if(Y(Je),!(dt instanceof U))throw dt;be(1,0)}}function o0(r,a,c,u,p,_,E,A,N,$,Q,ae,he){var de=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he)}catch(Se){if(Y(de),!(Se instanceof U))throw Se;be(1,0)}}function l0(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de){var Se=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de)}catch(Je){if(Y(Se),!(Je instanceof U))throw Je;be(1,0)}}function c0(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot){var bt=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je,dt,ht,Ot)}catch(mn){if(Y(bt),!(mn instanceof U))throw mn;be(1,0)}}function u0(r,a){var c=J();try{return we(r)(a)}catch(u){if(Y(c),!(u instanceof U))throw u;return be(1,0),0n}}function h0(r,a,c,u,p,_,E,A,N,$){var Q=J();try{return we(r)(a,c,u,p,_,E,A,N,$)}catch(ae){if(Y(Q),!(ae instanceof U))throw ae;be(1,0)}}function d0(r,a,c){var u=J();try{return we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function f0(r,a,c,u,p,_,E){var A=J();try{we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function p0(r,a,c,u,p,_,E){var A=J();try{we(r)(a,c,u,p,_,E)}catch(N){if(Y(A),!(N instanceof U))throw N;be(1,0)}}function m0(r,a,c){var u=J();try{return we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function g0(r,a,c){var u=J();try{we(r)(a,c)}catch(p){if(Y(u),!(p instanceof U))throw p;be(1,0)}}function _0(r,a,c,u){var p=J();try{we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function v0(r){var a=J();try{return we(r)()}catch(c){if(Y(a),!(c instanceof U))throw c;return be(1,0),0n}}function y0(r,a,c,u,p,_){var E=J();try{we(r)(a,c,u,p,_)}catch(A){if(Y(E),!(A instanceof U))throw A;be(1,0)}}function x0(r,a,c,u,p,_,E,A,N,$,Q,ae,he){var de=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he)}catch(Se){if(Y(de),!(Se instanceof U))throw Se;be(1,0)}}function S0(r,a,c,u){var p=J();try{return we(r)(a,c,u)}catch(_){if(Y(p),!(_ instanceof U))throw _;be(1,0)}}function M0(r,a,c,u,p,_,E,A,N,$,Q,ae){var he=J();try{return we(r)(a,c,u,p,_,E,A,N,$,Q,ae)}catch(de){if(Y(he),!(de instanceof U))throw de;be(1,0)}}function b0(r,a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je){var dt=J();try{we(r)(a,c,u,p,_,E,A,N,$,Q,ae,he,de,Se,Je)}catch(ht){if(Y(dt),!(ht instanceof U))throw ht;be(1,0)}}var qh;function w0(){kh(),H()}function Ic(){if(en>0){dn=Ic;return}if(w0(),Fn(),en>0){dn=Ic;return}function r(){T(!qh),qh=!0,t.calledRun=!0,!L&&(an(),pe?.(t),t.onRuntimeInitialized?.(),fe("onRuntimeInitialized"),T(!t._main,'compiled without a main, but one is present. if you added it from JS, use Module["onRuntimeInitialized"]'),Tn())}t.setStatus?(t.setStatus("Running..."),setTimeout(()=>{setTimeout(()=>t.setStatus(""),1),r()},1)):r(),K()}function E0(){var r=z,a=D,c=!1;z=D=u=>{c=!0};try{Rc(0),["stdout","stderr"].forEach(u=>{var p=b.analyzePath("/dev/"+u);if(p){var _=p.object,E=_.rdev,A=re.ttys[E];A?.output?.length&&(c=!0)}})}catch{}z=r,D=a,c&&Pe("stdio streams had content in them that was not flushed. you should set EXIT_RUNTIME to 1 (see the Emscripten FAQ), or make sure to emit a newline when you printf etc.")}function T0(){if(t.preInit)for(typeof t.preInit=="function"&&(t.preInit=[t.preInit]);t.preInit.length>0;)t.preInit.shift()();fe("preInit")}T0(),Ic(),hn?e=t:e=new Promise((r,a)=>{pe=r,Fe=a});for(let r of Object.keys(t))r in i||Object.defineProperty(i,r,{configurable:!0,get(){Ee(`Access to module property ('${r}') is no longer possible via the module constructor argument; Instead, use the result of the module constructor.`)}});return e}),Zh=A0;var _r="0.9 0.005 0.0001",Hr={solid:{id:"solid",label:"\u666E\u901A\u5899",description:"\u6C89\u7A33\u7684\u5B9E\u4F53\u5899\uFF0C\u8F7B\u8F7B\u78B0\u4E00\u4E0B\u5C31\u4F1A\u6539\u53D8\u65B9\u5411\u3002",color:"#69d8ff",solref:"0.005 1",solimp:"0.95 0.99 0.001",friction:"0.9 0.005 0.0001",restitution:.16},bouncy:{id:"bouncy",label:"\u5F39\u6027\u5899",description:"\u5E26\u5F39\u6027\u7684\u7425\u73C0\u8272\u5899\uFF0C\u78B0\u649E\u540E\u4F1A\u628A\u5C0F\u7403\u5F39\u5F00\u3002",color:"#ffb347",solref:"-12000 -12",solimp:"0.95 0.99 0.001",friction:"0.9 0.005 0.0001",restitution:.86}},Jh=[{id:"level-01",index:1,name:"\u6298\u7EBF\u6ED1\u9053",eyebrow:"\u5173\u5361 01 \xB7 \u5165\u95E8",halfSize:3,ballRadius:.17,start:{x:-2.25,y:-2.25},goal:{x:2.24,y:2.12,radius:.38},walls:[{id:"a",type:"solid",x:-1.35,y:-1.15,hx:1.65,hy:.07},{id:"b",type:"bouncy",x:1.36,y:-1.68,hx:.07,hy:1.32},{id:"c",type:"solid",x:1.5,y:.86,hx:1.5,hy:.07},{id:"d",type:"bouncy",x:-.92,y:2.27,hx:.07,hy:.73},{id:"e",type:"solid",x:1.58,y:2.32,hx:.07,hy:.68}]}];var C0=120,io=1/C0,Kh=4,P0=io/Kh,to=9.81;function Tt(i){return Number(i).toFixed(9).replace(/0+$/,"").replace(/\.$/,"")}function I0(i){let e=Hr[i.type]??Hr.solid;return`    <geom name="wall_${i.id}" type="box" size="${Tt(i.hx)} ${Tt(i.hy)} ${Tt(.34/2)}" pos="${Tt(i.x)} ${Tt(i.y)} ${Tt(.34/2)}" friction="${e.friction}" solref="${e.solref}" solimp="${e.solimp}"/>`}function L0(i){let e=i.halfSize,t=.08,n=.34,s=e+t,o=i.ballRadius,l=o+.004,h=[`    <geom name="border_top" type="box" size="${Tt(s)} ${Tt(t)} ${Tt(n/2)}" pos="0 ${Tt(s)} ${Tt(n/2)}" friction="${_r}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,`    <geom name="border_bottom" type="box" size="${Tt(s)} ${Tt(t)} ${Tt(n/2)}" pos="0 ${Tt(-s)} ${Tt(n/2)}" friction="${_r}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,`    <geom name="border_left" type="box" size="${Tt(t)} ${Tt(s)} ${Tt(n/2)}" pos="${Tt(-s)} 0 ${Tt(n/2)}" friction="${_r}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`,`    <geom name="border_right" type="box" size="${Tt(t)} ${Tt(s)} ${Tt(n/2)}" pos="${Tt(s)} 0 ${Tt(n/2)}" friction="${_r}" solref="0.005 1" solimp="0.95 0.99 0.001"/>`].join(`
`);return`<mujoco model="tilt-maze-${i.id}">
  <option timestep="${P0.toFixed(10)}" gravity="0 0 ${-to}" integrator="implicitfast" cone="elliptic" solver="Newton" iterations="80" tolerance="1e-9" impratio="1"/>
  <visual>
    <global offwidth="1280" offheight="720"/>
    <quality shadowsize="2048"/>
  </visual>
  <worldbody>
    <geom name="floor" type="box" size="${Tt(s+.02)} ${Tt(s+.02)} 0.1" pos="0 0 -0.1" friction="${_r}" solref="0.005 1" solimp="0.9 0.95 0.001"/>
${h}
${i.walls.map(I0).join(`
`)}
    <body name="ball" pos="${Tt(i.start.x)} ${Tt(i.start.y)} ${Tt(l)}">
      <freejoint name="ball_free"/>
      <geom name="ball" type="sphere" size="${Tt(o)}" density="${Tt(800)}" friction="${_r}" solref="0.005 1" solimp="0.95 0.99 0.001"/>
    </body>
  </worldbody>
</mujoco>`}var no=class{constructor(e,t){this.mujoco=e,this.level=t,this.xml=L0(t),this.model=e.MjModel.from_xml_string(this.xml),this.data=new e.MjData(this.model),this.ballBodyId=this.model.body("ball").id,this.ballGeomId=this.model.geom("ball").id,this.baseZ=t.ballRadius+.004,this.reset()}reset(){let{mujoco:e,model:t,data:n,level:s}=this;e.mj_resetData(t,n),n.qpos[0]=s.start.x,n.qpos[1]=s.start.y,n.qpos[2]=this.baseZ,n.qpos[3]=1,n.qpos[4]=0,n.qpos[5]=0,n.qpos[6]=0;for(let o=0;o<t.nv;o+=1)n.qvel[o]=0;this.setTilt(0,0),e.mj_forward(t,n)}setTilt(e,t){this.rx=e,this.ry=t;let n=Math.sin(e),s=Math.sin(t),o=Math.cos(e),l=Math.cos(t),h=this.model.opt.gravity;h[0]=to*s*o,h[1]=-to*n,h[2]=-to*o*l}tick(){for(let e=0;e<Kh;e+=1)this.mujoco.mj_step(this.model,this.data)}getBallState(){let e=this.data.qpos,t=this.data.qvel;return{x:e[0],y:e[1],z:e[2],qw:e[3],qx:e[4],qy:e[5],qz:e[6],vx:t[0],vy:t[1],vz:t[2],speed:Math.hypot(t[0],t[1],t[2])}}teleportBall(e,t){let n=this.data;n.qpos[0]=e,n.qpos[1]=t,n.qpos[2]=this.baseZ,n.qpos[3]=1,n.qpos[4]=0,n.qpos[5]=0,n.qpos[6]=0;for(let s=0;s<this.model.nv;s+=1)n.qvel[s]=0;this.mujoco.mj_forward(this.model,n)}isAtGoal(){let e=this.data.qpos,t=e[0]-this.level.goal.x,n=e[1]-this.level.goal.y;return Math.hypot(t,n)<=this.level.goal.radius}dispose(){this.data&&this.data.delete(),this.model&&this.model.delete(),this.data=null,this.model=null}};var Rd=0,hu=1,Cd=2;var Tr=1,Pd=2,gs=3,or=0,vn=1,Ln=2,Ar=0,_s=1,Ei=2,du=3,fu=4,Id=5;var Rr=100,Ld=101,Dd=102,Fd=103,Nd=104,Ud=200,Od=201,Bd=202,kd=203,pu=204,mu=205,zd=206,Hd=207,Gd=208,Vd=209,Wd=210,Xd=211,$d=212,qd=213,Yd=214,No=0,Uo=1,Oo=2,rs=3,Bo=4,ko=5,zo=6,Ho=7,cl=0,Zd=1,Jd=2,Ti=0,gu=1,_u=2,vu=3,ga=4,yu=5,xu=6,Su=7;var Mu=300,$i=301,lr=302,_a=303,va=304,wr=1e3,yi=1001,Go=1002,Zt=1003,ul=1004;var bu=1005;var Rn=1006,Kd=1007;var Cr=1008;var Dn=1009,wu=1010,Eu=1011,vs=1012,hl=1013,ci=1014,Gn=1015,ui=1016,dl=1017,fl=1018,Pr=1020,Tu=35902,Au=35899,Ru=1021,Cu=1022,hi=1023,xi=1026,Ai=1027,pl=1028,ml=1029,cr=1030,gl=1031;var _l=1033,ya=33776,xa=33777,Sa=33778,Ma=33779,vl=35840,yl=35841,xl=35842,Sl=35843,Ml=36196,bl=37492,wl=37496,El=37488,Tl=37489,ba=37490,Al=37491,Rl=37808,Cl=37809,Pl=37810,Il=37811,Ll=37812,Dl=37813,Fl=37814,Nl=37815,Ul=37816,Ol=37817,Bl=37818,kl=37819,zl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,Xl=36283,$l=36284,wa=36285,ql=36286;var Vs=2300,Vo=2301,Do=2302,nu=2303,iu=2400,ru=2401,su=2402;var jd=3200;var Ea=0,Qd=1,qi="",Sn="srgb",Ws="srgb-linear",Xs="linear",Lt="srgb";var Fo=7680;var ef=519,tf=512,nf=513,rf=514,Pu=515,sf=516,af=517,Iu=518,Lu=519,of=35044;var Du="300 es",Yn=2e3,ss=2001;function D0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var F0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(F0.Float16Array=Float16Array);function N0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $s(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=$s("canvas");return i.style.display="block",i}var jh={},as=null;function Fu(...i){let e="THREE."+i.shift();as?as("log",e,...i):console.log(e,...i)}function cf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=cf(i);let e="THREE."+i.shift();if(as)as("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function rt(...i){i=cf(i);let e="THREE."+i.shift();if(as)as("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in jh||(jh[e]=!0,st(...i))}function uf(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}var hf={[No]:No,[Oo]:zo,[Bo]:Bo,[rs]:ko,[Uo]:Uo,[zo]:Oo,[Ho]:Ho,[ko]:rs},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let o=0,l=s.length;o<l;o++)s[o].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lc=Math.PI/180,Wo=180/Math.PI;function Ta(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function U0(i,e){return(i%e+e)%e}function Dc(i,e,t){return(1-t)*i+t*e}function Yl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Nu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function B0(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Nu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ut=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,l=this.y-e.y;return this.x=o*n-l*s+e.x,this.y=o*s+l*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,l,h){let d=n[s+0],f=n[s+1],m=n[s+2],x=n[s+3],g=o[l+0],y=o[l+1],w=o[l+2],P=o[l+3];if(x!==P||d!==g||f!==y||m!==w){let S=d*g+f*y+m*w+x*P;S<0&&(g=-g,y=-y,w=-w,P=-P,S=-S);let v=1-h;if(S<.9995){let I=Math.acos(S),z=Math.sin(I);v=Math.sin(v*I)/z,h=Math.sin(h*I)/z,d=d*v+g*h,f=f*v+y*h,m=m*v+w*h,x=x*v+P*h}else{d=d*v+g*h,f=f*v+y*h,m=m*v+w*h,x=x*v+P*h;let I=1/Math.sqrt(d*d+f*f+m*m+x*x);d*=I,f*=I,m*=I,x*=I}}e[t]=d,e[t+1]=f,e[t+2]=m,e[t+3]=x}static multiplyQuaternionsFlat(e,t,n,s,o,l){let h=n[s],d=n[s+1],f=n[s+2],m=n[s+3],x=o[l],g=o[l+1],y=o[l+2],w=o[l+3];return e[t]=h*w+m*x+d*y-f*g,e[t+1]=d*w+m*g+f*x-h*y,e[t+2]=f*w+m*y+h*g-d*x,e[t+3]=m*w-h*x-d*g-f*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,o=e._z,l=e._order,h=Math.cos,d=Math.sin,f=h(n/2),m=h(s/2),x=h(o/2),g=d(n/2),y=d(s/2),w=d(o/2);switch(l){case"XYZ":this._x=g*m*x+f*y*w,this._y=f*y*x-g*m*w,this._z=f*m*w+g*y*x,this._w=f*m*x-g*y*w;break;case"YXZ":this._x=g*m*x+f*y*w,this._y=f*y*x-g*m*w,this._z=f*m*w-g*y*x,this._w=f*m*x+g*y*w;break;case"ZXY":this._x=g*m*x-f*y*w,this._y=f*y*x+g*m*w,this._z=f*m*w+g*y*x,this._w=f*m*x-g*y*w;break;case"ZYX":this._x=g*m*x-f*y*w,this._y=f*y*x+g*m*w,this._z=f*m*w-g*y*x,this._w=f*m*x+g*y*w;break;case"YZX":this._x=g*m*x+f*y*w,this._y=f*y*x+g*m*w,this._z=f*m*w-g*y*x,this._w=f*m*x-g*y*w;break;case"XZY":this._x=g*m*x-f*y*w,this._y=f*y*x-g*m*w,this._z=f*m*w+g*y*x,this._w=f*m*x+g*y*w;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+l)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],o=t[8],l=t[1],h=t[5],d=t[9],f=t[2],m=t[6],x=t[10],g=n+h+x;if(g>0){let y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(m-d)*y,this._y=(o-f)*y,this._z=(l-s)*y}else if(n>h&&n>x){let y=2*Math.sqrt(1+n-h-x);this._w=(m-d)/y,this._x=.25*y,this._y=(s+l)/y,this._z=(o+f)/y}else if(h>x){let y=2*Math.sqrt(1+h-n-x);this._w=(o-f)/y,this._x=(s+l)/y,this._y=.25*y,this._z=(d+m)/y}else{let y=2*Math.sqrt(1+x-n-h);this._w=(l-s)/y,this._x=(o+f)/y,this._y=(d+m)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=t._x,d=t._y,f=t._z,m=t._w;return this._x=n*m+l*h+s*f-o*d,this._y=s*m+l*d+o*h-n*f,this._z=o*m+l*f+n*d-s*h,this._w=l*m-n*h-s*d-o*f,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,o=e._z,l=e._w,h=this.dot(e);h<0&&(n=-n,s=-s,o=-o,l=-l,h=-h);let d=1-t;if(h<.9995){let f=Math.acos(h),m=Math.sin(f);d=Math.sin(d*f)/m,t=Math.sin(t*f)/m,this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this._onChangeCallback()}else this._x=this._x*d+n*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+l*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},j=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=e.elements,l=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*l,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*l,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*l,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,o=e.x,l=e.y,h=e.z,d=e.w,f=2*(l*s-h*n),m=2*(h*t-o*s),x=2*(o*n-l*t);return this.x=t+d*f+l*x-h*m,this.y=n+d*m+h*f-o*x,this.z=s+d*x+o*m-l*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,o=e.z,l=t.x,h=t.y,d=t.z;return this.x=s*d-o*h,this.y=o*l-n*d,this.z=n*h-s*l,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Fc.copy(this).projectOnVector(e),this.sub(Fc)}reflect(e){return this.sub(Fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fc=new j,Qh=new kn,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,o,l,h,d,f){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,d,f)}set(e,t,n,s,o,l,h,d,f){let m=this.elements;return m[0]=e,m[1]=s,m[2]=h,m[3]=t,m[4]=o,m[5]=d,m[6]=n,m[7]=l,m[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[3],d=n[6],f=n[1],m=n[4],x=n[7],g=n[2],y=n[5],w=n[8],P=s[0],S=s[3],v=s[6],I=s[1],z=s[4],D=s[7],O=s[2],L=s[5],M=s[8];return o[0]=l*P+h*I+d*O,o[3]=l*S+h*z+d*L,o[6]=l*v+h*D+d*M,o[1]=f*P+m*I+x*O,o[4]=f*S+m*z+x*L,o[7]=f*v+m*D+x*M,o[2]=g*P+y*I+w*O,o[5]=g*S+y*z+w*L,o[8]=g*v+y*D+w*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8];return t*l*m-t*h*f-n*o*m+n*h*d+s*o*f-s*l*d}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],x=m*l-h*f,g=h*d-m*o,y=f*o-l*d,w=t*x+n*g+s*y;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/w;return e[0]=x*P,e[1]=(s*f-m*n)*P,e[2]=(h*n-s*l)*P,e[3]=g*P,e[4]=(m*t-s*d)*P,e[5]=(s*o-h*t)*P,e[6]=y*P,e[7]=(n*d-f*t)*P,e[8]=(l*t-n*o)*P,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,l,h){let d=Math.cos(o),f=Math.sin(o);return this.set(n*d,n*f,-n*(d*l+f*h)+l+e,-s*f,s*d,-s*(-f*l+d*h)+h+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Nc.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Nc.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Nc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Nc=new lt,ed=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),td=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function k0(){let i={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(s,o,l){return this.enabled===!1||o===l||!o||!l||(this.spaces[o].transfer===Lt&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[o].primaries!==this.spaces[l].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[l].fromXYZ)),this.spaces[l].transfer===Lt&&(s.r=is(s.r),s.g=is(s.g),s.b=is(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Xs:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,l){return s.copy(this.spaces[l].fromXYZ).multiply(this.spaces[o].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ws]:{primaries:e,whitePoint:n,transfer:Xs,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Sn},outputColorSpaceConfig:{drawingBufferColorSpace:Sn}},[Sn]:{primaries:e,whitePoint:n,transfer:Lt,toXYZ:ed,fromXYZ:td,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Sn}}}),i}var St=k0();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vr,Xo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Vr===void 0&&(Vr=$s("canvas")),Vr.width=e.width,Vr.height=e.height;let s=Vr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Vr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$s("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let l=0;l<o.length;l++)o[l]=Gi(o[l]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Gi(t[n]/255)*255):t[n]=Gi(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},z0=0,os=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Ta(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let l=0,h=s.length;l<h;l++)s[l].isDataTexture?o.push(Uc(s[l].image)):o.push(Uc(s[l]))}else o=Uc(s);n.url=o}return t||(e.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var H0=0,Oc=new j,Cn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,o=Rn,l=Cr,h=hi,d=Dn,f=i.DEFAULT_ANISOTROPY,m=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Ta(),this.name="",this.source=new os(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=l,this.anisotropy=f,this.format=h,this.internalFormat=null,this.type=d,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Oc).x}get height(){return this.source.getSize(Oc).y}get depth(){return this.source.getSize(Oc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wr:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case Go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wr:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case Go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Mu;Cn.DEFAULT_ANISOTROPY=1;var Xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,o=this.w,l=e.elements;return this.x=l[0]*t+l[4]*n+l[8]*s+l[12]*o,this.y=l[1]*t+l[5]*n+l[9]*s+l[13]*o,this.z=l[2]*t+l[6]*n+l[10]*s+l[14]*o,this.w=l[3]*t+l[7]*n+l[11]*s+l[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=yt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o,d=e.elements,f=d[0],m=d[4],x=d[8],g=d[1],y=d[5],w=d[9],P=d[2],S=d[6],v=d[10];if(Math.abs(m-g)<.01&&Math.abs(x-P)<.01&&Math.abs(w-S)<.01){if(Math.abs(m+g)<.1&&Math.abs(x+P)<.1&&Math.abs(w+S)<.1&&Math.abs(f+y+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let z=(f+1)/2,D=(y+1)/2,O=(v+1)/2,L=(m+g)/4,M=(x+P)/4,T=(w+S)/4;return z>D&&z>O?z<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(z),s=L/n,o=M/n):D>O?D<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(D),n=L/s,o=T/s):O<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(O),n=M/o,s=T/o),this.set(n,s,o,t),this}let I=Math.sqrt((S-w)*(S-w)+(x-P)*(x-P)+(g-m)*(g-m));return Math.abs(I)<.001&&(I=1),this.x=(S-w)/I,this.y=(x-P)/I,this.z=(g-m)/I,this.w=Math.acos((f+y+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(yt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$o=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Xt(0,0,e,t),this.scissorTest=!1,this.viewport=new Xt(0,0,e,t),this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=new Cn({width:e,height:t,depth:n.depth}),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let o=0,l=this.textures.length;o<l;o++){let h=this.textures[o],d=h.images?h.images[0]:h.image;d.width=e,d.height=t,d.depth=n,h.isData3DTexture!==!0&&(h.isArrayTexture=d.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new os(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends $o{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qs=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends Cn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,o,l,h,d,f,m,x,g,y,w,P,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,l,h,d,f,m,x,g,y,w,P,S)}set(e,t,n,s,o,l,h,d,f,m,x,g,y,w,P,S){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=o,v[5]=l,v[9]=h,v[13]=d,v[2]=f,v[6]=m,v[10]=x,v[14]=g,v[3]=y,v[7]=w,v[11]=P,v[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),o=1/Wr.setFromMatrixColumn(e,1).length(),l=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*l,t[9]=n[9]*l,t[10]=n[10]*l,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,o=e.z,l=Math.cos(n),h=Math.sin(n),d=Math.cos(s),f=Math.sin(s),m=Math.cos(o),x=Math.sin(o);if(e.order==="XYZ"){let g=l*m,y=l*x,w=h*m,P=h*x;t[0]=d*m,t[4]=-d*x,t[8]=f,t[1]=y+w*f,t[5]=g-P*f,t[9]=-h*d,t[2]=P-g*f,t[6]=w+y*f,t[10]=l*d}else if(e.order==="YXZ"){let g=d*m,y=d*x,w=f*m,P=f*x;t[0]=g+P*h,t[4]=w*h-y,t[8]=l*f,t[1]=l*x,t[5]=l*m,t[9]=-h,t[2]=y*h-w,t[6]=P+g*h,t[10]=l*d}else if(e.order==="ZXY"){let g=d*m,y=d*x,w=f*m,P=f*x;t[0]=g-P*h,t[4]=-l*x,t[8]=w+y*h,t[1]=y+w*h,t[5]=l*m,t[9]=P-g*h,t[2]=-l*f,t[6]=h,t[10]=l*d}else if(e.order==="ZYX"){let g=l*m,y=l*x,w=h*m,P=h*x;t[0]=d*m,t[4]=w*f-y,t[8]=g*f+P,t[1]=d*x,t[5]=P*f+g,t[9]=y*f-w,t[2]=-f,t[6]=h*d,t[10]=l*d}else if(e.order==="YZX"){let g=l*d,y=l*f,w=h*d,P=h*f;t[0]=d*m,t[4]=P-g*x,t[8]=w*x+y,t[1]=x,t[5]=l*m,t[9]=-h*m,t[2]=-f*m,t[6]=y*x+w,t[10]=g-P*x}else if(e.order==="XZY"){let g=l*d,y=l*f,w=h*d,P=h*f;t[0]=d*m,t[4]=-x,t[8]=f*m,t[1]=g*x+P,t[5]=l*m,t[9]=y*x-w,t[2]=w*x-y,t[6]=h*m,t[10]=P*x+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(G0,e,V0)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ki.crossVectors(n,Un),Ki.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ki.crossVectors(n,Un)),Ki.normalize(),ro.crossVectors(Un,Ki),s[0]=Ki.x,s[4]=ro.x,s[8]=Un.x,s[1]=Ki.y,s[5]=ro.y,s[9]=Un.y,s[2]=Ki.z,s[6]=ro.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,o=this.elements,l=n[0],h=n[4],d=n[8],f=n[12],m=n[1],x=n[5],g=n[9],y=n[13],w=n[2],P=n[6],S=n[10],v=n[14],I=n[3],z=n[7],D=n[11],O=n[15],L=s[0],M=s[4],T=s[8],Z=s[12],H=s[1],K=s[5],U=s[9],q=s[13],ie=s[2],se=s[6],fe=s[10],te=s[14],ge=s[3],oe=s[7],_e=s[11],Ue=s[15];return o[0]=l*L+h*H+d*ie+f*ge,o[4]=l*M+h*K+d*se+f*oe,o[8]=l*T+h*U+d*fe+f*_e,o[12]=l*Z+h*q+d*te+f*Ue,o[1]=m*L+x*H+g*ie+y*ge,o[5]=m*M+x*K+g*se+y*oe,o[9]=m*T+x*U+g*fe+y*_e,o[13]=m*Z+x*q+g*te+y*Ue,o[2]=w*L+P*H+S*ie+v*ge,o[6]=w*M+P*K+S*se+v*oe,o[10]=w*T+P*U+S*fe+v*_e,o[14]=w*Z+P*q+S*te+v*Ue,o[3]=I*L+z*H+D*ie+O*ge,o[7]=I*M+z*K+D*se+O*oe,o[11]=I*T+z*U+D*fe+O*_e,o[15]=I*Z+z*q+D*te+O*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],l=e[1],h=e[5],d=e[9],f=e[13],m=e[2],x=e[6],g=e[10],y=e[14],w=e[3],P=e[7],S=e[11],v=e[15],I=d*y-f*g,z=h*y-f*x,D=h*g-d*x,O=l*y-f*m,L=l*g-d*m,M=l*x-h*m;return t*(P*I-S*z+v*D)-n*(w*I-S*O+v*L)+s*(w*z-P*O+v*M)-o*(w*D-P*L+S*M)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],o=e[1],l=e[5],h=e[9],d=e[2],f=e[6],m=e[10];return t*(l*m-h*f)-n*(o*m-h*d)+s*(o*f-l*d)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],l=e[4],h=e[5],d=e[6],f=e[7],m=e[8],x=e[9],g=e[10],y=e[11],w=e[12],P=e[13],S=e[14],v=e[15],I=t*h-n*l,z=t*d-s*l,D=t*f-o*l,O=n*d-s*h,L=n*f-o*h,M=s*f-o*d,T=m*P-x*w,Z=m*S-g*w,H=m*v-y*w,K=x*S-g*P,U=x*v-y*P,q=g*v-y*S,ie=I*q-z*U+D*K+O*H-L*Z+M*T;if(ie===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let se=1/ie;return e[0]=(h*q-d*U+f*K)*se,e[1]=(s*U-n*q-o*K)*se,e[2]=(P*M-S*L+v*O)*se,e[3]=(g*L-x*M-y*O)*se,e[4]=(d*H-l*q-f*Z)*se,e[5]=(t*q-s*H+o*Z)*se,e[6]=(S*D-w*M-v*z)*se,e[7]=(m*M-g*D+y*z)*se,e[8]=(l*U-h*H+f*T)*se,e[9]=(n*H-t*U-o*T)*se,e[10]=(w*L-P*D+v*I)*se,e[11]=(x*D-m*L-y*I)*se,e[12]=(h*Z-l*K-d*T)*se,e[13]=(t*K-n*Z+s*T)*se,e[14]=(P*z-w*O-S*I)*se,e[15]=(m*O-x*z+g*I)*se,this}scale(e){let t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),o=1-n,l=e.x,h=e.y,d=e.z,f=o*l,m=o*h;return this.set(f*l+n,f*h-s*d,f*d+s*h,0,f*h+s*d,m*h+n,m*d-s*l,0,f*d-s*h,m*d+s*l,o*d*d+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,l){return this.set(1,n,o,0,e,1,l,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,o=t._x,l=t._y,h=t._z,d=t._w,f=o+o,m=l+l,x=h+h,g=o*f,y=o*m,w=o*x,P=l*m,S=l*x,v=h*x,I=d*f,z=d*m,D=d*x,O=n.x,L=n.y,M=n.z;return s[0]=(1-(P+v))*O,s[1]=(y+D)*O,s[2]=(w-z)*O,s[3]=0,s[4]=(y-D)*L,s[5]=(1-(g+v))*L,s[6]=(S+I)*L,s[7]=0,s[8]=(w+z)*M,s[9]=(S-I)*M,s[10]=(1-(g+P))*M,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let o=this.determinantAffine();if(o===0)return n.set(1,1,1),t.identity(),this;let l=Wr.set(s[0],s[1],s[2]).length(),h=Wr.set(s[4],s[5],s[6]).length(),d=Wr.set(s[8],s[9],s[10]).length();o<0&&(l=-l),ii.copy(this);let f=1/l,m=1/h,x=1/d;return ii.elements[0]*=f,ii.elements[1]*=f,ii.elements[2]*=f,ii.elements[4]*=m,ii.elements[5]*=m,ii.elements[6]*=m,ii.elements[8]*=x,ii.elements[9]*=x,ii.elements[10]*=x,t.setFromRotationMatrix(ii),n.x=l,n.y=h,n.z=d,this}makePerspective(e,t,n,s,o,l,h=Yn,d=!1){let f=this.elements,m=2*o/(t-e),x=2*o/(n-s),g=(t+e)/(t-e),y=(n+s)/(n-s),w,P;if(d)w=o/(l-o),P=l*o/(l-o);else if(h===Yn)w=-(l+o)/(l-o),P=-2*l*o/(l-o);else if(h===ss)w=-l/(l-o),P=-l*o/(l-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=g,f[12]=0,f[1]=0,f[5]=x,f[9]=y,f[13]=0,f[2]=0,f[6]=0,f[10]=w,f[14]=P,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(e,t,n,s,o,l,h=Yn,d=!1){let f=this.elements,m=2/(t-e),x=2/(n-s),g=-(t+e)/(t-e),y=-(n+s)/(n-s),w,P;if(d)w=1/(l-o),P=l/(l-o);else if(h===Yn)w=-2/(l-o),P=-(l+o)/(l-o);else if(h===ss)w=-1/(l-o),P=-o/(l-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return f[0]=m,f[4]=0,f[8]=0,f[12]=g,f[1]=0,f[5]=x,f[9]=0,f[13]=y,f[2]=0,f[6]=0,f[10]=w,f[14]=P,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Wr=new j,ii=new Bt,G0=new j(0,0,0),V0=new j(1,1,1),Ki=new j,ro=new j,Un=new j,nd=new Bt,id=new kn,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,o=s[0],l=s[4],h=s[8],d=s[1],f=s[5],m=s[9],x=s[2],g=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-m,y),this._z=Math.atan2(-l,o)):(this._x=Math.atan2(g,f),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(d,f)):(this._y=Math.atan2(-x,o),this._z=0);break;case"ZXY":this._x=Math.asin(yt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,y),this._z=Math.atan2(-l,f)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-yt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-l,f));break;case"YZX":this._z=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-m,f),this._y=Math.atan2(-x,o)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(g,f),this._y=Math.atan2(h,o)):(this._x=Math.atan2(-m,y),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return id.setFromEuler(this),this.setFromQuaternion(id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},W0=0,rd=new j,Xr=new kn,Oi=new Bt,so=new j,Os=new j,X0=new j,$0=new kn,sd=new j(1,0,0),ad=new j(0,1,0),od=new j(0,0,1),ld={type:"added"},q0={type:"removed"},$r={type:"childadded",child:null},Bc={type:"childremoved",child:null},kc=!0,zc=!0,on=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=Ta(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new j,t=new Mi,n=new kn,s=new j(1,1,1);function o(){n.setFromEuler(t,!1)}function l(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(l),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new lt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=kc,this.matrixWorldAutoUpdate=zc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.multiply(Xr),this}rotateOnWorldAxis(e,t){return Xr.setFromAxisAngle(e,t),this.quaternion.premultiply(Xr),this}rotateX(e){return this.rotateOnAxis(sd,e)}rotateY(e){return this.rotateOnAxis(ad,e)}rotateZ(e){return this.rotateOnAxis(od,e)}translateOnAxis(e,t){return rd.copy(e).applyQuaternion(this.quaternion),this.position.add(rd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(sd,e)}translateY(e){return this.translateOnAxis(ad,e)}translateZ(e){return this.translateOnAxis(od,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?so.copy(e):so.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Os,so,this.up):Oi.lookAt(so,Os,this.up),this.quaternion.setFromRotationMatrix(Oi),s&&(Oi.extractRotation(s.matrixWorld),Xr.setFromRotationMatrix(Oi),this.quaternion.premultiply(Xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(rt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ld),$r.child=e,this.dispatchEvent($r),$r.child=null):rt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(q0),Bc.child=e,this.dispatchEvent(Bc),Bc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ld),$r.child=e,this.dispatchEvent($r),$r.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let l=this.children[n].getObjectByProperty(e,t);if(l!==void 0)return l}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let o=0,l=s.length;o<l;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,e,X0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,$0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*n-o[8]*s,o[13]+=n-o[1]*t-o[5]*n-o[9]*s,o[14]+=s-o[2]*t-o[6]*n-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let o=this.children;for(let l=0,h=o.length;l<h;l++)o[l].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(h=>({...h})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(h,d){return h[d.uuid]===void 0&&(h[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);let h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){let d=h.shapes;if(Array.isArray(d))for(let f=0,m=d.length;f<m;f++){let x=d[f];o(e.shapes,x)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let h=[];for(let d=0,f=this.material.length;d<f;d++)h.push(o(e.materials,this.material[d]));s.material=h}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let h=0;h<this.children.length;h++)s.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let h=0;h<this.animations.length;h++){let d=this.animations[h];s.animations.push(o(e.animations,d))}}if(t){let h=l(e.geometries),d=l(e.materials),f=l(e.textures),m=l(e.images),x=l(e.shapes),g=l(e.skeletons),y=l(e.animations),w=l(e.nodes);h.length>0&&(n.geometries=h),d.length>0&&(n.materials=d),f.length>0&&(n.textures=f),m.length>0&&(n.images=m),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),y.length>0&&(n.animations=y),w.length>0&&(n.nodes=w)}return n.object=s,n;function l(h){let d=[];for(let f in h){let m=h[f];delete m.metadata,d.push(m)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zc=e}};on.DEFAULT_UP=new j(0,1,0);var Jn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,l=null,h=this._targetRay,d=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){l=!0;for(let P of e.hand.values()){let S=t.getJointPose(P,n),v=this._getHandJoint(f,P);S!==null&&(v.matrix.fromArray(S.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=S.radius),v.visible=S!==null}let m=f.joints["index-finger-tip"],x=f.joints["thumb-tip"],g=m.position.distanceTo(x.position),y=.02,w=.005;f.inputState.pinching&&g>y+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&g<=y-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(h.matrix.fromArray(s.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,s.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(s.linearVelocity)):h.hasLinearVelocity=!1,s.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(s.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return h!==null&&(h.visible=s!==null),d!==null&&(d.visible=o!==null),f!==null&&(f.visible=l!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Jn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},yr={h:0,s:0,l:0};function Hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ot=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=U0(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let o=n<=.5?n*(1+t):n+t-n*t,l=2*n-o;this.r=Hc(l,o,e+1/3),this.g=Hc(l,o,e),this.b=Hc(l,o,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=Sn){function n(o){o!==void 0&&parseFloat(o)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o,l=s[1],h=s[2];switch(l){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setRGB(Math.min(100,parseFloat(o[1]))/100,Math.min(100,parseFloat(o[2]))/100,Math.min(100,parseFloat(o[3]))/100,t);break;case"hsl":case"hsla":if(o=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let o=s[1],l=o.length;if(l===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(l===6)return this.setHex(parseInt(o,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Sn){let n=df[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}copyLinearToSRGB(e){return this.r=is(e.r),this.g=is(e.g),this.b=is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Sn){return St.workingToColorSpace(xn.copy(this),e),Math.round(yt(xn.r*255,0,255))*65536+Math.round(yt(xn.g*255,0,255))*256+Math.round(yt(xn.b*255,0,255))}getHexString(e=Sn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(xn.copy(this),t);let n=xn.r,s=xn.g,o=xn.b,l=Math.max(n,s,o),h=Math.min(n,s,o),d,f,m=(h+l)/2;if(h===l)d=0,f=0;else{let x=l-h;switch(f=m<=.5?x/(l+h):x/(2-l-h),l){case n:d=(s-o)/x+(s<o?6:0);break;case s:d=(o-n)/x+2;break;case o:d=(n-s)/x+4;break}d/=6}return e.h=d,e.s=f,e.l=m,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=Sn){St.workingToColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,s=xn.b;return e!==Sn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(yr),ri.s===0&&(ri.h=yr.h),yr.s===0&&(yr.h=ri.h);let n=Dc(ri.h,yr.h,t),s=Dc(ri.s,yr.s,t),o=Dc(ri.l,yr.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ot;ot.NAMES=df;var Er=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new j,Bi=new j,Gc=new j,ki=new j,qr=new j,Yr=new j,cd=new j,Vc=new j,Wc=new j,Xc=new j,$c=new Xt,qc=new Xt,Yc=new Xt,Zs=class i{constructor(e=new j,t=new j,n=new j){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){si.subVectors(s,t),Bi.subVectors(n,t),Gc.subVectors(e,t);let l=si.dot(si),h=si.dot(Bi),d=si.dot(Gc),f=Bi.dot(Bi),m=Bi.dot(Gc),x=l*f-h*h;if(x===0)return o.set(0,0,0),null;let g=1/x,y=(f*d-h*m)*g,w=(l*m-h*d)*g;return o.set(1-y-w,w,y)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,o,l,h,d){return this.getBarycoord(e,t,n,s,ki)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,ki.x),d.addScaledVector(l,ki.y),d.addScaledVector(h,ki.z),d)}static getInterpolatedAttribute(e,t,n,s,o,l){return $c.setScalar(0),qc.setScalar(0),Yc.setScalar(0),$c.fromBufferAttribute(e,t),qc.fromBufferAttribute(e,n),Yc.fromBufferAttribute(e,s),l.setScalar(0),l.addScaledVector($c,o.x),l.addScaledVector(qc,o.y),l.addScaledVector(Yc,o.z),l}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Bi.subVectors(e,t),si.cross(Bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),si.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,o=this.c,l,h;qr.subVectors(s,n),Yr.subVectors(o,n),Vc.subVectors(e,n);let d=qr.dot(Vc),f=Yr.dot(Vc);if(d<=0&&f<=0)return t.copy(n);Wc.subVectors(e,s);let m=qr.dot(Wc),x=Yr.dot(Wc);if(m>=0&&x<=m)return t.copy(s);let g=d*x-m*f;if(g<=0&&d>=0&&m<=0&&d-m>0)return l=d/(d-m),t.copy(n).addScaledVector(qr,l);Xc.subVectors(e,o);let y=qr.dot(Xc),w=Yr.dot(Xc);if(w>=0&&y<=w)return t.copy(o);let P=y*f-d*w;if(P<=0&&f>=0&&w<=0)return h=f/(f-w),t.copy(n).addScaledVector(Yr,h);let S=m*w-y*x;if(S<=0&&x-m>=0&&y-w>=0)return cd.subVectors(o,s),h=(x-m)/(x-m+(y-w)),t.copy(s).addScaledVector(cd,h);let v=1/(S+P+g);return l=P*v,h=g*v,t.copy(n).addScaledVector(qr,l).addScaledVector(Yr,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bi=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let l=0,h=o.count;l<h;l++)e.isMesh===!0?e.getVertexPosition(l,ai):ai.fromBufferAttribute(o,l),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ao.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ao.copy(n.boundingBox)),ao.applyMatrix4(e.matrixWorld),this.union(ao)}let s=e.children;for(let o=0,l=s.length;o<l;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Bs),oo.subVectors(this.max,Bs),Zr.subVectors(e.a,Bs),Jr.subVectors(e.b,Bs),Kr.subVectors(e.c,Bs),!Zc(Z0,Zr,Jr,Kr,oo)))return!1;ji.subVectors(Jr,Zr),Qi.subVectors(Kr,Jr),xr.subVectors(Zr,Kr);let t=[0,-ji.z,ji.y,0,-Qi.z,Qi.y,0,-xr.z,xr.y,ji.z,0,-ji.x,Qi.z,0,-Qi.x,xr.z,0,-xr.x,-ji.y,ji.x,0,-Qi.y,Qi.x,0,-xr.y,xr.x,0];return Zc(t,Zr,Jr,Kr,oo)?(lo.crossVectors(ji,Qi),t=[lo.x,lo.y,lo.z],Zc(t,Zr,Jr,Kr,oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},zi=[new j,new j,new j,new j,new j,new j,new j,new j],ai=new j,ao=new bi,Zr=new j,Jr=new j,Kr=new j,ji=new j,Qi=new j,xr=new j,Bs=new j,oo=new j,lo=new j,Sr=new j,Z0=[1,0,0,0,1,0,0,0,1];function Zc(i,e,t,n,s){for(let o=0,l=i.length-3;o<=l;o+=3){Sr.fromArray(i,o);let h=s.x*Math.abs(Sr.x)+s.y*Math.abs(Sr.y)+s.z*Math.abs(Sr.z),d=e.dot(Sr),f=t.dot(Sr),m=n.dot(Sr);if(Math.max(-Math.max(d,f,m),Math.min(d,f,m))>h)return!1}return!0}var sn=new j,co=new ut,J0=0,Bn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:J0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=of,this.updateRanges=[],this.gpuType=Gn,this.version=0,this._normalizationScale=e!==void 0?Nu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):O0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):B0(e,this.array)}};var Js=class extends Bn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ks=class extends Bn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends Bn{constructor(e,t,n){super(new Float32Array(e),t,n)}},K0=new bi,ks=new j,Jc=new j,Vi=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):K0.setFromPoints(e).getCenter(n);let s=0;for(let o=0,l=e.length;o<l;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ks.subVectors(e,this.center);let t=ks.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ks.copy(e.center).add(Jc)),this.expandByPoint(ks.copy(e.center).sub(Jc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},j0=0,qn=new Bt,Kc=new on,jr=new j,On=new bi,zs=new bi,_i=new j,uo=new j,ho=new j,bn=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=Ta(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(D0(e)?Ks:Js)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let o=new lt().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Kc.lookAt(e),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(jr).negate(),this.translate(jr.x,jr.y,jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,o=e.length;s<o;s++){let l=e[s];n.push(l.x,l.y,l.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let o=t[n];On.setFromBufferAttribute(o),this.morphTargetsRelative?(uo.addVectors(this.boundingBox.min,On.min),ho.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(uo),this.boundingBox.expandByPoint(ho)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&rt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){rt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let o=0,l=t.length;o<l;o++){let h=t[o];zs.setFromBufferAttribute(h),this.morphTargetsRelative?(uo.addVectors(On.min,zs.min),ho.addVectors(On.max,zs.max),On.expandByPoint(uo),On.expandByPoint(ho)):(On.expandByPoint(zs.min),On.expandByPoint(zs.max))}On.getCenter(n);let s=0;for(let o=0,l=e.count;o<l;o++)_i.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let o=0,l=t.length;o<l;o++){let h=t[o],d=this.morphTargetsRelative;for(let f=0,m=h.count;f<m;f++)_i.fromBufferAttribute(h,f),d&&(jr.fromBufferAttribute(e,f),_i.add(jr)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&rt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){rt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,o=t.uv,l=this.getAttribute("tangent");(l===void 0||l.count!==n.count)&&(l=new Bn(new Float32Array(4*n.count),4),this.setAttribute("tangent",l));let h=[],d=[],f=new Uint8Array(n.count);for(let Z=0;Z<n.count;Z++)h[Z]=new j,d[Z]=new j;let m=new j,x=new j,g=new j,y=new ut,w=new ut,P=new ut,S=new j,v=new j;function I(Z,H,K){f[Z]=f[H]=f[K]=1,m.fromBufferAttribute(n,Z),x.fromBufferAttribute(n,H),g.fromBufferAttribute(n,K),y.fromBufferAttribute(o,Z),w.fromBufferAttribute(o,H),P.fromBufferAttribute(o,K),x.sub(m),g.sub(m),w.sub(y),P.sub(y);let U=1/(w.x*P.y-P.x*w.y);isFinite(U)&&(S.copy(x).multiplyScalar(P.y).addScaledVector(g,-w.y).multiplyScalar(U),v.copy(g).multiplyScalar(w.x).addScaledVector(x,-P.x).multiplyScalar(U),h[Z].add(S),h[H].add(S),h[K].add(S),d[Z].add(v),d[H].add(v),d[K].add(v))}let z=this.groups;z.length===0&&(z=[{start:0,count:e.count}]);for(let Z=0,H=z.length;Z<H;++Z){let K=z[Z],U=K.start,q=K.count;for(let ie=U,se=Math.min(e.count,U+q);ie<se;ie+=3)I(e.getX(ie+0),e.getX(ie+1),e.getX(ie+2))}let D=new j,O=new j,L=new j,M=new j;function T(Z){L.fromBufferAttribute(s,Z),M.copy(L);let H=h[Z];D.copy(H),D.sub(L.multiplyScalar(L.dot(H))).normalize(),D.lengthSq()===0&&(Math.abs(M.x)<.9?D.set(1,0,0):D.set(0,1,0),D.crossVectors(M,D).normalize()),O.crossVectors(M,H);let U=O.dot(d[Z])<0?-1:1;l.setXYZW(Z,D.x,D.y,D.z,U)}for(let Z=0,H=n.count;Z<H;++Z)f[Z]&&T(Z);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Bn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let g=0,y=n.count;g<y;g++)n.setXYZ(g,0,0,0);let s=new j,o=new j,l=new j,h=new j,d=new j,f=new j,m=new j,x=new j;if(e)for(let g=0,y=e.count;g<y;g+=3){let w=e.getX(g+0),P=e.getX(g+1),S=e.getX(g+2);s.fromBufferAttribute(t,w),o.fromBufferAttribute(t,P),l.fromBufferAttribute(t,S),m.subVectors(l,o),x.subVectors(s,o),m.cross(x),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),f.fromBufferAttribute(n,S),h.add(m),d.add(m),f.add(m),n.setXYZ(w,h.x,h.y,h.z),n.setXYZ(P,d.x,d.y,d.z),n.setXYZ(S,f.x,f.y,f.z)}else for(let g=0,y=t.count;g<y;g+=3)s.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),l.fromBufferAttribute(t,g+2),m.subVectors(l,o),x.subVectors(s,o),m.cross(x),n.setXYZ(g+0,m.x,m.y,m.z),n.setXYZ(g+1,m.x,m.y,m.z),n.setXYZ(g+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(h,d){let f=h.array,m=h.itemSize,x=h.normalized,g=new f.constructor(d.length*m),y=0,w=0;for(let P=0,S=d.length;P<S;P++){h.isInterleavedBufferAttribute?y=d[P]*h.data.stride+h.offset:y=d[P]*m;for(let v=0;v<m;v++)g[w++]=f[y++]}return new Bn(g,m,x)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let h in s){let d=s[h],f=e(d,n);t.setAttribute(h,f)}let o=this.morphAttributes;for(let h in o){let d=[],f=o[h];for(let m=0,x=f.length;m<x;m++){let g=f[m],y=e(g,n);d.push(y)}t.morphAttributes[h]=d}t.morphTargetsRelative=this.morphTargetsRelative;let l=this.groups;for(let h=0,d=l.length;h<d;h++){let f=l[h];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let d=this.parameters;for(let f in d)d[f]!==void 0&&(e[f]=d[f]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let d in n){let f=n[d];e.data.attributes[d]=f.toJSON(e.data)}let s={},o=!1;for(let d in this.morphAttributes){let f=this.morphAttributes[d],m=[];for(let x=0,g=f.length;x<g;x++){let y=f[x];m.push(y.toJSON(e.data))}m.length>0&&(s[d]=m,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let l=this.groups;l.length>0&&(e.data.groups=JSON.parse(JSON.stringify(l)));let h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let f in s){let m=s[f];this.setAttribute(f,m.clone(t))}let o=e.morphAttributes;for(let f in o){let m=[],x=o[f];for(let g=0,y=x.length;g<y;g++)m.push(x[g].clone(t));this.morphAttributes[f]=m}this.morphTargetsRelative=e.morphTargetsRelative;let l=e.groups;for(let f=0,m=l.length;f<m;f++){let x=l[f];this.addGroup(x.start,x.count,x.materialIndex)}let h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());let d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var jc=new j,Q0=new j,ev=new lt,oi=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=jc.subVectors(n,t).cross(Q0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(jc),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let l=-(e.start.dot(this.normal)+this.constant)/o;return n===!0&&(l<0||l>1)?null:t.copy(e.start).addScaledVector(s,l)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ev.getNormalMatrix(e),s=this.coplanarPoint(jc).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},tv=0,li=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=Ta(),this.name="",this.type="Material",this.blending=_s,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=Rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(o=>o.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){let l=[];for(let h in o){let d=o[h];delete d.metadata,l.push(d)}return l}if(t){let o=s(e.textures),l=s(e.images);o.length>0&&(n.textures=o),l.length>0&&(n.images=l)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ot().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Hi=new j,Qc=new j,fo=new j,po=new j,js=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Hi.copy(this.origin).addScaledVector(this.direction,t),Hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Qc.copy(e).add(t).multiplyScalar(.5),fo.copy(t).sub(e).normalize(),po.copy(this.origin).sub(Qc);let o=e.distanceTo(t)*.5,l=-this.direction.dot(fo),h=po.dot(this.direction),d=-po.dot(fo),f=po.lengthSq(),m=Math.abs(1-l*l),x,g,y,w;if(m>0)if(x=l*d-h,g=l*h-d,w=o*m,x>=0)if(g>=-w)if(g<=w){let P=1/m;x*=P,g*=P,y=x*(x+l*g+2*h)+g*(l*x+g+2*d)+f}else g=o,x=Math.max(0,-(l*g+h)),y=-x*x+g*(g+2*d)+f;else g=-o,x=Math.max(0,-(l*g+h)),y=-x*x+g*(g+2*d)+f;else g<=-w?(x=Math.max(0,-(-l*o+h)),g=x>0?-o:Math.min(Math.max(-o,-d),o),y=-x*x+g*(g+2*d)+f):g<=w?(x=0,g=Math.min(Math.max(-o,-d),o),y=g*(g+2*d)+f):(x=Math.max(0,-(l*o+h)),g=x>0?o:Math.min(Math.max(-o,-d),o),y=-x*x+g*(g+2*d)+f);else g=l>0?-o:o,x=Math.max(0,-(l*g+h)),y=-x*x+g*(g+2*d)+f;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(Qc).addScaledVector(fo,g),y}intersectSphere(e,t){if(e.radius<0)return null;Hi.subVectors(e.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,o=e.radius*e.radius;if(s>o)return null;let l=Math.sqrt(o-s),h=n-l,d=n+l;return d<0?null:h<0?this.at(d,t):this.at(h,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,l,h,d,f=1/this.direction.x,m=1/this.direction.y,x=1/this.direction.z,g=this.origin;return f>=0?(n=(e.min.x-g.x)*f,s=(e.max.x-g.x)*f):(n=(e.max.x-g.x)*f,s=(e.min.x-g.x)*f),m>=0?(o=(e.min.y-g.y)*m,l=(e.max.y-g.y)*m):(o=(e.max.y-g.y)*m,l=(e.min.y-g.y)*m),n>l||o>s||((o>n||isNaN(n))&&(n=o),(l<s||isNaN(s))&&(s=l),x>=0?(h=(e.min.z-g.z)*x,d=(e.max.z-g.z)*x):(h=(e.max.z-g.z)*x,d=(e.min.z-g.z)*x),n>d||h>s)||((h>n||n!==n)&&(n=h),(d<s||s!==s)&&(s=d),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Hi)!==null}intersectTriangle(e,t,n,s,o){let l=this.origin,h=this.direction,d=h.x,f=h.y,m=h.z,x=e.x-l.x,g=e.y-l.y,y=e.z-l.z,w=t.x-l.x,P=t.y-l.y,S=t.z-l.z,v=n.x-l.x,I=n.y-l.y,z=n.z-l.z,D=Math.abs(d),O=Math.abs(f),L=Math.abs(m),M,T,Z,H,K,U,q,ie,se,fe,te,ge;if(D>=O&&D>=L?(Z=d,U=x,se=w,ge=v,d>=0?(M=f,T=m,H=g,K=y,q=P,ie=S,fe=I,te=z):(M=m,T=f,H=y,K=g,q=S,ie=P,fe=z,te=I)):O>=L?(Z=f,U=g,se=P,ge=I,f>=0?(M=m,T=d,H=y,K=x,q=S,ie=w,fe=z,te=v):(M=d,T=m,H=x,K=y,q=w,ie=S,fe=v,te=z)):(Z=m,U=y,se=S,ge=z,m>=0?(M=d,T=f,H=x,K=g,q=w,ie=P,fe=v,te=I):(M=f,T=d,H=g,K=x,q=P,ie=w,fe=I,te=v)),Z===0)return null;let oe=M/Z,_e=T/Z,Ue=1/Z,We=H-oe*U,ft=K-_e*U,pe=q-oe*se,Fe=ie-_e*se,ze=fe-oe*ge,He=te-_e*ge,Te=ze*Fe-He*pe,Qe=We*He-ft*ze,Ft=pe*ft-Fe*We;if(s){if(Te<0||Qe<0||Ft<0)return null}else if((Te<0||Qe<0||Ft<0)&&(Te>0||Qe>0||Ft>0))return null;let ve=Te+Qe+Ft;if(ve===0)return null;let ke=Ue*(Te*U+Qe*se+Ft*ge);return(ve>0?ke<0:ke>0)?null:this.at(ke/ve,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wn=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ud=new Bt,Mr=new js,mo=new Vi,hd=new j,go=new j,_o=new j,vo=new j,dd=new j,fd=new j,pd=new j,yo=new ut,xo=new ut,So=new ut,eu=new Xt,Mo=new Xt,md=new j,bo=new j,gt=class extends on{constructor(e=new bn,t=new wn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,o=s.attributes[e],l=s.morphAttributes[e],h=s.morphTargetsRelative;n.fromBufferAttribute(o,t);let d=this.morphTargetInfluences;if(l&&d){Mo.setScalar(0);for(let f=0,m=l.length;f<m;f++){let x=d[f];x!==0&&(eu.fromBufferAttribute(l[f],t),h?Mo.addScaledVector(eu,x):Mo.addScaledVector(eu.sub(n),x))}n.add(Mo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(o),Mr.copy(e.ray).recast(e.near),!(mo.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(mo,hd)===null||Mr.origin.distanceToSquared(hd)>(e.far-e.near)**2))&&(ud.copy(o).invert(),Mr.copy(e.ray).applyMatrix4(ud),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let s,o=this.geometry,l=this.material,h=o.index,d=o.attributes.position,f=o.attributes.uv,m=o.attributes.uv1,x=o.attributes.normal,g=o.groups,y=o.drawRange;if(h!==null)if(Array.isArray(l))for(let w=0,P=g.length;w<P;w++){let S=g[w],v=l[S.materialIndex],I=Math.max(S.start,y.start),z=Math.min(h.count,Math.min(S.start+S.count,y.start+y.count));for(let D=I,O=z;D<O;D+=3){let L=h.getX(D),M=h.getX(D+1),T=h.getX(D+2);s=wo(this,v,e,n,f,m,x,L,M,T),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,y.start),P=Math.min(h.count,y.start+y.count);for(let S=w,v=P;S<v;S+=3){let I=h.getX(S),z=h.getX(S+1),D=h.getX(S+2);s=wo(this,l,e,n,f,m,x,I,z,D),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(l))for(let w=0,P=g.length;w<P;w++){let S=g[w],v=l[S.materialIndex],I=Math.max(S.start,y.start),z=Math.min(d.count,Math.min(S.start+S.count,y.start+y.count));for(let D=I,O=z;D<O;D+=3){let L=D,M=D+1,T=D+2;s=wo(this,v,e,n,f,m,x,L,M,T),s&&(s.faceIndex=Math.floor(D/3),s.face.materialIndex=S.materialIndex,t.push(s))}}else{let w=Math.max(0,y.start),P=Math.min(d.count,y.start+y.count);for(let S=w,v=P;S<v;S+=3){let I=S,z=S+1,D=S+2;s=wo(this,l,e,n,f,m,x,I,z,D),s&&(s.faceIndex=Math.floor(S/3),t.push(s))}}}};function nv(i,e,t,n,s,o,l,h){let d;if(e.side===vn?d=n.intersectTriangle(l,o,s,!0,h):d=n.intersectTriangle(s,o,l,e.side===or,h),d===null)return null;bo.copy(h),bo.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(bo);return f<t.near||f>t.far?null:{distance:f,point:bo.clone(),object:i}}function wo(i,e,t,n,s,o,l,h,d,f){i.getVertexAttribute("position",h,go),i.getVertexAttribute("position",d,_o),i.getVertexAttribute("position",f,vo);let m=nv(i,e,t,n,go,_o,vo,md);if(m){let x=new j;Zs.getBarycoord(md,go,_o,vo,x),s&&(i.getVertexAttribute("uv",h,yo),i.getVertexAttribute("uv",d,xo),i.getVertexAttribute("uv",f,So),m.uv=new ut().addScaledVector(yo,x.x).addScaledVector(xo,x.y).addScaledVector(So,x.z)),o&&(i.getVertexAttribute("uv1",h,yo),i.getVertexAttribute("uv1",d,xo),i.getVertexAttribute("uv1",f,So),m.uv1=new ut().addScaledVector(yo,x.x).addScaledVector(xo,x.y).addScaledVector(So,x.z)),l&&(i.getVertexAttribute("normal",h,dd),i.getVertexAttribute("normal",d,fd),i.getVertexAttribute("normal",f,pd),m.normal=new j().addScaledVector(dd,x.x).addScaledVector(fd,x.y).addScaledVector(pd,x.z),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let g={a:h,b:d,c:f,normal:new j,materialIndex:0};Zs.getNormal(go,_o,vo,g.normal),m.face=g,m.barycoord=x}return m}var Qs=class extends Cn{constructor(e=null,t=1,n=1,s,o,l,h,d,f=Zt,m=Zt,x,g){super(null,l,h,d,f,m,s,o,x,g),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends Bn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Bt,gd=new Bt,Eo=[],_d=new bi,iv=new Bt,Hs=new gt,Gs=new Vi,ta=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,iv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),_d.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(_d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Gs.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Gs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,l=e*o+1;for(let h=0;h<n.length;h++)n[h]=s[l+h]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hs.geometry=this.geometry,Hs.material=this.material,Hs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gs.copy(this.boundingSphere),Gs.applyMatrix4(n),e.ray.intersectsSphere(Gs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Qr),gd.multiplyMatrices(n,Qr),Hs.matrixWorld=gd,Hs.raycast(e,Eo);for(let l=0,h=Eo.length;l<h;l++){let d=Eo[l];d.instanceId=o,d.object=this,t.push(d)}Eo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(s*this.count),s,this.count,pl,Gn));let o=this.morphTexture.source.data.data,l=0;for(let f=0;f<n.length;f++)l+=n[f];let h=this.geometry.morphTargetsRelative?1:1-l,d=s*e;return o[d]=h,o.set(n,d+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},br=new Vi,rv=new ut(.5,.5),To=new j,tr=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,o=new oi,l=new oi){this.planes=[e,t,n,s,o,l]}set(e,t,n,s,o,l){let h=this.planes;return h[0].copy(e),h[1].copy(t),h[2].copy(n),h[3].copy(s),h[4].copy(o),h[5].copy(l),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,o=e.elements,l=o[0],h=o[1],d=o[2],f=o[3],m=o[4],x=o[5],g=o[6],y=o[7],w=o[8],P=o[9],S=o[10],v=o[11],I=o[12],z=o[13],D=o[14],O=o[15];if(s[0].setComponents(f-l,y-m,v-w,O-I).normalize(),s[1].setComponents(f+l,y+m,v+w,O+I).normalize(),s[2].setComponents(f+h,y+x,v+P,O+z).normalize(),s[3].setComponents(f-h,y-x,v-P,O-z).normalize(),n)s[4].setComponents(d,g,S,D).normalize(),s[5].setComponents(f-d,y-g,v-S,O-D).normalize();else if(s[4].setComponents(f-d,y-g,v-S,O-D).normalize(),t===Yn)s[5].setComponents(f+d,y+g,v+S,O+D).normalize();else if(t===ss)s[5].setComponents(d,g,S,D).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),br.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),br.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(br)}intersectsSprite(e){br.center.set(0,0,0);let t=rv.distanceTo(e.center);return br.radius=.7071067811865476+t,br.applyMatrix4(e.matrixWorld),this.intersectsSphere(br)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(To.x=s.normal.x>0?e.max.x:e.min.x,To.y=s.normal.y>0?e.max.y:e.min.y,To.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(To)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vd=new Bt,Yo=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let o=t[s];vd.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),n[s]===void 0&&(n[s]=new tr),n[s].setFromProjectionMatrix(vd,o.coordinateSystem,o.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new tr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cs=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yd=new Bt,au=new js,Ao=new Vi,Ro=new j,na=class extends on{constructor(e=new bn,t=new cs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,o=e.params.Points.threshold,l=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=o,e.ray.intersectsSphere(Ao)===!1)return;yd.copy(s).invert(),au.copy(e.ray).applyMatrix4(yd);let h=o/s.getMaxScaleOnAxis(),d=h*h,f=n.index,x=n.attributes.position;if(f!==null){let g=Math.max(0,l.start),y=Math.min(f.count,l.start+l.count);for(let w=g,P=y;w<P;w++){let S=f.getX(w);Ro.fromBufferAttribute(x,S),xd(Ro,S,d,s,e,t,this)}}else{let g=Math.max(0,l.start),y=Math.min(x.count,l.start+l.count);for(let w=g,P=y;w<P;w++)Ro.fromBufferAttribute(x,w),xd(Ro,w,d,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,l=s.length;o<l;o++){let h=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=o}}}}};function xd(i,e,t,n,s,o,l){let h=au.distanceSqToPoint(i);if(h<t){let d=new j;au.closestPointToPoint(i,d),d.applyMatrix4(n);let f=s.ray.origin.distanceTo(d);if(f<s.near||f>s.far)return;o.push({distance:f,distanceToRay:Math.sqrt(h),point:d,index:e,face:null,faceIndex:null,barycoord:null,object:l})}}var ia=class extends Cn{constructor(e=[],t=$i,n,s,o,l,h,d,f,m){super(e,t,n,s,o,l,h,d,f,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ra=class extends Cn{constructor(e,t,n,s,o,l,h,d,f){super(e,t,n,s,o,l,h,d,f),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Wi=class extends Cn{constructor(e,t,n=ci,s,o,l,h=Zt,d=Zt,f,m=xi,x=1){if(m!==xi&&m!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:e,height:t,depth:x};super(g,s,o,l,h,d,m,n,f),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new os(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends Wi{constructor(e,t=ci,n=$i,s,o,l=Zt,h=Zt,d,f=xi){let m={width:e,height:e,depth:1},x=[m,m,m,m,m,m];super(e,e,t,n,s,o,l,h,d,f),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},aa=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Pn=class i extends bn{constructor(e=1,t=1,n=1,s=1,o=1,l=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:l};let h=this;s=Math.floor(s),o=Math.floor(o),l=Math.floor(l);let d=[],f=[],m=[],x=[],g=0,y=0;w("z","y","x",-1,-1,n,t,e,l,o,0),w("z","y","x",1,-1,n,t,-e,l,o,1),w("x","z","y",1,1,e,n,t,s,l,2),w("x","z","y",1,-1,e,n,-t,s,l,3),w("x","y","z",1,-1,e,t,n,s,o,4),w("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(d),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(m,3)),this.setAttribute("uv",new Gt(x,2));function w(P,S,v,I,z,D,O,L,M,T,Z){let H=D/M,K=O/T,U=D/2,q=O/2,ie=L/2,se=M+1,fe=T+1,te=0,ge=0,oe=new j;for(let _e=0;_e<fe;_e++){let Ue=_e*K-q;for(let We=0;We<se;We++){let ft=We*H-U;oe[P]=ft*I,oe[S]=Ue*z,oe[v]=ie,f.push(oe.x,oe.y,oe.z),oe[P]=0,oe[S]=0,oe[v]=L>0?1:-1,m.push(oe.x,oe.y,oe.z),x.push(We/M),x.push(1-_e/T),te+=1}}for(let _e=0;_e<T;_e++)for(let Ue=0;Ue<M;Ue++){let We=g+Ue+se*_e,ft=g+Ue+se*(_e+1),pe=g+(Ue+1)+se*(_e+1),Fe=g+(Ue+1)+se*_e;d.push(We,ft,Fe),d.push(ft,pe,Fe),ge+=6}h.addGroup(y,ge,Z),y+=ge,g+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var us=class i extends bn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let o=[],l=[],h=[],d=[],f=new j,m=new ut;l.push(0,0,0),h.push(0,0,1),d.push(.5,.5);for(let x=0,g=3;x<=t;x++,g+=3){let y=n+x/t*s;f.x=e*Math.cos(y),f.y=e*Math.sin(y),l.push(f.x,f.y,f.z),h.push(0,0,1),m.x=(l[g]/e+1)/2,m.y=(l[g+1]/e+1)/2,d.push(m.x,m.y)}for(let x=1;x<=t;x++)o.push(x,x+1,0);this.setIndex(o),this.setAttribute("position",new Gt(l,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},oa=class i extends bn{constructor(e=1,t=1,n=1,s=32,o=1,l=!1,h=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:l,thetaStart:h,thetaLength:d};let f=this;s=Math.floor(s),o=Math.floor(o);let m=[],x=[],g=[],y=[],w=0,P=[],S=n/2,v=0;I(),l===!1&&(e>0&&z(!0),t>0&&z(!1)),this.setIndex(m),this.setAttribute("position",new Gt(x,3)),this.setAttribute("normal",new Gt(g,3)),this.setAttribute("uv",new Gt(y,2));function I(){let D=new j,O=new j,L=0,M=(t-e)/n;for(let T=0;T<=o;T++){let Z=[],H=T/o,K=H*(t-e)+e;for(let U=0;U<=s;U++){let q=U/s,ie=q*d+h,se=Math.sin(ie),fe=Math.cos(ie);O.x=K*se,O.y=-H*n+S,O.z=K*fe,x.push(O.x,O.y,O.z),D.set(se,M,fe).normalize(),g.push(D.x,D.y,D.z),y.push(q,1-H),Z.push(w++)}P.push(Z)}for(let T=0;T<s;T++)for(let Z=0;Z<o;Z++){let H=P[Z][T],K=P[Z+1][T],U=P[Z+1][T+1],q=P[Z][T+1];(e>0||Z!==0)&&(m.push(H,K,q),L+=3),(t>0||Z!==o-1)&&(m.push(K,U,q),L+=3)}f.addGroup(v,L,0),v+=L}function z(D){let O=w,L=new ut,M=new j,T=0,Z=D===!0?e:t,H=D===!0?1:-1;for(let U=1;U<=s;U++)x.push(0,S*H,0),g.push(0,H,0),y.push(.5,.5),w++;let K=w;for(let U=0;U<=s;U++){let ie=U/s*d+h,se=Math.cos(ie),fe=Math.sin(ie);M.x=Z*fe,M.y=S*H,M.z=Z*se,x.push(M.x,M.y,M.z),g.push(0,H,0),L.x=se*.5+.5,L.y=fe*.5*H+.5,y.push(L.x,L.y),w++}for(let U=0;U<s;U++){let q=O+U,ie=K+U;D===!0?m.push(ie,ie+1,q):m.push(ie+1,ie,q),T+=3}f.addGroup(v,T,D===!0?1:2),v+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Xi=class i extends bn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let o=e/2,l=t/2,h=Math.floor(n),d=Math.floor(s),f=h+1,m=d+1,x=e/h,g=t/d,y=[],w=[],P=[],S=[];for(let v=0;v<m;v++){let I=v*g-l;for(let z=0;z<f;z++){let D=z*x-o;w.push(D,-I,0),P.push(0,0,1),S.push(z/h),S.push(1-v/d)}}for(let v=0;v<d;v++)for(let I=0;I<h;I++){let z=I+f*v,D=I+f*(v+1),O=I+1+f*(v+1),L=I+1+f*v;y.push(z,D,L),y.push(D,O,L)}this.setIndex(y),this.setAttribute("position",new Gt(w,3)),this.setAttribute("normal",new Gt(P,3)),this.setAttribute("uv",new Gt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},la=class i extends bn{constructor(e=.5,t=1,n=32,s=1,o=0,l=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:l},n=Math.max(3,n),s=Math.max(1,s);let h=[],d=[],f=[],m=[],x=e,g=(t-e)/s,y=new j,w=new ut;for(let P=0;P<=s;P++){for(let S=0;S<=n;S++){let v=o+S/n*l;y.x=x*Math.cos(v),y.y=x*Math.sin(v),d.push(y.x,y.y,y.z),f.push(0,0,1),w.x=(y.x/t+1)/2,w.y=(y.y/t+1)/2,m.push(w.x,w.y)}x+=g}for(let P=0;P<s;P++){let S=P*(n+1);for(let v=0;v<n;v++){let I=v+S,z=I,D=I+n+1,O=I+n+2,L=I+1;h.push(z,D,L),h.push(D,O,L)}}this.setIndex(h),this.setAttribute("position",new Gt(d,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var hs=class i extends bn{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,l=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:l,thetaLength:h},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let d=Math.min(l+h,Math.PI),f=0,m=[],x=new j,g=new j,y=[],w=[],P=[],S=[];for(let v=0;v<=n;v++){let I=[],z=v/n,D=l+z*h,O=e*Math.cos(D),L=Math.sqrt(e*e-O*O),M=0;v===0&&l===0?M=.5/t:v===n&&d===Math.PI&&(M=-.5/t);for(let T=0;T<=t;T++){let Z=T/t,H=s+Z*o;x.x=-L*Math.cos(H),x.y=O,x.z=L*Math.sin(H),w.push(x.x,x.y,x.z),g.copy(x).normalize(),P.push(g.x,g.y,g.z),S.push(Z+M,1-z),I.push(f++)}m.push(I)}for(let v=0;v<n;v++)for(let I=0;I<t;I++){let z=m[v][I+1],D=m[v][I],O=m[v+1][I],L=m[v+1][I+1];(v!==0||l>0)&&y.push(z,D,L),(v!==n-1||d<Math.PI)&&y.push(D,O,L)}this.setIndex(y),this.setAttribute("position",new Gt(w,3)),this.setAttribute("normal",new Gt(P,3)),this.setAttribute("uv",new Gt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ds=class i extends bn{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2,l=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o,thetaStart:l,thetaLength:h},n=Math.floor(n),s=Math.floor(s);let d=[],f=[],m=[],x=[],g=new j,y=new j,w=new j;for(let P=0;P<=n;P++){let S=l+P/n*h;for(let v=0;v<=s;v++){let I=v/s*o;y.x=(e+t*Math.cos(S))*Math.cos(I),y.y=(e+t*Math.cos(S))*Math.sin(I),y.z=t*Math.sin(S),f.push(y.x,y.y,y.z),g.x=e*Math.cos(I),g.y=e*Math.sin(I),w.subVectors(y,g).normalize(),m.push(w.x,w.y,w.z),x.push(v/s),x.push(P/n)}}for(let P=1;P<=n;P++)for(let S=1;S<=s;S++){let v=(s+1)*P+S-1,I=(s+1)*(P-1)+S-1,z=(s+1)*(P-1)+S,D=(s+1)*P+S;d.push(v,I,D),d.push(I,z,D)}this.setIndex(d),this.setAttribute("position",new Gt(f,3)),this.setAttribute("normal",new Gt(m,3)),this.setAttribute("uv",new Gt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ca=class extends li{constructor(e){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new ot(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Sd(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Sd(s[0])){let o=[];for(let l=0,h=s.length;l<h;l++)o[l]=s[l].clone();e[t][n]=o}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function Sd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sv(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Uu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var ff={clone:Ir,merge:En},av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=av,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=sv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let l=this.uniforms[s].value;l&&l.isTexture?t.uniforms[s]={type:"t",value:l.toJSON(e).uuid}:l&&l.isColor?t.uniforms[s]={type:"c",value:l.getHex()}:l&&l.isVector2?t.uniforms[s]={type:"v2",value:l.toArray()}:l&&l.isVector3?t.uniforms[s]={type:"v3",value:l.toArray()}:l&&l.isVector4?t.uniforms[s]={type:"v4",value:l.toArray()}:l&&l.isMatrix3?t.uniforms[s]={type:"m3",value:l.toArray()}:l&&l.isMatrix4?t.uniforms[s]={type:"m4",value:l.toArray()}:t.uniforms[s]={value:l}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ot().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new j().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Xt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Zo=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nr=class extends Kn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ua=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Jo=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ko=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function es(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ir=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],o=t[n-1];e:{t:{let l;n:{i:if(!(e<s)){for(let h=n+2;;){if(s===void 0){if(e<o)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===h)break;if(o=s,s=t[++n],e<s)break t}l=t.length;break n}if(!(e>=o)){let h=t[1];e<h&&(n=2,o=h);for(let d=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===d)break;if(s=o,o=t[--n-1],e>=o)break t}l=n,n=0;break n}break e}for(;n<l;){let h=n+l>>>1;e<t[h]?l=h:n=h+1}if(s=t[n],o=t[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=e*s;for(let l=0;l!==s;++l)t[l]=n[o+l];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jo=class extends ir{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:iu,endingEnd:iu}}intervalChanged_(e,t,n){let s=this.parameterPositions,o=e-2,l=e+1,h=s[o],d=s[l];if(h===void 0)switch(this.getSettings_().endingStart){case ru:o=e,h=2*t-n;break;case su:o=s.length-2,h=t+s[o]-s[o+1];break;default:o=e,h=n}if(d===void 0)switch(this.getSettings_().endingEnd){case ru:l=e,d=2*n-t;break;case su:l=1,d=n+s[1]-s[0];break;default:l=e-1,d=t}let f=(n-t)*.5,m=this.valueSize;this._weightPrev=f/(t-h),this._weightNext=f/(d-n),this._offsetPrev=o*m,this._offsetNext=l*m}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,y=this._weightNext,w=(n-t)/(s-t),P=w*w,S=P*w,v=-g*S+2*g*P-g*w,I=(1+g)*S+(-1.5-2*g)*P+(-.5+g)*w+1,z=(-1-y)*S+(1.5+y)*P+.5*w,D=y*S-y*P;for(let O=0;O!==h;++O)o[O]=v*l[m+O]+I*l[f+O]+z*l[d+O]+D*l[x+O];return o}},Qo=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=(n-t)/(s-t),x=1-m;for(let g=0;g!==h;++g)o[g]=l[f+g]*x+l[d+g]*m;return o}},el=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},tl=class extends ir{interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=e*h,f=d-h,m=this.inTangents,x=this.outTangents;if(!m||!x){let w=(n-t)/(s-t),P=1-w;for(let S=0;S!==h;++S)o[S]=l[f+S]*P+l[d+S]*w;return o}let g=h*2,y=e-1;for(let w=0;w!==h;++w){let P=l[f+w],S=l[d+w],v=y*g+w*2,I=x[v],z=x[v+1],D=e*g+w*2,O=m[D],L=m[D+1],M=cv(n,t,I,O,s);o[w]=pf(M,P,z,L,S)}return o}};function pf(i,e,t,n,s){let o=1-i;return o*o*o*e+3*o*o*i*t+3*o*i*i*n+i*i*i*s}function lv(i,e,t,n,s){let o=1-i;return 3*o*o*(t-e)+6*o*i*(n-t)+3*i*i*(s-n)}function cv(i,e,t,n,s){let o=(i-e)/(s-e);for(let l=0;l<8;l++){let h=pf(o,e,t,n,s)-i;if(Math.abs(h)<1e-10)break;let d=lv(o,e,t,n,s);if(Math.abs(d)<1e-10)break;o=Math.max(0,Math.min(1,o-h/d))}return o}var Hn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=es(t,this.TimeBufferType),this.values=es(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:es(e.times,Array),values:es(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Co(e.settings)&&(n.settings={inTangents:es(e.settings.inTangents,Array),outTangents:es(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new el(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new tl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vs:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Do:t=this.InterpolantFactoryMethodSmooth;break;case nu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vs;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Do;case this.InterpolantFactoryMethodBezier:return nu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Co(this.settings)&&(Md(this.settings.inTangents,e),Md(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Co(this.settings)&&(bd(this.settings.inTangents,e),bd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,o=0,l=s-1;for(;o!==s&&n[o]<e;)++o;for(;l!==-1&&n[l]>t;)--l;if(++l,o!==0||l!==s){o>=l&&(l=Math.max(l,1),o=l-1);let h=this.getValueSize();this.times=n.slice(o,l),this.values=this.values.slice(o*h,l*h)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(rt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,o=n.length;o===0&&(rt("KeyframeTrack: Track is empty.",this),e=!1);let l=null;for(let h=0;h!==o;h++){let d=n[h];if(typeof d=="number"&&isNaN(d)){rt("KeyframeTrack: Time is not a valid number.",this,h,d),e=!1;break}if(l!==null&&l>d){rt("KeyframeTrack: Out of order keys.",this,h,d,l),e=!1;break}l=d}if(s!==void 0&&N0(s))for(let h=0,d=s.length;h!==d;++h){let f=s[h];if(isNaN(f)){rt("KeyframeTrack: Value is not a valid number.",this,h,f),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,o=e.length-1,l=1;for(let h=1;h<o;++h){let d=!1,f=e[h],m=e[h+1];if(f!==m&&(h!==1||f!==e[0]))if(s)d=!0;else{let x=h*n,g=x-n,y=x+n;for(let w=0;w!==n;++w){let P=t[x+w];if(P!==t[g+w]||P!==t[y+w]){d=!0;break}}}if(d){if(h!==l){e[l]=e[h];let x=h*n,g=l*n;for(let y=0;y!==n;++y)t[g+y]=t[x+y]}++l}}if(o>0){e[l]=e[o];for(let h=o*n,d=l*n,f=0;f!==n;++f)t[d+f]=t[h+f];++l}return l!==e.length?(this.times=e.slice(0,l),this.values=t.slice(0,l*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Md(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function bd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=Vo;var rr=class extends Hn{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=Vs;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var nl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};nl.prototype.ValueTypeName="color";var il=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};il.prototype.ValueTypeName="number";var rl=class extends ir{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let o=this.resultBuffer,l=this.sampleValues,h=this.valueSize,d=(n-t)/(s-t),f=e*h;for(let m=f+h;f!==m;f+=4)kn.slerpFlat(o,0,l,f-h,l,f,d);return o}},ha=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Hn{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=Vs;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Hn{constructor(e,t,n,s){super(e,t,n,s)}};sl.prototype.ValueTypeName="vector";var al=class{constructor(e,t,n){let s=this,o=!1,l=0,h=0,d,f=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(m){h++,o===!1&&s.onStart!==void 0&&s.onStart(m,l,h),o=!0},this.itemEnd=function(m){l++,s.onProgress!==void 0&&s.onProgress(m,l,h),l===h&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return m=m.normalize("NFC"),d?d(m):m},this.setURLModifier=function(m){return d=m,this},this.addHandler=function(m,x){return f.push(m,x),this},this.removeHandler=function(m){let x=f.indexOf(m);return x!==-1&&f.splice(x,2),this},this.getHandler=function(m){for(let x=0,g=f.length;x<g;x+=2){let y=f[x],w=f[x+1];if(y.global&&(y.lastIndex=0),y.test(m))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},mf=new al,ol=class{constructor(e){this.manager=e!==void 0?e:mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ol.DEFAULT_MATERIAL_NAME="__DEFAULT";var fs=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},da=class extends fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},tu=new Bt,wd=new j,Ed=new j,fa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wd.setFromMatrixPosition(e.matrixWorld),t.position.copy(wd),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){tu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(tu,e.coordinateSystem,e.reversedDepth);let o=this._frameExtents,l=s?s.z/o.x:1,h=s?s.w/o.y:1,d=s?s.x/o.x:0,f=s?s.y/o.y:0;e.coordinateSystem===ss||e.reversedDepth?t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,1,0,0,0,0,1):t.set(.5*l,0,0,.5*l+d,0,.5*h,0,.5*h+f,0,0,.5,.5,0,0,0,1),t.multiply(tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Po=new j,Io=new kn,vi=new j,pa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Po,Io,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Po,Io,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Po,Io,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},er=new j,Td=new ut,Ad=new ut,Mn=class extends pa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Lc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Lc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,Td,Ad),t.subVectors(Ad,Td)}setViewOffset(e,t,n,s,o,l){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Lc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s,l=this.view;if(this.view!==null&&this.view.enabled){let d=l.fullWidth,f=l.fullHeight;o+=l.offsetX*s/d,t-=l.offsetY*n/f,s*=l.width/d,n*=l.height/f}let h=this.filmOffset;h!==0&&(o+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ou=class extends fa{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},ar=class extends fs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ou}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ma=class extends pa{constructor(e=-1,t=1,n=1,s=-1,o=.1,l=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=l,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,l){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=l,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,o=n-e,l=n+e,h=s+t,d=s-t;if(this.view!==null&&this.view.enabled){let f=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=f*this.view.offsetX,l=o+f*this.view.width,h-=m*this.view.offsetY,d=h-m*this.view.height}this.projectionMatrix.makeOrthographic(o,l,h,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},lu=class extends fa{constructor(){super(new ma(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ps=class extends fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ts=-90,ns=1,ms=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(ts,ns,e,t);s.layers=this.layers,this.add(s);let o=new Mn(ts,ns,e,t);o.layers=this.layers,this.add(o);let l=new Mn(ts,ns,e,t);l.layers=this.layers,this.add(l);let h=new Mn(ts,ns,e,t);h.layers=this.layers,this.add(h);let d=new Mn(ts,ns,e,t);d.layers=this.layers,this.add(d);let f=new Mn(ts,ns,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,o,l,h,d]=t;for(let f of t)this.remove(f);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),l.up.set(0,0,1),l.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===ss)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),l.up.set(0,0,-1),l.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[o,l,h,d,f,m]=this.children,x=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;let P=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,1,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,2,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(n,3,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(n,4,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),n.texture.mipmapsAutoUpdate=P,e.setRenderTarget(n,5,s),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),e.setRenderTarget(x,g,y),e.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},ll=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ou="\\[\\]\\.:\\/",uv=new RegExp("["+Ou+"]","g"),Bu="[^"+Ou+"]",hv="[^"+Ou.replace("\\.","")+"]",dv=/((?:WC+[\/:])*)/.source.replace("WC",Bu),fv=/(WCOD+)?/.source.replace("WCOD",hv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bu),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bu),gv=new RegExp("^"+dv+fv+pv+mv+"$"),_v=["material","materials","bones","map"],Lo=["__proto__","constructor","prototype"],cu=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uv,"")}static parseTrackName(e){let t=gv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let o=n.nodeName.substring(s+1);_v.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(o){for(let l=0;l<o.length;l++){let h=o[l];if(h.name===t||h.uuid===t)return h;let d=n(h.children);if(d)return d}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,o=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lo.includes(n)||Lo.includes(t.objectIndex)||Lo.includes(s)||Lo.includes(o)){rt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let f=t.objectIndex;switch(n){case"materials":if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){rt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){rt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let m=0;m<e.length;m++)if(e[m].name===f){f=m;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){rt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){rt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){rt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(f!==void 0){if(e[f]===void 0){rt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[f]}}let l=e[s];if(l===void 0){let f=t.nodeName;rt("PropertyBinding: Trying to update property for track: "+f+"."+s+" but it wasn't found.",e);return}let h=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?h=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(h=this.Versioning.MatrixWorldNeedsUpdate);let d=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){rt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[o]!==void 0&&(o=e.morphTargetDictionary[o])}if(l[o]===void 0){rt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}d=this.BindingType.ArrayElement,this.resolvedProperty=l,this.propertyIndex=o}else l.fromArray!==void 0&&l.toArray!==void 0?(d=this.BindingType.HasFromToArray,this.resolvedProperty=l):Array.isArray(l)?(d=this.BindingType.EntireArray,this.resolvedProperty=l):this.propertyName=s;this.getValue=this.GetterByBindingType[d],this.setValue=this.SetterByBindingTypeAndVersioning[d][h]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=cu;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mw=new Float32Array(1);var uu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let o=this.elements;return o[0]=e,o[2]=t,o[1]=n,o[3]=s,this}};function ku(i,e,t,n){let s=vv(n);switch(t){case Ru:return i*e;case pl:return i*e/s.components*s.byteLength;case ml:return i*e/s.components*s.byteLength;case cr:return i*e*2/s.components*s.byteLength;case gl:return i*e*2/s.components*s.byteLength;case Cu:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case _l:return i*e*4/s.components*s.byteLength;case ya:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:case Sl:return Math.max(i,16)*Math.max(e,8)/4;case vl:case xl:return Math.max(i,8)*Math.max(e,8)/2;case Ml:case bl:case El:case Tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wl:case ba:case Al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Xl:case $l:return Math.ceil(i/4)*Math.ceil(e/4)*8;case wa:case ql:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vv(i){switch(i){case Dn:case wu:return{byteLength:1,components:1};case vs:case Eu:case ui:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case ci:case hl:case Gn:return{byteLength:4,components:1};case Tu:case Au:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Of(){let i=null,e=!1,t=null,n=null;function s(o,l){n=i.requestAnimationFrame(s),t(o,l)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function xv(i){let e=new WeakMap;function t(d,f){let m=d.array,x=d.usage,g=m.byteLength,y=i.createBuffer();i.bindBuffer(f,y),i.bufferData(f,m,x),d.onUploadCallback();let w;if(m instanceof Float32Array)w=i.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)w=i.HALF_FLOAT;else if(m instanceof Uint16Array)w=i.UNSIGNED_SHORT;else if(m instanceof Int16Array)w=i.SHORT;else if(m instanceof Uint32Array)w=i.UNSIGNED_INT;else if(m instanceof Int32Array)w=i.INT;else if(m instanceof Int8Array)w=i.BYTE;else if(m instanceof Uint8Array)w=i.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)w=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:w,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function n(d,f,m){let x=f.array,g=f.updateRanges;if(i.bindBuffer(m,d),g.length===0)i.bufferSubData(m,0,x);else{g.sort(s);let y=0;for(let w=1;w<g.length;w++){let P=g[y],S=g[w];S.start<=P.start+P.count+1?P.count=Math.max(P.count,S.start+S.count-P.start):(++y,g[y]=S)}g.length=y+1;for(let w=0,P=g.length;w<P;w++){let S=g[w];i.bufferSubData(m,S.start*x.BYTES_PER_ELEMENT,x,S.start,S.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(d,f){return d.start-f.start}function o(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);let f=e.get(d);f&&(i.deleteBuffer(f.buffer),e.delete(d))}function h(d,f){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){let x=e.get(d);(!x||x.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}let m=e.get(d);if(m===void 0)e.set(d,t(d,f));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(m.buffer,d,f),m.version=d.version}}return{get:o,remove:l,update:h}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mv=`#ifdef USE_ALPHAHASH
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
#endif`,bv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ev=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Av=`#ifdef USE_AOMAP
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
#endif`,Rv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fv=`#ifdef USE_IRIDESCENCE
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
#endif`,Nv=`#ifdef USE_BUMPMAP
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
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ov=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wv=`#define PI 3.141592653589793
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
} // validated`,Xv=`vec3 transformedNormal = objectNormal;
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
#endif`,$v=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ey=`#ifdef USE_ENVMAP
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
#endif`,ty=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ny=`#ifdef USE_ENVMAP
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
#endif`,iy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ry=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ay=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,oy=`#ifdef USE_GRADIENTMAP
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
}`,ly=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dy=`#ifdef USE_ANISOTROPY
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
#endif`,fy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,py=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,my=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_y=`PhysicalMaterial material;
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
#endif`,vy=`uniform sampler2D dfgLUT;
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
}`,yy=`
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
#endif`,xy=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,My=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,by=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ey=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ty=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ry=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Py=`#if defined( USE_POINTS_UV )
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
#endif`,Iy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ly=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ny=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uy=`#ifdef USE_MORPHTARGETS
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
#endif`,Oy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,By=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ky=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vy=`#ifdef USE_NORMALMAP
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
#endif`,Wy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ky=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ex=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,tx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ix=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sx=`float getShadowMask() {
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
}`,ax=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ox=`#ifdef USE_SKINNING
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
#endif`,lx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cx=`#ifdef USE_SKINNING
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
#endif`,ux=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,px=`#ifdef USE_TRANSMISSION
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
#endif`,mx=`#ifdef USE_TRANSMISSION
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
#endif`,gx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sx=`uniform sampler2D t2D;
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
}`,Mx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bx=`uniform float backgroundBlurriness;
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
}`,wx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tx=`#include <common>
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
}`,Ax=`#if DEPTH_PACKING == 3200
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
}`,Rx=`#define DISTANCE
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
}`,Cx=`#define DISTANCE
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
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lx=`uniform float scale;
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
}`,Dx=`uniform vec3 diffuse;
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
}`,Fx=`#include <common>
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
}`,Nx=`uniform vec3 diffuse;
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
}`,Ux=`#define LAMBERT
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
}`,Ox=`#define LAMBERT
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
}`,Bx=`#define MATCAP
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
}`,kx=`#define MATCAP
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
}`,zx=`#define NORMAL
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
}`,Hx=`#define NORMAL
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
}`,Gx=`#define PHONG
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
}`,Vx=`#define PHONG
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
}`,Wx=`#define STANDARD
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
}`,Xx=`#define STANDARD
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
}`,$x=`#define TOON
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
}`,qx=`#define TOON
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
}`,Yx=`uniform float size;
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#include <common>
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
}`,Kx=`uniform vec3 color;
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
}`,jx=`uniform float rotation;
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
}`,Qx=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Sv,alphahash_pars_fragment:Mv,alphamap_fragment:bv,alphamap_pars_fragment:wv,alphatest_fragment:Ev,alphatest_pars_fragment:Tv,aomap_fragment:Av,aomap_pars_fragment:Rv,batching_pars_vertex:Cv,batching_vertex:Pv,begin_vertex:Iv,beginnormal_vertex:Lv,bsdfs:Dv,iridescence_fragment:Fv,bumpmap_pars_fragment:Nv,clipping_planes_fragment:Uv,clipping_planes_pars_fragment:Ov,clipping_planes_pars_vertex:Bv,clipping_planes_vertex:kv,color_fragment:zv,color_pars_fragment:Hv,color_pars_vertex:Gv,color_vertex:Vv,common:Wv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:$v,displacementmap_vertex:qv,emissivemap_fragment:Yv,emissivemap_pars_fragment:Zv,colorspace_fragment:Jv,colorspace_pars_fragment:Kv,envmap_fragment:jv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:ey,envmap_pars_vertex:ty,envmap_physical_pars_fragment:dy,envmap_vertex:ny,fog_vertex:iy,fog_pars_vertex:ry,fog_fragment:sy,fog_pars_fragment:ay,gradientmap_pars_fragment:oy,lightmap_pars_fragment:ly,lights_lambert_fragment:cy,lights_lambert_pars_fragment:uy,lights_pars_begin:hy,lights_toon_fragment:fy,lights_toon_pars_fragment:py,lights_phong_fragment:my,lights_phong_pars_fragment:gy,lights_physical_fragment:_y,lights_physical_pars_fragment:vy,lights_fragment_begin:yy,lights_fragment_maps:xy,lights_fragment_end:Sy,lightprobes_pars_fragment:My,logdepthbuf_fragment:by,logdepthbuf_pars_fragment:wy,logdepthbuf_pars_vertex:Ey,logdepthbuf_vertex:Ty,map_fragment:Ay,map_pars_fragment:Ry,map_particle_fragment:Cy,map_particle_pars_fragment:Py,metalnessmap_fragment:Iy,metalnessmap_pars_fragment:Ly,morphinstance_vertex:Dy,morphcolor_vertex:Fy,morphnormal_vertex:Ny,morphtarget_pars_vertex:Uy,morphtarget_vertex:Oy,normal_fragment_begin:By,normal_fragment_maps:ky,normal_pars_fragment:zy,normal_pars_vertex:Hy,normal_vertex:Gy,normalmap_pars_fragment:Vy,clearcoat_normal_fragment_begin:Wy,clearcoat_normal_fragment_maps:Xy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:qy,opaque_fragment:Yy,packing:Zy,premultiplied_alpha_fragment:Jy,project_vertex:Ky,dithering_fragment:jy,dithering_pars_fragment:Qy,roughnessmap_fragment:ex,roughnessmap_pars_fragment:tx,shadowmap_pars_fragment:nx,shadowmap_pars_vertex:ix,shadowmap_vertex:rx,shadowmask_pars_fragment:sx,skinbase_vertex:ax,skinning_pars_vertex:ox,skinning_vertex:lx,skinnormal_vertex:cx,specularmap_fragment:ux,specularmap_pars_fragment:hx,tonemapping_fragment:dx,tonemapping_pars_fragment:fx,transmission_fragment:px,transmission_pars_fragment:mx,uv_pars_fragment:gx,uv_pars_vertex:_x,uv_vertex:vx,worldpos_vertex:yx,background_vert:xx,background_frag:Sx,backgroundCube_vert:Mx,backgroundCube_frag:bx,cube_vert:wx,cube_frag:Ex,depth_vert:Tx,depth_frag:Ax,distance_vert:Rx,distance_frag:Cx,equirect_vert:Px,equirect_frag:Ix,linedashed_vert:Lx,linedashed_frag:Dx,meshbasic_vert:Fx,meshbasic_frag:Nx,meshlambert_vert:Ux,meshlambert_frag:Ox,meshmatcap_vert:Bx,meshmatcap_frag:kx,meshnormal_vert:zx,meshnormal_frag:Hx,meshphong_vert:Gx,meshphong_frag:Vx,meshphysical_vert:Wx,meshphysical_frag:Xx,meshtoon_vert:$x,meshtoon_frag:qx,points_vert:Yx,points_frag:Zx,shadow_vert:Jx,shadow_frag:Kx,sprite_vert:jx,sprite_frag:Qx},Ca=class extends zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pn(5,5,5),o=new wi({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ar});o.uniforms.tEquirect.value=t;let l=new gt(s,o),h=t.minFilter;return t.minFilter===Cr&&(t.minFilter=Rn),new ms(1,10,this).update(e,l),t.minFilter=h,l.geometry.dispose(),l.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let o=e.getRenderTarget();for(let l=0;l<6;l++)e.setRenderTarget(this,l),e.clear(t,n,s);e.setRenderTarget(o)}},Kl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ms(1,10,null),this._boxMesh=new gt(new Pn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===$i||e.mapping===lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,o=this._cubeCamera;s.material=n,o.renderTarget=e,o.activeMipmapLevel=t;let l=e.width>>t;e.viewport.set(0,0,l,l),o.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jl(i,e,t){return new Ca(i,{minFilter:Cr,generateMipmaps:e,type:ui,colorSpace:Ws,depthBuffer:t})}function Ss(i,e,t){return new wi({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:vn,blending:Ar,depthTest:!1,depthWrite:!1})}function gf(i){return Ss(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function _f(i){return Ss(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var eS=256,vf=256,tS=512,Gu=class{constructor(e){this._cubeMapGenerator=new Kl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,o=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,l=Math.min(Math.max(Yl(6/o),16),eS),h=Math.min(2*l,vf),d=2/h,f=2/l,m=Math.max(Math.sqrt(Math.max(o*o-f*f/3-d*d/6,0)),.25*f);n!==null&&n.width!==l&&(n.dispose(),n=null),n===null&&(n=jl(l,!1,!1),n.texture.minFilter=Rn);let x=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=nS());let g=this._blurMaterial.uniforms;return g.envMap.value=x.texture,g.falloff.value=-.5/(m*m),g.level.value=Math.log2(x.width/h),g.sourceSize.value=h,g.radius.value=l>16?Math.ceil(4*m/d):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===$i||e.mapping===lr?t[0].width||t[0].image.width:t.width/8,o=Math.min(Math.max(Yl(s),vf),tS);return this._sourceTarget!==null&&this._sourceTarget.width!==o&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jl(o,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function nS(){return Ss("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Ci={basic:{uniforms:En([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:En([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:En([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:En([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:En([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new ot(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:En([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:En([Oe.points,Oe.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:En([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:En([Oe.common,Oe.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:En([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:En([Oe.sprite,Oe.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:En([Oe.common,Oe.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:En([Oe.lights,Oe.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ci.physical={uniforms:En([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Zl={r:0,b:0,g:0},iS=new Bt,Bf=new lt;Bf.set(-1,0,0,0,1,0,0,0,1);function rS(i,e,t,n,s,o){let l=new ot(0),h=s===!0?0:1,d,f,m=null,x=0,g=null,y=new WeakMap,w=null;function P(O){let L=O.isScene===!0?O.background:null;if(L&&L.isTexture){let M=L.mapping;(M===$i||M===lr||M===_a||M===va)&&O.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=S(O):L=e.get(L)}return L}function S(O){let L=O.background,M=y.get(O);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},y.set(O,M));let T=O.backgroundBlurriness;if(M.texture!==L||M.version!==L.pmremVersion||M.blurriness!==T){let Z=L.image;if(!(Z&&(L.isCubeTexture===!0?Z.length===6&&Z.includes(void 0)===!1:Z.height>0)))return null;w===null&&(w=new Gu(i)),M.renderTarget=w.fromTexture(L,T,M.renderTarget),M.texture!==L&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),L.addEventListener("dispose",M.onTextureDispose),M.texture=L),M.version=L.pmremVersion,M.blurriness=T}return M.renderTarget.texture}function v(O){let L=!1,M=P(O);M===null?z(l,h):M&&M.isColor&&(z(M,1),L=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(i.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function I(O,L){let M=P(L);M&&M.isCubeTexture?(f===void 0&&(f=new gt(new Pn(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:Ir(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(T,Z,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(f)),f.material.uniforms.envMap.value=M,f.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(iS.makeRotationFromEuler(L.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(Bf),f.material.toneMapped=St.getTransfer(M.colorSpace)!==Lt,(m!==M||x!==M.version||g!==i.toneMapping)&&(f.material.needsUpdate=!0,m=M,x=M.version,g=i.toneMapping),f.layers.enableAll(),O.unshift(f,f.geometry,f.material,0,0,null)):M&&M.isTexture&&(d===void 0&&(d=new gt(new Xi(2,2),new wi({name:"BackgroundMaterial",uniforms:Ir(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(d)),d.material.uniforms.t2D.value=M,d.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,d.material.toneMapped=St.getTransfer(M.colorSpace)!==Lt,M.matrixAutoUpdate===!0&&M.updateMatrix(),d.material.uniforms.uvTransform.value.copy(M.matrix),(m!==M||x!==M.version||g!==i.toneMapping)&&(d.material.needsUpdate=!0,m=M,x=M.version,g=i.toneMapping),d.layers.enableAll(),O.unshift(d,d.geometry,d.material,0,0,null))}function z(O,L){O.getRGB(Zl,Uu(i)),t.buffers.color.setClear(Zl.r,Zl.g,Zl.b,L,o)}function D(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),y=new WeakMap,w!==null&&(w.dispose(),w=null)}return{getClearColor:function(){return l},setClearColor:function(O,L=1){l.set(O),h=L,z(l,h)},getClearAlpha:function(){return h},setClearAlpha:function(O){h=O,z(l,h)},render:v,addToRenderList:I,dispose:D}}function sS(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),o=s,l=!1;function h(K,U,q,ie,se){let fe=!1,te=x(K,ie,q,U);o!==te&&(o=te,f(o.object)),fe=y(K,ie,q,se),fe&&w(K,ie,q,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(fe||l)&&(l=!1,D(K,U,q,ie),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function d(){return i.createVertexArray()}function f(K){return i.bindVertexArray(K)}function m(K){return i.deleteVertexArray(K)}function x(K,U,q,ie){let se=ie.wireframe===!0,fe=n[U.id];fe===void 0&&(fe={},n[U.id]=fe);let te=K.isInstancedMesh===!0?K.id:0,ge=fe[te];ge===void 0&&(ge={},fe[te]=ge);let oe=ge[q.id];oe===void 0&&(oe={},ge[q.id]=oe);let _e=oe[se];return _e===void 0&&(_e=g(d()),oe[se]=_e),_e}function g(K){let U=[],q=[],ie=[];for(let se=0;se<t;se++)U[se]=0,q[se]=0,ie[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:q,attributeDivisors:ie,object:K,attributes:{},index:null}}function y(K,U,q,ie){let se=o.attributes,fe=U.attributes,te=0,ge=q.getAttributes();for(let oe in ge)if(ge[oe].location>=0){let Ue=se[oe],We=fe[oe];if(We===void 0&&(oe==="instanceMatrix"&&K.instanceMatrix&&(We=K.instanceMatrix),oe==="instanceColor"&&K.instanceColor&&(We=K.instanceColor)),Ue===void 0||Ue.attribute!==We||We&&Ue.data!==We.data)return!0;te++}return o.attributesNum!==te||o.index!==ie}function w(K,U,q,ie){let se={},fe=U.attributes,te=0,ge=q.getAttributes();for(let oe in ge)if(ge[oe].location>=0){let Ue=fe[oe];Ue===void 0&&(oe==="instanceMatrix"&&K.instanceMatrix&&(Ue=K.instanceMatrix),oe==="instanceColor"&&K.instanceColor&&(Ue=K.instanceColor));let We={};We.attribute=Ue,Ue&&Ue.data&&(We.data=Ue.data),se[oe]=We,te++}o.attributes=se,o.attributesNum=te,o.index=ie}function P(){let K=o.newAttributes;for(let U=0,q=K.length;U<q;U++)K[U]=0}function S(K){v(K,0)}function v(K,U){let q=o.newAttributes,ie=o.enabledAttributes,se=o.attributeDivisors;q[K]=1,ie[K]===0&&(i.enableVertexAttribArray(K),ie[K]=1),se[K]!==U&&(i.vertexAttribDivisor(K,U),se[K]=U)}function I(){let K=o.newAttributes,U=o.enabledAttributes;for(let q=0,ie=U.length;q<ie;q++)U[q]!==K[q]&&(i.disableVertexAttribArray(q),U[q]=0)}function z(K,U,q,ie,se,fe,te){te===!0?i.vertexAttribIPointer(K,U,q,se,fe):i.vertexAttribPointer(K,U,q,ie,se,fe)}function D(K,U,q,ie){P();let se=ie.attributes,fe=q.getAttributes(),te=U.defaultAttributeValues;for(let ge in fe){let oe=fe[ge];if(oe.location>=0){let _e=se[ge];if(_e===void 0&&(ge==="instanceMatrix"&&K.instanceMatrix&&(_e=K.instanceMatrix),ge==="instanceColor"&&K.instanceColor&&(_e=K.instanceColor)),_e!==void 0){let Ue=_e.normalized,We=_e.itemSize,ft=e.get(_e);if(ft===void 0)continue;let pe=ft.buffer,Fe=ft.type,ze=ft.bytesPerElement,He=Fe===i.INT||Fe===i.UNSIGNED_INT||_e.gpuType===hl;if(_e.isInterleavedBufferAttribute){let Te=_e.data,Qe=Te.isInterleavedBuffer===!0?Te.stride:Te.itemSize,Ft=_e.offset;if(Te.isInstancedInterleavedBuffer||Te.isInstancedBufferAttribute){for(let ve=0;ve<oe.locationSize;ve++)v(oe.location+ve,Te.meshPerAttribute);K.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=Te.meshPerAttribute*Te.count)}else for(let ve=0;ve<oe.locationSize;ve++)S(oe.location+ve);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ve=0;ve<oe.locationSize;ve++)z(oe.location+ve,We/oe.locationSize,Fe,Ue,Qe*ze,(Ft+We/oe.locationSize*ve)*ze,He)}else{if(_e.isInstancedBufferAttribute){for(let Te=0;Te<oe.locationSize;Te++)v(oe.location+Te,_e.meshPerAttribute);K.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Te=0;Te<oe.locationSize;Te++)S(oe.location+Te);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let Te=0;Te<oe.locationSize;Te++)z(oe.location+Te,We/oe.locationSize,Fe,Ue,We*ze,We/oe.locationSize*Te*ze,He)}}else if(te!==void 0){let Ue=te[ge];if(Ue!==void 0)switch(Ue.length){case 2:i.vertexAttrib2fv(oe.location,Ue);break;case 3:i.vertexAttrib3fv(oe.location,Ue);break;case 4:i.vertexAttrib4fv(oe.location,Ue);break;default:i.vertexAttrib1fv(oe.location,Ue)}}}}I()}function O(){Z();for(let K in n){let U=n[K];for(let q in U){let ie=U[q];for(let se in ie){let fe=ie[se];for(let te in fe)m(fe[te].object),delete fe[te];delete ie[se]}}delete n[K]}}function L(K){if(n[K.id]===void 0)return;let U=n[K.id];for(let q in U){let ie=U[q];for(let se in ie){let fe=ie[se];for(let te in fe)m(fe[te].object),delete fe[te];delete ie[se]}}delete n[K.id]}function M(K){for(let U in n){let q=n[U];for(let ie in q){let se=q[ie];if(se[K.id]===void 0)continue;let fe=se[K.id];for(let te in fe)m(fe[te].object),delete fe[te];delete se[K.id]}}}function T(K){for(let U in n){let q=n[U],ie=K.isInstancedMesh===!0?K.id:0,se=q[ie];if(se!==void 0){for(let fe in se){let te=se[fe];for(let ge in te)m(te[ge].object),delete te[ge];delete se[fe]}delete q[ie],Object.keys(q).length===0&&delete n[U]}}}function Z(){H(),l=!0,o!==s&&(o=s,f(o.object))}function H(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:h,reset:Z,resetDefaultState:H,dispose:O,releaseStatesOfGeometry:L,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:P,enableAttribute:S,disableUnusedAttributes:I}}function aS(i,e,t){let n;function s(d){n=d}function o(d,f){i.drawArrays(n,d,f),t.update(f,n,1)}function l(d,f,m){m!==0&&(i.drawArraysInstanced(n,d,f,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,f,0,m);let g=0;for(let y=0;y<m;y++)g+=f[y];t.update(g,n,1)}this.setMode=s,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function oS(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let M=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function l(M){return!(M!==hi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){let T=M===ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Dn&&M!==Gn&&!T&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function d(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp",m=d(f);m!==f&&(st("WebGLRenderer:",f,"not supported, using",m,"instead."),f=m);let x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),g=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let y=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),z=i.getParameter(i.MAX_VARYING_VECTORS),D=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:l,textureTypeReadable:h,precision:f,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:y,maxVertexTextures:w,maxTextureSize:P,maxCubemapSize:S,maxAttributes:v,maxVertexUniforms:I,maxVaryings:z,maxFragmentUniforms:D,maxSamples:O,samples:L}}function lS(i){let e=this,t=null,n=0,s=!1,o=!1,l=new oi,h=new lt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let y=x.length!==0||g||n!==0||s;return s=g,n=x.length,y},this.beginShadows=function(){o=!0,m(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(x,g){t=m(x,g,0)},this.setState=function(x,g,y){let w=x.clippingPlanes,P=x.clipIntersection,S=x.clipShadows,v=i.get(x);if(!s||w===null||w.length===0||o&&!S)o?m(null):f();else{let I=o?0:n,z=I*4,D=v.clippingState||null;d.value=D,D=m(w,g,z,y);for(let O=0;O!==z;++O)D[O]=t[O];v.clippingState=D,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=I}};function f(){d.value!==t&&(d.value=t,d.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function m(x,g,y,w){let P=x!==null?x.length:0,S=null;if(P!==0){if(S=d.value,w!==!0||S===null){let v=y+P*4,I=g.matrixWorldInverse;h.getNormalMatrix(I),(S===null||S.length<v)&&(S=new Float32Array(v));for(let z=0,D=y;z!==P;++z,D+=4)l.copy(x[z]).applyMatrix4(I,h),l.normal.toArray(S,D),S[D+3]=l.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=P,e.numIntersection=0,S}}var yf=256,cS=3,uS=20,kf=256,zf=16,hS=3,dS=new j,fS=new ot,xs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Kl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,o={}){let{size:l=256,position:h=dS}=o,d=this._renderer;this._setSize(l);let f=this._allocateTarget(),m=this._getSourceTarget(!0);t>0&&(m.texture.mipmapsAutoUpdate=!1);let x=d.autoClear,g=d.autoClearColor,y=d.autoClearDepth,w=d.autoClearStencil,P=e.background;d.autoClear=!0,d.autoClearColor=!0,d.autoClearDepth=!0,d.autoClearStencil=!0,P===null&&(e.background=d.getClearColor(fS));let S=new ms(n,s,m);return S.position.copy(h),S.update(d,e),d.autoClear=x,d.autoClearColor=g,d.autoClearDepth=y,d.autoClearStencil=w,e.background=P,t>0&&(m.texture.mipmapsAutoUpdate=!0,this._blur(f,t)),this._applyPMREM(f),f}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yf,Yl(e))}_fromTexture(e,t){e.mapping===$i||e.mapping===lr?this._setSize(e.image.length===0?yf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=jl(e,!1,!1),n=Math.log2(e)-cS;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=pS(),this._integrationMaterial=mS());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let o=this._integrationMaterial.uniforms;o.envMap.value=this._sourceTarget.texture,o.sourceLod.value=Math.log2(t/zf);for(let l=0;l<=n;l++){let h=i.lodToRoughness(l,n);if(l>n-hS)o.roughness.value=h,this._cubeMapGenerator.render(e,l,this._integrationMaterial);else{let d=h>0?Math.log2(t)+.5*Math.log2(6/(kf*Math.pow(h,4)))+.5:0;s.roughness.value=h,s.lodBias.value=d,this._cubeMapGenerator.render(e,l,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=gS());let n=this._blurMaterial,s=n.uniforms,o=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=o.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(o,0,n)}};function pS(){return Ss("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${kf}u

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
	`)}function mS(){return Ss("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zf}},`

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
	`)}function gS(){return Ss("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uS}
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
	`)}function _S(i){let e=new WeakMap,t=new WeakMap,n=null;function s(g,y=!1){return g==null?null:y?l(g):o(g)}function o(g){if(g&&g.isTexture){let y=g.mapping;if(y===_a||y===va)if(e.has(g)){let w=e.get(g).texture;return h(w,g.mapping)}else{let w=g.image;if(w&&w.height>0){let P=new Ca(w.height);return P.fromEquirectangularTexture(i,g),e.set(g,P),g.addEventListener("dispose",f),h(P.texture,g.mapping)}else return null}}return g}function l(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let y=g.mapping,w=y===_a||y===va,P=y===$i||y===lr;if(w||P){let S=t.get(g),v=S!==void 0?S.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==v)return n===null&&(n=new xs(i)),S=w?n.fromEquirectangular(g,S):n.fromCubemap(g,S),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),S.texture;if(S!==void 0)return S.texture;{let I=g.image;return w&&I&&I.height>0||P&&I&&d(I)?(n===null&&(n=new xs(i)),S=w?n.fromEquirectangular(g):n.fromCubemap(g),S.texture.pmremVersion=g.pmremVersion,t.set(g,S),g.addEventListener("dispose",m),S.texture):null}}}return g}function h(g,y){return y===_a?g.mapping=$i:y===va&&(g.mapping=lr),g}function d(g){let y=0,w=6;for(let P=0;P<w;P++)g[P]!==void 0&&y++;return y===w}function f(g){let y=g.target;y.removeEventListener("dispose",f);let w=e.get(y);w!==void 0&&(e.delete(y),w.dispose())}function m(g){let y=g.target;y.removeEventListener("dispose",m);let w=t.get(y);w!==void 0&&(t.delete(y),w.dispose())}function x(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function vS(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function yS(i,e,t,n){let s={},o=new WeakMap,l=new FinalizationRegistry(w=>delete s[w]);function h(w){d(w.target)}function d(w){w.index!==null&&e.remove(w.index);for(let S in w.attributes)e.remove(w.attributes[S]);w.removeEventListener("dispose",h),delete s[w.id],l.unregister(w);let P=o.get(w);P&&(e.remove(P),o.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,t.memory.geometries--}function f(w,P){return s[P.id]!==void 0||(P.addEventListener("dispose",h),s[P.id]=new WeakRef(P),l.register(P,P.id,P),t.memory.geometries++),P}function m(w){let P=w.attributes;for(let S in P)e.update(P[S],i.ARRAY_BUFFER)}function x(w){let P=w.index,S=w.attributes.position,v=0;if(S===void 0)return;let I=P!==null?P.count:S.count-1,z=S.count>=65535?Ks:Js,D=new z(Math.ceil(I/3)*6,1),O=D.array;if(P!==null){let M=P.array;v=P.version;for(let T=0,Z=0;T<I;T+=3){let H=M[T+0],K=M[T+1],U=M[T+2];O[Z++]=H,O[Z++]=K,O[Z++]=K,O[Z++]=U,O[Z++]=U,O[Z++]=H}}else{v=S.version;for(let M=0,T=0;M<I;M+=3){let Z=M+0,H=M+1,K=M+2;O[T++]=Z,O[T++]=H,O[T++]=H,O[T++]=K,O[T++]=K,O[T++]=Z}}D.version=v;let L=o.get(w);L&&e.remove(L),o.set(w,D)}function g(w){let P=o.get(w);if(P){let S=w.index;S!==null&&P.version<S.version&&x(w)}else x(w);return o.get(w)}function y(){for(let w in s){let P=s[w].deref();P!==void 0&&d(P)}}return{get:f,update:m,getWireframeAttribute:g,dispose:y}}function xS(i,e,t){let n;function s(x){n=x}let o,l;function h(x){o=x.type,l=x.bytesPerElement}function d(x,g){i.drawElements(n,g,o,x*l),t.update(g,n,1)}function f(x,g,y){y!==0&&(i.drawElementsInstanced(n,g,o,x*l,y),t.update(g,n,y))}function m(x,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,o,x,0,y);let P=0;for(let S=0;S<y;S++)P+=g[S];t.update(P,n,1)}this.setMode=s,this.setIndex=h,this.render=d,this.renderInstances=f,this.renderMultiDraw=m}function SS(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,l,h){switch(t.calls++,l){case i.TRIANGLES:t.triangles+=h*(o/3);break;case i.LINES:t.lines+=h*(o/2);break;case i.LINE_STRIP:t.lines+=h*(o-1);break;case i.LINE_LOOP:t.lines+=h*o;break;case i.POINTS:t.points+=h*o;break;default:rt("WebGLInfo: Unknown draw mode:",l);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function MS(i,e,t){let n=new WeakMap,s=new Xt;function o(l,h,d){let f=l.morphTargetInfluences,m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=m!==void 0?m.length:0,g=n.get(h);if(g===void 0||g.count!==x){let Z=function(){M.dispose(),n.delete(h),h.removeEventListener("dispose",Z)};g!==void 0&&g.texture.dispose();let y=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,P=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],I=h.morphAttributes.color||[],z=0;y===!0&&(z=1),w===!0&&(z=2),P===!0&&(z=3);let D=h.attributes.position.count*z,O=1;D>e.maxTextureSize&&(O=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let L=new Float32Array(D*O*4*x),M=new qs(L,D,O,x);M.type=Gn,M.needsUpdate=!0;let T=z*4;for(let H=0;H<x;H++){let K=S[H],U=v[H],q=I[H],ie=D*O*4*H;for(let se=0;se<K.count;se++){let fe=se*T;y===!0&&(s.fromBufferAttribute(K,se),L[ie+fe+0]=s.x,L[ie+fe+1]=s.y,L[ie+fe+2]=s.z,L[ie+fe+3]=0),w===!0&&(s.fromBufferAttribute(U,se),L[ie+fe+4]=s.x,L[ie+fe+5]=s.y,L[ie+fe+6]=s.z,L[ie+fe+7]=0),P===!0&&(s.fromBufferAttribute(q,se),L[ie+fe+8]=s.x,L[ie+fe+9]=s.y,L[ie+fe+10]=s.z,L[ie+fe+11]=q.itemSize===4?s.w:1)}}g={count:x,texture:M,size:new ut(D,O)},n.set(h,g),h.addEventListener("dispose",Z)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)d.getUniforms().setValue(i,"morphTexture",l.morphTexture,t);else{let y=0;for(let P=0;P<f.length;P++)y+=f[P];let w=h.morphTargetsRelative?1:1-y;d.getUniforms().setValue(i,"morphTargetBaseInfluence",w),d.getUniforms().setValue(i,"morphTargetInfluences",f)}d.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:o}}function bS(i,e,t,n,s){let o=new WeakMap;function l(f){let m=s.render.frame,x=f.geometry,g=e.get(f,x);if(o.get(g)!==m&&(e.update(g),o.set(g,m)),f.isInstancedMesh&&(f.hasEventListener("dispose",d)===!1&&f.addEventListener("dispose",d),o.get(f)!==m&&(t.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&t.update(f.instanceColor,i.ARRAY_BUFFER),o.set(f,m))),f.isSkinnedMesh){let y=f.skeleton;o.get(y)!==m&&(y.update(),o.set(y,m))}return g}function h(){o=new WeakMap}function d(f){let m=f.target;m.removeEventListener("dispose",d),n.releaseStatesOfObject(m),t.remove(m.instanceMatrix),m.instanceColor!==null&&t.remove(m.instanceColor)}return{update:l,dispose:h}}var wS={[gu]:"LINEAR_TONE_MAPPING",[_u]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[ga]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[yu]:"CUSTOM_TONE_MAPPING"};function ES(i,e,t,n,s,o){let l=new zn(e,t,{type:i,depthBuffer:s,stencilBuffer:o,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),h=null,d=null,f=null,m=new bn;m.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),m.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let x=new Zo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new gt(m,x),y=new ma(-1,1,1,-1,0,1),w=null,P=null,S=!1,v,I=null,z=[],D=!1,O=performance.now();this.setSize=function(L,M){l.setSize(L,M),h!==null&&h.setSize(L,M),d!==null&&d.setSize(L,M);for(let T=0;T<z.length;T++){let Z=z[T];Z.setSize&&Z.setSize(L,M)}},this.setEffects=function(L){z=L,D=z.length>0&&z[0].isRenderPass===!0;let M=l.width,T=l.height;z.length>0&&h===null&&(h=new zn(M,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}),d=new zn(M,T,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let Z=s===!0&&z.some(H=>H.needsDepthTexture===!0);Z!==(l.depthTexture!==null)&&(Z===!0&&f===null&&(f=new Wi(M,T),o===!0&&(f.format=Ai,f.type=Pr)),l.dispose(),l.depthTexture=Z?f:null,l.resolveDepthBuffer=Z,l.storeMultisampledDepthBuffer=Z);for(let H=0;H<z.length;H++){let K=z[H];K.setSize&&K.setSize(M,T),Z&&K.needsDepthTexture===!0&&K.setDepthTexture&&K.setDepthTexture(f)}},this.begin=function(L,M){if(S||L.toneMapping===Ti&&z.length===0)return!1;if(I=M,M!==null){let T=M.width,Z=M.height;(l.width!==T||l.height!==Z)&&this.setSize(T,Z)}return D===!1&&L.setRenderTarget(l),v=L.toneMapping,L.toneMapping=Ti,!0},this.hasRenderPass=function(){return D},this.end=function(L){L.toneMapping=v,S=!0;let M=performance.now(),T=(M-O)/1e3;O=M;let Z=l,H=h;for(let K=0;K<z.length;K++){let U=z[K];U.enabled!==!1&&(U.render(L,H,Z,T),U.needsSwap!==!1&&(Z=H,H=H===h?d:h))}if(w!==L.outputColorSpace||P!==L.toneMapping){w=L.outputColorSpace,P=L.toneMapping,x.defines={},St.getTransfer(w)===Lt&&(x.defines.SRGB_TRANSFER="");let K=wS[P];K&&(x.defines[K]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=Z.texture,L.setRenderTarget(I),L.render(g,y),I=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){l.dispose(),h!==null&&h.dispose(),d!==null&&d.dispose(),f!==null&&f.dispose(),m.dispose(),x.dispose()}}var Hf=new Cn,Gf=new Wi(1,1),Vf=new sa(1),Wf=new qs,Xf=new qo,$f=new ia,xf=[],Sf=[],Mf=new Float32Array(16),bf=new Float32Array(9),wf=new Float32Array(4);function Ms(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,o=xf[s];if(o===void 0&&(o=new Float32Array(s),xf[s]=o),e!==0){n.toArray(o,0);for(let l=1,h=0;l!==e;++l)h+=t,i[l].toArray(o,h)}return o}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ec(i,e){let t=Sf[e];t===void 0&&(t=new Int32Array(e),Sf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function TS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function AS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function RS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function CS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function PS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;wf.set(n),i.uniformMatrix2fv(this.addr,!1,wf),cn(t,n)}}function IS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),cn(t,n)}}function LS(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),cn(t,n)}}function DS(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function FS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function NS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function US(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function OS(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function BS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function kS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function zS(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function tc(i){return i.version===0&&(i.compareFunction=Lu,i.needsUpdate=!0),i}function HS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?o=tc(Gf):o=Hf,t.setTexture2D(e||o,s)}function GS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Xf,s)}function VS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_CUBE_SHADOW?o=tc(Vf):o=$f,t.setTextureCube(e||o,s)}function WS(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Wf,s)}function XS(i){switch(i){case 5126:return TS;case 35664:return AS;case 35665:return RS;case 35666:return CS;case 35674:return PS;case 35675:return IS;case 35676:return LS;case 5124:case 35670:return DS;case 35667:case 35671:return FS;case 35668:case 35672:return NS;case 35669:case 35673:return US;case 5125:return OS;case 36294:return BS;case 36295:return kS;case 36296:return zS;case 35678:case 36198:case 36298:case 36306:case 35682:return HS;case 35679:case 36299:case 36307:return GS;case 35680:case 36300:case 36308:case 36293:return VS;case 36289:case 36303:case 36311:case 36292:return WS}}function $S(i,e){i.uniform1fv(this.addr,e)}function qS(i,e){let t=Ms(e,this.size,2);i.uniform2fv(this.addr,t)}function YS(i,e){let t=Ms(e,this.size,3);i.uniform3fv(this.addr,t)}function ZS(i,e){let t=Ms(e,this.size,4);i.uniform4fv(this.addr,t)}function JS(i,e){let t=Ms(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function KS(i,e){let t=Ms(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jS(i,e){let t=Ms(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function QS(i,e){i.uniform1iv(this.addr,e)}function eM(i,e){i.uniform2iv(this.addr,e)}function tM(i,e){i.uniform3iv(this.addr,e)}function nM(i,e){i.uniform4iv(this.addr,e)}function iM(i,e){i.uniform1uiv(this.addr,e)}function rM(i,e){i.uniform2uiv(this.addr,e)}function sM(i,e){i.uniform3uiv(this.addr,e)}function aM(i,e){i.uniform4uiv(this.addr,e)}function oM(i,e,t){let n=this.cache,s=e.length,o=ec(t,s);ln(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));let l;this.type===i.SAMPLER_2D_SHADOW?l=tc(Gf):l=Hf;for(let h=0;h!==s;++h)t.setTexture2D(e[h]||l,o[h])}function lM(i,e,t){let n=this.cache,s=e.length,o=ec(t,s);ln(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let l=0;l!==s;++l)t.setTexture3D(e[l]||Xf,o[l])}function cM(i,e,t){let n=this.cache,s=e.length,o=ec(t,s);ln(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));let l;this.type===i.SAMPLER_CUBE_SHADOW?l=tc(Vf):l=$f;for(let h=0;h!==s;++h)t.setTextureCube(e[h]||l,o[h])}function uM(i,e,t){let n=this.cache,s=e.length,o=ec(t,s);ln(n,o)||(i.uniform1iv(this.addr,o),cn(n,o));for(let l=0;l!==s;++l)t.setTexture2DArray(e[l]||Wf,o[l])}function hM(i){switch(i){case 5126:return $S;case 35664:return qS;case 35665:return YS;case 35666:return ZS;case 35674:return JS;case 35675:return KS;case 35676:return jS;case 5124:case 35670:return QS;case 35667:case 35671:return eM;case 35668:case 35672:return tM;case 35669:case 35673:return nM;case 5125:return iM;case 36294:return rM;case 36295:return sM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return oM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return cM;case 36289:case 36303:case 36311:case 36292:return uM}}var Vu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=XS(t.type)}},Wu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hM(t.type)}},Xu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let o=0,l=s.length;o!==l;++o){let h=s[o];h.setValue(e,t[h.id],n)}}},zu=/(\w+)(\])?(\[|\.)?/g;function Ef(i,e){i.seq.push(e),i.map[e.id]=e}function dM(i,e,t){let n=i.name,s=n.length;for(zu.lastIndex=0;;){let o=zu.exec(n),l=zu.lastIndex,h=o[1],d=o[2]==="]",f=o[3];if(d&&(h=h|0),f===void 0||f==="["&&l+2===s){Ef(t,f===void 0?new Vu(h,i,e):new Wu(h,i,e));break}else{let x=t.map[h];x===void 0&&(x=new Xu(h),Ef(t,x)),t=x}}}var ys=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let l=0;l<n;++l){let h=e.getActiveUniform(t,l),d=e.getUniformLocation(t,h.name);dM(h,d,this)}let s=[],o=[];for(let l of this.seq)l.type===e.SAMPLER_2D_SHADOW||l.type===e.SAMPLER_CUBE_SHADOW||l.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(l):o.push(l);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,n,s){let o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,l=t.length;o!==l;++o){let h=t[o],d=n[h.id];d.needsUpdate!==!1&&h.setValue(e,d.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,o=e.length;s!==o;++s){let l=e[s];l.id in t&&n.push(l)}return n}};function Tf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var fM=37297,pM=0;function mM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let l=s;l<o;l++){let h=l+1;n.push(`${h===e?">":" "} ${h}: ${t[l]}`)}return n.join(`
`)}var Af=new lt;function gM(i){St._getMatrix(Af,St.workingColorSpace,i);let e=`mat3( ${Af.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case Xs:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Rf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),o=(i.getShaderInfoLog(e)||"").trim();if(n&&o==="")return"";let l=/ERROR: 0:(\d+)/.exec(o);if(l){let h=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+mM(i.getShaderSource(e),h)}else return o}function _M(i,e){let t=gM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var vM={[gu]:"Linear",[_u]:"Reinhard",[vu]:"Cineon",[ga]:"ACESFilmic",[xu]:"AgX",[Su]:"Neutral",[yu]:"Custom"};function yM(i,e){let t=vM[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Jl=new j;function xM(){St.getLuminanceCoefficients(Jl);let i=Jl.x.toFixed(4),e=Jl.y.toFixed(4),t=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function SM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ra).join(`
`)}function MM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let o=i.getActiveAttrib(e,s),l=o.name,h=1;o.type===i.FLOAT_MAT2&&(h=2),o.type===i.FLOAT_MAT3&&(h=3),o.type===i.FLOAT_MAT4&&(h=4),t[l]={type:o.type,location:i.getAttribLocation(e,l),locationSize:h}}return t}function Ra(i){return i!==""}function Cf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Pf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(wM,EM)}function EM(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $u(t)}var TM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(TM,AM)}function AM(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Lf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var RM={[Tr]:"SHADOWMAP_TYPE_PCF",[gs]:"SHADOWMAP_TYPE_VSM"};function CM(i){return RM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[lr]:"ENVMAP_MODE_REFRACTION"};function IM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var LM={[cl]:"ENVMAP_BLENDING_MULTIPLY",[Zd]:"ENVMAP_BLENDING_MIX",[Jd]:"ENVMAP_BLENDING_ADD"};function DM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":LM[i.combine]||"ENVMAP_BLENDING_NONE"}function FM(i,e,t,n){let s=i.getContext(),o=t.defines,l=t.vertexShader,h=t.fragmentShader,d=CM(t),f=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",m=IM(t),x=DM(t),g=SM(t),y=MM(o),w=s.createProgram(),P,S,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(P=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ra).join(`
`),P.length>0&&(P+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y].filter(Ra).join(`
`),S.length>0&&(S+=`
`)):(P=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ra).join(`
`),S=[Lf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,y,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+m:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?_t.tonemapping_pars_fragment:"",t.toneMapping!==Ti?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),xM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ra).join(`
`)),l=$u(l),l=Cf(l,t),l=Pf(l,t),h=$u(h),h=Cf(h,t),h=Pf(h,t),l=If(l),h=If(h),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,P=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,S=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let I=v+P+l,z=v+S+h,D=Tf(s,s.VERTEX_SHADER,I),O=Tf(s,s.FRAGMENT_SHADER,z);s.attachShader(w,D),s.attachShader(w,O),t.index0AttributeName!==void 0?s.bindAttribLocation(w,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function L(H){if(i.debug.checkShaderErrors){let K=s.getProgramInfoLog(w)||"",U=s.getShaderInfoLog(D)||"",q=s.getShaderInfoLog(O)||"",ie=K.trim(),se=U.trim(),fe=q.trim(),te=!0,ge=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(te=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,D,O);else{let oe=Rf(s,D,"vertex"),_e=Rf(s,O,"fragment");rt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ie+`
`+oe+`
`+_e)}else ie!==""?st("WebGLProgram: Program Info Log:",ie):(se===""||fe==="")&&(ge=!1);ge&&(H.diagnostics={runnable:te,programLog:ie,vertexShader:{log:se,prefix:P},fragmentShader:{log:fe,prefix:S}})}s.deleteShader(D),s.deleteShader(O),M=new ys(s,w),T=bM(s,w)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let Z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(w,fM)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pM++,this.cacheKey=e,this.usedTimes=1,this.program=w,this.vertexShader=D,this.fragmentShader=O,this}var NM=0,qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yu(e),t.set(e,n)),n}},Yu=class{constructor(e){this.id=NM++,this.code=e,this.usedTimes=0}};function UM(i){return i===cr||i===ba||i===wa}function OM(i,e,t,n,s,o){let l=new Ys,h=new qu,d=new Set,f=[],m=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return d.add(M),M===0?"uv":`uv${M}`}function w(M,T,Z,H,K,U){let q=H.fog,ie=K.geometry,se=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?H.environment:null,fe=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,te=e.get(M.envMap||se,fe),ge=g[M.type],oe=n.precision;M.precision!==null&&(oe=n.getMaxPrecision(M.precision),oe!==M.precision&&st("WebGLProgram.getParameters:",M.precision,"not supported, using",oe,"instead."));let _e=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Ue=_e!==void 0?_e.length:0,We=0;ie.morphAttributes.position!==void 0&&(We=1),ie.morphAttributes.normal!==void 0&&(We=2),ie.morphAttributes.color!==void 0&&(We=3);let ft,pe,Fe,ze;if(ge){let Re=Ci[ge];ft=Re.vertexShader,pe=Re.fragmentShader}else{ft=M.vertexShader,pe=M.fragmentShader;let Re=h.getVertexShaderStage(M),ct=h.getFragmentShaderStage(M);h.update(M,Re,ct),Fe=Re.id,ze=ct.id}let He=i.getRenderTarget(),Te=i.state.buffers.depth.getReversed(),Qe=K.isInstancedMesh===!0,Ft=K.isBatchedMesh===!0,ve=!!M.map,ke=!!M.matcap,kt=!!te,pt=kt&&te.isPMREMTexture===!0,Nt=!!M.aoMap,$t=!!M.lightMap,hn=!!M.bumpMap&&M.wireframe===!1,zt=!!M.normalMap,Fn=!!M.displacementMap,an=!!M.emissiveMap,Tn=!!M.metalnessMap,en=!!M.roughnessMap,dn=M.anisotropy>0,W=M.clearcoat>0,tn=M.diffuseRoughness>0,Ut=M.dispersion>0,Dt=M.retroreflectivity>0,Ee=M.iridescence>0,wt=M.sheen>0,Ke=M.transmission>0,at=dn&&!!M.anisotropyMap,F=W&&!!M.clearcoatMap,R=W&&!!M.clearcoatNormalMap,ne=W&&!!M.clearcoatRoughnessMap,Me=tn&&!!M.diffuseRoughnessMap,me=Ee&&!!M.iridescenceMap,Ae=Ee&&!!M.iridescenceThicknessMap,Ie=wt&&!!M.sheenColorMap,ce=wt&&!!M.sheenRoughnessMap,ue=!!M.specularMap,Ce=!!M.specularColorMap,Ve=!!M.specularIntensityMap,B=Ke&&!!M.transmissionMap,le=Ke&&!!M.thicknessMap,ye=!!M.gradientMap,Y=!!M.alphaMap,J=M.alphaTest>0,Pe=!!M.alphaHash,et=!!M.extensions,xe=Ti;M.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(xe=i.toneMapping);let nt=pt?te.isCompressedCubeTexture?te.image[0].mipmaps:te.mipmaps:null,Ye={shaderID:ge,shaderType:M.type,shaderName:M.name,vertexShader:ft,fragmentShader:pe,defines:M.defines,customVertexShaderID:Fe,customFragmentShaderID:ze,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:oe,batching:Ft,batchingColor:Ft&&K._colorsTexture!==null,instancing:Qe,instancingColor:Qe&&K.instanceColor!==null,instancingMorph:Qe&&K.morphTexture!==null,outputColorSpace:He===null?i.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:ve,matcap:ke,envMap:kt,envMapMode:kt&&te.mapping,envMapPMREM:pt,envMapMaxLod:pt?nt.length-1:null,envMapSize:pt?nt[0].width:null,aoMap:Nt,lightMap:$t,bumpMap:hn,normalMap:zt,displacementMap:Fn,emissiveMap:an,normalMapObjectSpace:zt&&M.normalMapType===Qd,normalMapTangentSpace:zt&&M.normalMapType===Ea,packedNormalMap:zt&&M.normalMapType===Ea&&UM(M.normalMap.format),metalnessMap:Tn,roughnessMap:en,anisotropy:dn,anisotropyMap:at,clearcoat:W,clearcoatMap:F,clearcoatNormalMap:R,clearcoatRoughnessMap:ne,diffuseRoughness:tn,diffuseRoughnessMap:Me,dispersion:Ut,retroreflection:Dt,iridescence:Ee,iridescenceMap:me,iridescenceThicknessMap:Ae,sheen:wt,sheenColorMap:Ie,sheenRoughnessMap:ce,specularMap:ue,specularColorMap:Ce,specularIntensityMap:Ve,transmission:Ke,transmissionMap:B,thicknessMap:le,gradientMap:ye,opaque:M.transparent===!1&&M.blending===_s&&M.alphaToCoverage===!1,alphaMap:Y,alphaTest:J,alphaHash:Pe,combine:M.combine,mapUv:ve&&y(M.map.channel),aoMapUv:Nt&&y(M.aoMap.channel),lightMapUv:$t&&y(M.lightMap.channel),bumpMapUv:hn&&y(M.bumpMap.channel),normalMapUv:zt&&y(M.normalMap.channel),displacementMapUv:Fn&&y(M.displacementMap.channel),emissiveMapUv:an&&y(M.emissiveMap.channel),metalnessMapUv:Tn&&y(M.metalnessMap.channel),roughnessMapUv:en&&y(M.roughnessMap.channel),anisotropyMapUv:at&&y(M.anisotropyMap.channel),clearcoatMapUv:F&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:R&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&y(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&y(M.diffuseRoughnessMap.channel),iridescenceMapUv:me&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:ce&&y(M.sheenRoughnessMap.channel),specularMapUv:ue&&y(M.specularMap.channel),specularColorMapUv:Ce&&y(M.specularColorMap.channel),specularIntensityMapUv:Ve&&y(M.specularIntensityMap.channel),transmissionMapUv:B&&y(M.transmissionMap.channel),thicknessMapUv:le&&y(M.thicknessMap.channel),alphaMapUv:Y&&y(M.alphaMap.channel),vertexTangents:!!ie.attributes.tangent&&(zt||dn),vertexNormals:!!ie.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!ie.attributes.uv&&(ve||Y),fog:!!q,useFog:M.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||ie.attributes.normal===void 0&&zt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Te,skinning:K.isSkinnedMesh===!0,hasPositionAttribute:ie.attributes.position!==void 0,morphTargets:ie.morphAttributes.position!==void 0,morphNormals:ie.morphAttributes.normal!==void 0,morphColors:ie.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:We,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Re=>Re.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ve&&M.map.isVideoTexture===!0&&St.getTransfer(M.map.colorSpace)===Lt,decodeVideoTextureEmissive:an&&M.emissiveMap.isVideoTexture===!0&&St.getTransfer(M.emissiveMap.colorSpace)===Lt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===vn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:et&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&M.extensions.multiDraw===!0||Ft)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ye.vertexUv1s=d.has(1),Ye.vertexUv2s=d.has(2),Ye.vertexUv3s=d.has(3),d.clear(),Ye}function P(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let Z in M.defines)T.push(Z),T.push(M.defines[Z]);return M.isRawShaderMaterial===!1&&(S(T,M),v(T,M)),T.push(M.customProgramCacheKey),T.join()}function S(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function v(M,T){l.disableAll(),T.instancing&&l.enable(0),T.instancingColor&&l.enable(1),T.instancingMorph&&l.enable(2),T.matcap&&l.enable(3),T.envMap&&l.enable(4),T.normalMapObjectSpace&&l.enable(5),T.normalMapTangentSpace&&l.enable(6),T.clearcoat&&l.enable(7),T.iridescence&&l.enable(8),T.alphaTest&&l.enable(9),T.vertexColors&&l.enable(10),T.vertexAlphas&&l.enable(11),T.vertexUv1s&&l.enable(12),T.vertexUv2s&&l.enable(13),T.vertexUv3s&&l.enable(14),T.vertexTangents&&l.enable(15),T.anisotropy&&l.enable(16),T.alphaHash&&l.enable(17),T.batching&&l.enable(18),T.dispersion&&l.enable(19),T.retroreflection&&l.enable(24),T.diffuseRoughness&&l.enable(25),T.batchingColor&&l.enable(20),T.gradientMap&&l.enable(21),T.packedNormalMap&&l.enable(22),T.vertexNormals&&l.enable(23),M.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reversedDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),T.numLightProbeGrids>0&&l.enable(22),T.hasPositionAttribute&&l.enable(23),M.push(l.mask)}function I(M){let T=g[M.type],Z;if(T){let H=Ci[T];Z=ff.clone(H.uniforms)}else Z=M.uniforms;return Z}function z(M,T){let Z=m.get(T);return Z!==void 0?++Z.usedTimes:(Z=new FM(i,T,M,s),f.push(Z),m.set(T,Z)),Z}function D(M){if(--M.usedTimes===0){let T=f.indexOf(M);f[T]=f[f.length-1],f.pop(),m.delete(M.cacheKey),M.destroy()}}function O(M){h.remove(M)}function L(){h.dispose()}return{getParameters:w,getProgramCacheKey:P,getUniforms:I,acquireProgram:z,releaseProgram:D,releaseShaderCache:O,programs:f,dispose:L}}function BM(){let i=new WeakMap;function e(l){return i.has(l)}function t(l){let h=i.get(l);return h===void 0&&(h={},i.set(l,h)),h}function n(l){i.delete(l)}function s(l,h,d){i.get(l)[h]=d}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function kM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Df(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ff(){let i=[],e=0,t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function l(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function h(g,y,w,P,S,v){let I=i[e];return I===void 0?(I={id:g.id,object:g,geometry:y,material:w,materialVariant:l(g),groupOrder:P,renderOrder:g.renderOrder,z:S,group:v},i[e]=I):(I.id=g.id,I.object=g,I.geometry=y,I.material=w,I.materialVariant=l(g),I.groupOrder=P,I.renderOrder=g.renderOrder,I.z=S,I.group=v),e++,I}function d(g,y,w,P,S,v,I){I.reversedDepth===!0&&(S=-S);let z=h(g,y,w,P,S,v);w.transmission>0?n.push(z):w.transparent===!0?s.push(z):t.push(z)}function f(g,y,w,P,S,v){let I=h(g,y,w,P,S,v);w.transmission>0?n.unshift(I):w.transparent===!0?s.unshift(I):t.unshift(I)}function m(g,y){t.length>1&&t.sort(g||kM),n.length>1&&n.sort(y||Df),s.length>1&&s.sort(y||Df)}function x(){for(let g=e,y=i.length;g<y;g++){let w=i[g];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:d,unshift:f,finish:x,sort:m}}function zM(){let i=new WeakMap;function e(n,s){let o=i.get(n),l;return o===void 0?(l=new Ff,i.set(n,[l])):s>=o.length?(l=new Ff,o.push(l)):l=o[s],l}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new ot};break;case"SpotLight":t={position:new j,direction:new j,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new ot,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":t={color:new ot,position:new j,halfWidth:new j,halfHeight:new j};break}return i[e.id]=t,t}}}function GM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var VM=0;function WM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function XM(i){let e=new HM,t=GM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,o=new Bt,l=new Bt;function h(f){let m=0,x=0,g=0,y=0,w=0,P=0,S=0,v=0,I=0,z=0,D=0,O=0,L=0,M=0,T=0,Z=0;f.sort(WM);for(let K=0,U=f.length;K<U;K++){let q=f[K],ie=q.color,se=q.intensity,fe=q.distance,te=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===cr?te=q.shadow.map.texture:te=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)m+=ie.r*se,x+=ie.g*se,g+=ie.b*se;else if(q.isSunLight){let ge=e.get(q);if(ge.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let oe=q.shadow,_e=t.get(q);_e.shadowIntensity=oe.intensity,_e.shadowBias=oe.bias,_e.shadowNormalBias=oe.normalBias,_e.shadowRadius=oe.radius,_e.shadowMapSize.copy(oe.mapSize).multiply(oe.getFrameExtents()),n.sunShadow[w]=_e,n.sunShadowMap[w]=te;let Ue=oe.getViewportCount();for(let We=0;We<Ue;We++)n.sunShadowMatrix[P+We]=oe.getMatrix(We),n.sunShadowCascade[P+We]=oe._cascadeData[We];P+=Ue,w++}n.sun[y]=ge,y++}else if(q.isDirectionalLight){let ge=e.get(q);if(ge.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let oe=q.shadow,_e=t.get(q);_e.shadowIntensity=oe.intensity,_e.shadowBias=oe.bias,_e.shadowNormalBias=oe.normalBias,_e.shadowRadius=oe.radius,_e.shadowMapSize=oe.mapSize,n.directionalShadow[S]=_e,n.directionalShadowMap[S]=te,n.directionalShadowMatrix[S]=q.shadow.matrix,O++}n.directional[S]=ge,S++}else if(q.isSpotLight){let ge=e.get(q);ge.position.setFromMatrixPosition(q.matrixWorld),ge.color.copy(ie).multiplyScalar(se),ge.distance=fe,ge.coneCos=Math.cos(q.angle),ge.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),ge.decay=q.decay,n.spot[I]=ge;let oe=q.shadow;if(q.map&&(n.spotLightMap[T]=q.map,T++,oe.updateMatrices(q),q.castShadow&&Z++),n.spotLightMatrix[I]=oe.matrix,q.castShadow){let _e=t.get(q);_e.shadowIntensity=oe.intensity,_e.shadowBias=oe.bias,_e.shadowNormalBias=oe.normalBias,_e.shadowRadius=oe.radius,_e.shadowMapSize=oe.mapSize,n.spotShadow[I]=_e,n.spotShadowMap[I]=te,M++}I++}else if(q.isRectAreaLight){let ge=e.get(q);ge.color.copy(ie).multiplyScalar(se),ge.halfWidth.set(q.width*.5,0,0),ge.halfHeight.set(0,q.height*.5,0),n.rectArea[z]=ge,z++}else if(q.isPointLight){let ge=e.get(q);if(ge.color.copy(q.color).multiplyScalar(q.intensity),ge.distance=q.distance,ge.decay=q.decay,q.castShadow){let oe=q.shadow,_e=t.get(q);_e.shadowIntensity=oe.intensity,_e.shadowBias=oe.bias,_e.shadowNormalBias=oe.normalBias,_e.shadowRadius=oe.radius,_e.shadowMapSize=oe.mapSize,_e.shadowCameraNear=oe.camera.near,_e.shadowCameraFar=oe.camera.far,n.pointShadow[v]=_e,n.pointShadowMap[v]=te,n.pointShadowMatrix[v]=q.shadow.matrix,L++}n.point[v]=ge,v++}else if(q.isHemisphereLight){let ge=e.get(q);ge.skyColor.copy(q.color).multiplyScalar(se),ge.groundColor.copy(q.groundColor).multiplyScalar(se),n.hemi[D]=ge,D++}}z>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=x,n.ambient[2]=g;let H=n.hash;(H.sunLength!==y||H.directionalLength!==S||H.pointLength!==v||H.spotLength!==I||H.rectAreaLength!==z||H.hemiLength!==D||H.numSunShadows!==w||H.numDirectionalShadows!==O||H.numPointShadows!==L||H.numSpotShadows!==M||H.numSpotMaps!==T)&&(n.sun.length=y,n.directional.length=S,n.spot.length=I,n.rectArea.length=z,n.point.length=v,n.hemi.length=D,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=P,n.sunShadowCascade.length=P,n.directionalShadow.length=O,n.directionalShadowMap.length=O,n.directionalShadowMatrix.length=O,n.pointShadow.length=L,n.pointShadowMap.length=L,n.pointShadowMatrix.length=L,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+T-Z,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=Z,H.sunLength=y,H.directionalLength=S,H.pointLength=v,H.spotLength=I,H.rectAreaLength=z,H.hemiLength=D,H.numSunShadows=w,H.numDirectionalShadows=O,H.numPointShadows=L,H.numSpotShadows=M,H.numSpotMaps=T,n.version=VM++)}function d(f,m){let x=0,g=0,y=0,w=0,P=0,S=0,v=m.matrixWorldInverse;for(let I=0,z=f.length;I<z;I++){let D=f[I];if(D.isSunLight){let O=n.sun[x];O.direction.setFromMatrixPosition(D.matrixWorld),O.direction.transformDirection(v),x++}else if(D.isDirectionalLight){let O=n.directional[g];O.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(v),g++}else if(D.isSpotLight){let O=n.spot[w];O.position.setFromMatrixPosition(D.matrixWorld),O.position.applyMatrix4(v),O.direction.setFromMatrixPosition(D.matrixWorld),s.setFromMatrixPosition(D.target.matrixWorld),O.direction.sub(s),O.direction.transformDirection(v),w++}else if(D.isRectAreaLight){let O=n.rectArea[P];O.position.setFromMatrixPosition(D.matrixWorld),O.position.applyMatrix4(v),l.identity(),o.copy(D.matrixWorld),o.premultiply(v),l.extractRotation(o),O.halfWidth.set(D.width*.5,0,0),O.halfHeight.set(0,D.height*.5,0),O.halfWidth.applyMatrix4(l),O.halfHeight.applyMatrix4(l),P++}else if(D.isPointLight){let O=n.point[y];O.position.setFromMatrixPosition(D.matrixWorld),O.position.applyMatrix4(v),y++}else if(D.isHemisphereLight){let O=n.hemi[S];O.direction.setFromMatrixPosition(D.matrixWorld),O.direction.transformDirection(v),S++}}}return{setup:h,setupView:d,state:n}}function Nf(i){let e=new XM(i),t=[],n=[],s=[];function o(x){m.camera=x,t.length=0,n.length=0,s.length=0}function l(x){x.isLightProbeGrid?s.push(x):t.push(x)}function h(x){n.push(x)}function d(){e.setup(t),s.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function f(x){e.setupView(t,x)}let m={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:m,setupLights:d,setupLightsView:f,pushLight:l,pushShadow:h}}function $M(i){let e=new WeakMap;function t(s,o=0){let l=e.get(s),h;return l===void 0?(h=new Nf(i),e.set(s,[h])):o>=l.length?(h=new Nf(i),l.push(h)):h=l[o],h}function n(){e=new WeakMap}return{get:t,dispose:n}}var qM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YM=`uniform sampler2D shadow_pass;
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
}`,ZM=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],JM=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Uf=new Bt,Aa=new j,Hu=new j;function KM(i,e,t){let n=new tr,s=new ut,o=new ut,l=new Xt,h=new Jo,d=new Ko,f={},m=t.maxTextureSize,x={[or]:vn,[vn]:or,[Ln]:Ln},g=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:qM,fragmentShader:YM}),y=g.clone();y.defines.HORIZONTAL_PASS=1;let w=new bn;w.setAttribute("position",new Bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new gt(w,g),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let v=this.type;this.render=function(L,M,T){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;this.type===Pd&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let Z=i.getRenderTarget(),H=i.getActiveCubeFace(),K=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ar),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let q=v!==this.type;q&&M.traverse(function(ie){ie.material&&(Array.isArray(ie.material)?ie.material.forEach(se=>se.needsUpdate=!0):ie.material.needsUpdate=!0)});for(let ie=0,se=L.length;ie<se;ie++){let fe=L[ie],te=fe.shadow;if(te===void 0){st("WebGLShadowMap:",fe,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;s.copy(te.mapSize);let ge=te.getFrameExtents();s.multiply(ge),o.copy(te.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(o.x=Math.floor(m/ge.x),s.x=o.x*ge.x,te.mapSize.x=o.x),s.y>m&&(o.y=Math.floor(m/ge.y),s.y=o.y*ge.y,te.mapSize.y=o.y));let oe=i.state.buffers.depth.getReversed();if(te.camera._reversedDepth=oe,te.map===null||q===!0){if(te.map!==null&&(te.map.depthTexture!==null&&(te.map.depthTexture.dispose(),te.map.depthTexture=null),te.map.dispose()),this.type===gs){if(fe.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}te.map=new zn(s.x,s.y,{format:cr,type:ui,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),te.map.texture.name=fe.name+".shadowMap",te.map.depthTexture=new Wi(s.x,s.y,Gn),te.map.depthTexture.name=fe.name+".shadowMapDepth",te.map.depthTexture.format=xi,te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Zt,te.map.depthTexture.magFilter=Zt}else fe.isPointLight?(te.map=new Ca(s.x),te.map.depthTexture=new sa(s.x,ci)):(te.map=new zn(s.x,s.y),te.map.depthTexture=new Wi(s.x,s.y,ci)),te.map.depthTexture.name=fe.name+".shadowMap",te.map.depthTexture.format=xi,this.type===Tr?(te.map.depthTexture.compareFunction=oe?Iu:Pu,te.map.depthTexture.minFilter=Rn,te.map.depthTexture.magFilter=Rn):(te.map.depthTexture.compareFunction=null,te.map.depthTexture.minFilter=Zt,te.map.depthTexture.magFilter=Zt);te.camera.updateProjectionMatrix()}te.map.isWebGLCubeRenderTarget!==!0&&(te.map.width!==s.x||te.map.height!==s.y)&&te.map.setSize(s.x,s.y);let _e=te.map.isWebGLCubeRenderTarget?6:te.getViewportCount();fe.isPointLight!==!0&&te.updateMatrices(fe,T);let Ue=(te.camera.layers.mask&4294967294)!==0?te.camera.layers:T.layers;for(let We=0;We<_e;We++){let ft=te.getCamera(We);if(fe.isPointLight){let pe=te.camera,Fe=te.matrix,ze=fe.distance||pe.far;ze!==pe.far&&(pe.far=ze,pe.updateProjectionMatrix()),Aa.setFromMatrixPosition(fe.matrixWorld),pe.position.copy(Aa),Hu.copy(pe.position),Hu.add(ZM[We]),pe.up.copy(JM[We]),pe.lookAt(Hu),pe.updateMatrixWorld(),Fe.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Uf.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),te._frustum.setFromProjectionMatrix(Uf,pe.coordinateSystem,pe.reversedDepth)}if(te.map.isWebGLCubeRenderTarget)i.setRenderTarget(te.map,We),i.clear();else{We===0&&(i.setRenderTarget(te.map),i.clear());let pe=te.getViewport(We);l.set(o.x*pe.x,o.y*pe.y,o.x*pe.z,o.y*pe.w),U.viewport(l)}n=te.getFrustum(We),D(M,T,ft,fe,Ue,this.type)}te.isPointLightShadow!==!0&&this.type===gs&&I(te,T),te.needsUpdate=!1}v=this.type,S.needsUpdate=!1,i.setRenderTarget(Z,H,K)};function I(L,M){let T=e.update(P);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,y.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),L.mapPass===null?L.mapPass=new zn(s.x,s.y,{format:cr,type:ui}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value.set(L.map.width,L.map.height),g.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(M,null,T,g,P,null),y.uniforms.shadow_pass.value=L.mapPass.texture,y.uniforms.resolution.value.set(L.map.width,L.map.height),y.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(M,null,T,y,P,null)}function z(L,M,T,Z){let H=null,K=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(K!==void 0)H=K;else if(H=T.isPointLight===!0?d:h,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let U=H.uuid,q=M.uuid,ie=f[U];ie===void 0&&(ie={},f[U]=ie);let se=ie[q];se===void 0&&(se=H.clone(),ie[q]=se,M.addEventListener("dispose",O)),H=se}if(H.visible=M.visible,H.wireframe=M.wireframe,Z===gs?H.side=M.shadowSide!==null?M.shadowSide:M.side:H.side=M.shadowSide!==null?M.shadowSide:x[M.side],H.alphaMap=M.alphaMap,H.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,H.map=M.map,H.clipShadows=M.clipShadows,H.clippingPlanes=M.clippingPlanes,H.clipIntersection=M.clipIntersection,H.displacementMap=M.displacementMap,H.displacementScale=M.displacementScale,H.displacementBias=M.displacementBias,H.wireframeLinewidth=M.wireframeLinewidth,H.linewidth=M.linewidth,T.isPointLight===!0&&H.isMeshDistanceMaterial===!0){let U=i.properties.get(H);U.light=T}return H}function D(L,M,T,Z,H,K){if(L.visible===!1)return;if(L.layers.test(H)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&K===gs)&&(!L.frustumCulled||L.intersectsFrustum(n))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);let ie=e.update(L),se=L.material;if(Array.isArray(se)){let fe=ie.groups;for(let te=0,ge=fe.length;te<ge;te++){let oe=fe[te],_e=se[oe.materialIndex];if(_e&&_e.visible){let Ue=z(L,_e,Z,K);L.onBeforeShadow(i,L,M,T,ie,Ue,oe),i.renderBufferDirect(T,null,ie,Ue,L,oe),L.onAfterShadow(i,L,M,T,ie,Ue,oe)}}}else if(se.visible){let fe=z(L,se,Z,K);L.onBeforeShadow(i,L,M,T,ie,fe,null),i.renderBufferDirect(T,null,ie,fe,L,null),L.onAfterShadow(i,L,M,T,ie,fe,null)}}let q=L.children;for(let ie=0,se=q.length;ie<se;ie++)D(q[ie],M,T,Z,H,K)}function O(L){L.target.removeEventListener("dispose",O);for(let T in f){let Z=f[T],H=L.target.uuid;H in Z&&(Z[H].dispose(),delete Z[H])}}}function jM(i,e){function t(){let B=!1,le=new Xt,ye=null,Y=new Xt(0,0,0,0);return{setMask:function(J){ye!==J&&!B&&(i.colorMask(J,J,J,J),ye=J)},setLocked:function(J){B=J},setClear:function(J,Pe,et,xe,nt){nt===!0&&(J*=xe,Pe*=xe,et*=xe),le.set(J,Pe,et,xe),Y.equals(le)===!1&&(i.clearColor(J,Pe,et,xe),Y.copy(le))},reset:function(){B=!1,ye=null,Y.set(-1,0,0,0)}}}function n(){let B=!1,le=!1,ye=null,Y=null,J=null;return{setReversed:function(Pe){if(le!==Pe){let et=e.get("EXT_clip_control");Pe?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),le=Pe;let xe=J;J=null,this.setClear(xe)}},getReversed:function(){return le},setTest:function(Pe){Pe?Te(i.DEPTH_TEST):Qe(i.DEPTH_TEST)},setMask:function(Pe){ye!==Pe&&!B&&(i.depthMask(Pe),ye=Pe)},setFunc:function(Pe){if(le&&(Pe=hf[Pe]),Y!==Pe){switch(Pe){case No:i.depthFunc(i.NEVER);break;case Uo:i.depthFunc(i.ALWAYS);break;case Oo:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Bo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case zo:i.depthFunc(i.GREATER);break;case Ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=Pe}},setLocked:function(Pe){B=Pe},setClear:function(Pe){J!==Pe&&(J=Pe,le&&(Pe=1-Pe),i.clearDepth(Pe))},reset:function(){B=!1,ye=null,Y=null,J=null,le=!1}}}function s(){let B=!1,le=null,ye=null,Y=null,J=null,Pe=null,et=null,xe=null,nt=null;return{setTest:function(Ye){B||(Ye?Te(i.STENCIL_TEST):Qe(i.STENCIL_TEST))},setMask:function(Ye){le!==Ye&&!B&&(i.stencilMask(Ye),le=Ye)},setFunc:function(Ye,Re,ct){(ye!==Ye||Y!==Re||J!==ct)&&(i.stencilFunc(Ye,Re,ct),ye=Ye,Y=Re,J=ct)},setOp:function(Ye,Re,ct){(Pe!==Ye||et!==Re||xe!==ct)&&(i.stencilOp(Ye,Re,ct),Pe=Ye,et=Re,xe=ct)},setLocked:function(Ye){B=Ye},setClear:function(Ye){nt!==Ye&&(i.clearStencil(Ye),nt=Ye)},reset:function(){B=!1,le=null,ye=null,Y=null,J=null,Pe=null,et=null,xe=null,nt=null}}}let o=new t,l=new n,h=new s,d={},f=new WeakMap,m={},x={},g={},y=new WeakMap,w=[],P=null,S=!1,v=null,I=null,z=null,D=null,O=null,L=null,M=null,T=new ot(0,0,0),Z=0,H=!1,K=null,U=null,q=null,ie=null,se=null,fe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,ge=0,oe=i.getParameter(i.VERSION);oe.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(oe)[1]),te=ge>=1):oe.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),te=ge>=2);let _e=null,Ue={},We=i.getParameter(i.SCISSOR_BOX),ft=i.getParameter(i.VIEWPORT),pe=new Xt().fromArray(We),Fe=new Xt().fromArray(ft);function ze(B,le,ye,Y){let J=new Uint8Array(4),Pe=i.createTexture();i.bindTexture(B,Pe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ye;et++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(le+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return Pe}let He={};He[i.TEXTURE_2D]=ze(i.TEXTURE_2D,i.TEXTURE_2D,1),He[i.TEXTURE_CUBE_MAP]=ze(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[i.TEXTURE_2D_ARRAY]=ze(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),He[i.TEXTURE_3D]=ze(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),Te(i.DEPTH_TEST),l.setFunc(rs),zt(!1),Fn(hu),Te(i.CULL_FACE),$t(Ar);function Te(B){m[B]!==!0&&(i.enable(B),m[B]=!0)}function Qe(B){m[B]!==!1&&(i.disable(B),m[B]=!1)}function Ft(B,le){return B===i.FRAMEBUFFER?g[i.DRAW_FRAMEBUFFER]===le&&g[i.READ_FRAMEBUFFER]===le?!1:(i.bindFramebuffer(i.FRAMEBUFFER,le),g[i.DRAW_FRAMEBUFFER]=le,g[i.READ_FRAMEBUFFER]=le,!0):g[B]===le?!1:(i.bindFramebuffer(B,le),g[B]=le,!0)}function ve(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),g[B]||null}function ke(B,le){let ye=w,Y=!1;if(B){ye=y.get(le),ye===void 0&&(ye=[],y.set(le,ye));let J=B.textures;if(ye.length!==J.length||ye[0]!==i.COLOR_ATTACHMENT0){for(let Pe=0,et=J.length;Pe<et;Pe++)ye[Pe]=i.COLOR_ATTACHMENT0+Pe;ye.length=J.length,Y=!0}}else ye[0]!==i.BACK&&(ye[0]=i.BACK,Y=!0);Y&&i.drawBuffers(ye)}function kt(B){return P!==B?(i.useProgram(B),P=B,!0):!1}let pt={[Rr]:i.FUNC_ADD,[Ld]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};pt[Fd]=i.MIN,pt[Nd]=i.MAX;let Nt={[Ud]:i.ZERO,[Od]:i.ONE,[Bd]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[Wd]:i.SRC_ALPHA_SATURATE,[Gd]:i.DST_COLOR,[zd]:i.DST_ALPHA,[kd]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[Vd]:i.ONE_MINUS_DST_COLOR,[Hd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function $t(B,le,ye,Y,J,Pe,et,xe,nt,Ye){if(B===Ar){S===!0&&(Qe(i.BLEND),S=!1);return}if(S===!1&&(Te(i.BLEND),S=!0),B!==Id){if(B!==v||Ye!==H){if((I!==Rr||O!==Rr)&&(i.blendEquation(i.FUNC_ADD),I=Rr,O=Rr),Ye)switch(B){case _s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:rt("WebGLState: Invalid blending: ",B);break}else switch(B){case _s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case du:rt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case fu:rt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:rt("WebGLState: Invalid blending: ",B);break}z=null,D=null,L=null,M=null,T.set(0,0,0),Z=0,v=B,H=Ye}return}J=J||le,Pe=Pe||ye,et=et||Y,(le!==I||J!==O)&&(i.blendEquationSeparate(pt[le],pt[J]),I=le,O=J),(ye!==z||Y!==D||Pe!==L||et!==M)&&(i.blendFuncSeparate(Nt[ye],Nt[Y],Nt[Pe],Nt[et]),z=ye,D=Y,L=Pe,M=et),(xe.equals(T)===!1||nt!==Z)&&(i.blendColor(xe.r,xe.g,xe.b,nt),T.copy(xe),Z=nt),v=B,H=!1}function hn(B,le){B.side===Ln?Qe(i.CULL_FACE):Te(i.CULL_FACE);let ye=B.side===vn;le&&(ye=!ye),zt(ye),B.blending===_s&&B.transparent===!1?$t(Ar):$t(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),l.setFunc(B.depthFunc),l.setTest(B.depthTest),l.setMask(B.depthWrite),o.setMask(B.colorWrite);let Y=B.stencilWrite;h.setTest(Y),Y&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Tn(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Te(i.SAMPLE_ALPHA_TO_COVERAGE):Qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(B){K!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),K=B)}function Fn(B){B!==Rd?(Te(i.CULL_FACE),B!==U&&(B===hu?i.cullFace(i.BACK):B===Cd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qe(i.CULL_FACE),U=B}function an(B){B!==q&&(te&&i.lineWidth(B),q=B)}function Tn(B,le,ye){B?(Te(i.POLYGON_OFFSET_FILL),(ie!==le||se!==ye)&&(ie=le,se=ye,l.getReversed()&&(le=-le,ye=-ye),i.polygonOffset(le,ye))):Qe(i.POLYGON_OFFSET_FILL)}function en(B){B?Te(i.SCISSOR_TEST):Qe(i.SCISSOR_TEST)}function dn(B){B===void 0&&(B=i.TEXTURE0+fe-1),_e!==B&&(i.activeTexture(B),_e=B)}function W(B,le,ye){ye===void 0&&(_e===null?ye=i.TEXTURE0+fe-1:ye=_e);let Y=Ue[ye];Y===void 0&&(Y={type:void 0,texture:void 0},Ue[ye]=Y),(Y.type!==B||Y.texture!==le)&&(_e!==ye&&(i.activeTexture(ye),_e=ye),i.bindTexture(B,le||He[B]),Y.type=B,Y.texture=le)}function tn(){let B=Ue[_e];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(B){rt("WebGLState:",B)}}function Dt(){try{i.compressedTexImage3D(...arguments)}catch(B){rt("WebGLState:",B)}}function Ee(){try{i.texSubImage2D(...arguments)}catch(B){rt("WebGLState:",B)}}function wt(){try{i.texSubImage3D(...arguments)}catch(B){rt("WebGLState:",B)}}function Ke(){try{i.compressedTexSubImage2D(...arguments)}catch(B){rt("WebGLState:",B)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(B){rt("WebGLState:",B)}}function F(){try{i.texStorage2D(...arguments)}catch(B){rt("WebGLState:",B)}}function R(){try{i.texStorage3D(...arguments)}catch(B){rt("WebGLState:",B)}}function ne(){try{i.texImage2D(...arguments)}catch(B){rt("WebGLState:",B)}}function Me(){try{i.texImage3D(...arguments)}catch(B){rt("WebGLState:",B)}}function me(B){return x[B]!==void 0?x[B]:i.getParameter(B)}function Ae(B,le){x[B]!==le&&(i.pixelStorei(B,le),x[B]=le)}function Ie(B){pe.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),pe.copy(B))}function ce(B){Fe.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Fe.copy(B))}function ue(B,le){let ye=f.get(le);ye===void 0&&(ye=new WeakMap,f.set(le,ye));let Y=ye.get(B);Y===void 0&&(Y=i.getUniformBlockIndex(le,B.name),i.uniformBlockBinding(le,Y,Y),ye.set(B,Y))}function Ce(B,le,ye){let J=f.get(le).get(B);d[J]!==ye&&(i.bindBufferBase(i.UNIFORM_BUFFER,J,ye),d[J]=ye)}function Ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),l.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),m={},x={},_e=null,Ue={},g={},d={},y=new WeakMap,w=[],P=null,S=!1,v=null,I=null,z=null,D=null,O=null,L=null,M=null,T=new ot(0,0,0),Z=0,H=!1,K=null,U=null,q=null,ie=null,se=null,pe.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:Te,disable:Qe,bindFramebuffer:Ft,getBoundFramebuffer:ve,drawBuffers:ke,useProgram:kt,setBlending:$t,setMaterial:hn,setFlipSided:zt,setCullFace:Fn,setLineWidth:an,setPolygonOffset:Tn,setScissorTest:en,activeTexture:dn,bindTexture:W,unbindTexture:tn,compressedTexImage2D:Ut,compressedTexImage3D:Dt,texImage2D:ne,texImage3D:Me,pixelStorei:Ae,getParameter:me,updateUBOMapping:ue,uniformBlockBinding:Ce,texStorage2D:F,texStorage3D:R,texSubImage2D:Ee,texSubImage3D:wt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:at,scissor:Ie,viewport:ce,reset:Ve}}function QM(i,e,t,n,s,o,l){let h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ut,m=new WeakMap,x=new Set,g,y=new WeakMap,w=new Set,P=new FinalizationRegistry(F=>w.delete(F)),S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(F,R){return S?new OffscreenCanvas(F,R):$s("canvas")}function I(F,R,ne){let Me=1,me=at(F);if((me.width>ne||me.height>ne)&&(Me=ne/Math.max(me.width,me.height)),Me<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ae=Math.floor(Me*me.width),Ie=Math.floor(Me*me.height);g===void 0&&(g=v(Ae,Ie));let ce=R?v(Ae,Ie):g;return ce.width=Ae,ce.height=Ie,ce.getContext("2d").drawImage(F,0,0,Ae,Ie),st("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Ae+"x"+Ie+")."),ce}else return"data"in F&&st("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),F;return F}function z(F){return F.type===Gn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function D(F){i.generateMipmap(F)}function O(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function L(F,R,ne,Me,me,Ae=!1){if(F!==null){if(i[F]!==void 0)return i[F];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;Me&&(Ie=e.get("EXT_texture_norm16"),Ie||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=R;if(R===i.RED&&(ne===i.FLOAT&&(ce=i.R32F),ne===i.HALF_FLOAT&&(ce=i.R16F),ne===i.UNSIGNED_BYTE&&(ce=i.R8),ne===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.R16_EXT),ne===i.SHORT&&Ie&&(ce=Ie.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.R8UI),ne===i.UNSIGNED_SHORT&&(ce=i.R16UI),ne===i.UNSIGNED_INT&&(ce=i.R32UI),ne===i.BYTE&&(ce=i.R8I),ne===i.SHORT&&(ce=i.R16I),ne===i.INT&&(ce=i.R32I)),R===i.RG&&(ne===i.FLOAT&&(ce=i.RG32F),ne===i.HALF_FLOAT&&(ce=i.RG16F),ne===i.UNSIGNED_BYTE&&(ce=i.RG8),ne===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RG16_EXT),ne===i.SHORT&&Ie&&(ce=Ie.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.RG8UI),ne===i.UNSIGNED_SHORT&&(ce=i.RG16UI),ne===i.UNSIGNED_INT&&(ce=i.RG32UI),ne===i.BYTE&&(ce=i.RG8I),ne===i.SHORT&&(ce=i.RG16I),ne===i.INT&&(ce=i.RG32I)),R===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),ne===i.UNSIGNED_INT&&(ce=i.RGB32UI),ne===i.BYTE&&(ce=i.RGB8I),ne===i.SHORT&&(ce=i.RGB16I),ne===i.INT&&(ce=i.RGB32I)),R===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),ne===i.UNSIGNED_INT&&(ce=i.RGBA32UI),ne===i.BYTE&&(ce=i.RGBA8I),ne===i.SHORT&&(ce=i.RGBA16I),ne===i.INT&&(ce=i.RGBA32I)),R===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGB16_EXT),ne===i.SHORT&&Ie&&(ce=Ie.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),R===i.RGBA){let ue=Ae?Xs:St.getTransfer(me);ne===i.FLOAT&&(ce=i.RGBA32F),ne===i.HALF_FLOAT&&(ce=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(ce=ue===Lt?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ie&&(ce=Ie.RGBA16_EXT),ne===i.SHORT&&Ie&&(ce=Ie.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function M(F,R){let ne;return F?R===null||R===ci||R===Pr?ne=i.DEPTH24_STENCIL8:R===Gn?ne=i.DEPTH32F_STENCIL8:R===vs&&(ne=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ci||R===Pr?ne=i.DEPTH_COMPONENT24:R===Gn?ne=i.DEPTH_COMPONENT32F:R===vs&&(ne=i.DEPTH_COMPONENT16),ne}function T(F,R){return z(F)===!0||F.isFramebufferTexture&&F.minFilter!==Zt&&F.minFilter!==Rn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function Z(F){let R=new WeakRef(F);n.get(F).__ref=R,w.add(R),P.register(F,R,R)}function H(F){let R=n.get(F).__ref;R!==void 0&&(w.delete(R),P.unregister(R))}function K(F){q(F.target)}function U(F){ie(F.target)}function q(F){F.removeEventListener("dispose",K),H(F),fe(F),F.isVideoTexture&&m.delete(F),F.isHTMLTexture&&x.delete(F)}function ie(F){F.removeEventListener("dispose",U),H(F),ge(F)}function se(){for(let F of w){let R=F.deref();R!==void 0&&(R.isRenderTarget===!0?ie(R):q(R))}w.clear(),x.clear()}function fe(F){let R=n.get(F);if(R.__webglInit===void 0)return;let ne=F.source,Me=y.get(ne);if(Me){let me=Me[R.__cacheKey];me.usedTimes--,me.usedTimes===0&&te(F),Object.keys(Me).length===0&&y.delete(ne)}n.remove(F)}function te(F){let R=n.get(F);i.deleteTexture(R.__webglTexture);let ne=F.source,Me=y.get(ne);delete Me[R.__cacheKey],l.memory.textures--}function ge(F){let R=n.get(F);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ne=F.depthTexture;if(ne&&ne.renderTarget===F&&q(ne),F.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(R.__webglFramebuffer[me]))for(let Ae=0;Ae<R.__webglFramebuffer[me].length;Ae++)i.deleteFramebuffer(R.__webglFramebuffer[me][Ae]);else i.deleteFramebuffer(R.__webglFramebuffer[me]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[me])}else{if(Array.isArray(R.__webglFramebuffer))for(let me=0;me<R.__webglFramebuffer.length;me++)i.deleteFramebuffer(R.__webglFramebuffer[me]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let me=0;me<R.__webglColorRenderbuffer.length;me++)R.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[me]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Me=F.textures;for(let me=0,Ae=Me.length;me<Ae;me++){let Ie=n.get(Me[me]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),l.memory.textures--),n.remove(Me[me])}n.remove(F)}let oe=0;function _e(){oe=0}function Ue(){return oe}function We(F){oe=F}function ft(){let F=oe;return F>=s.maxTextures&&st("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),oe+=1,F}function pe(F){let R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.mipmapsAutoUpdate),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function Fe(F,R){let ne=n.get(F);if(F.isVideoTexture&&wt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ne.__version!==F.version){let Me=F.image;if(Me===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(ne,F,R);return}}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+R)}function ze(F,R){let ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){$t(ne,F,R);return}else F.isExternalTexture&&(ne.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+R)}function He(F,R){let ne=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ne.__version!==F.version){$t(ne,F,R);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+R)}function Te(F,R){let ne=n.get(F);if(F.version>0&&ne.__version!==F.version){hn(ne,F,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+R)}let Qe={[wr]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[Go]:i.MIRRORED_REPEAT},Ft={[Zt]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[bu]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Kd]:i.LINEAR_MIPMAP_NEAREST,[Cr]:i.LINEAR_MIPMAP_LINEAR},ve={[tf]:i.NEVER,[Lu]:i.ALWAYS,[nf]:i.LESS,[Pu]:i.LEQUAL,[rf]:i.EQUAL,[Iu]:i.GEQUAL,[sf]:i.GREATER,[af]:i.NOTEQUAL};function ke(F,R){let ne=R.magFilter,Me=R.minFilter;if(R.type===Gn&&R.format!==xi&&R.format!==Ai&&e.has("OES_texture_float_linear")===!1&&((ne!==Zt||Me!==Zt&&Me!==ul)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Zt,Me=Me!==Zt&&Me!==Rn&&R.mipmaps.length>0?ul:Zt),i.texParameteri(F,i.TEXTURE_WRAP_S,Qe[R.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Qe[R.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Qe[R.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Ft[ne]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Ft[Me]),R.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,ve[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Zt||R.minFilter!==bu&&R.minFilter!==Cr||R.type===Gn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function kt(F,R){let ne=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",K),Z(R));let Me=R.source,me=y.get(Me);me===void 0&&(me={},y.set(Me,me));let Ae=pe(R);if(Ae!==F.__cacheKey){me[Ae]===void 0&&(me[Ae]={texture:i.createTexture(),usedTimes:0},l.memory.textures++,ne=!0),me[Ae].usedTimes++;let Ie=me[F.__cacheKey];Ie!==void 0&&(me[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&te(R)),F.__cacheKey=Ae,F.__webglTexture=me[Ae].texture}return ne}function pt(F,R,ne){return Math.floor(Math.floor(F/ne)/R)}function Nt(F,R,ne,Me){let Ae=F.updateRanges;if(Ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ne,Me,R.data);else{Ae.sort((Ve,B)=>Ve.start-B.start);let Ie=0;for(let Ve=1;Ve<Ae.length;Ve++){let B=Ae[Ie],le=Ae[Ve],ye=B.start+B.count,Y=pt(le.start,R.width,4),J=pt(B.start,R.width,4);le.start<=ye+1&&Y===J&&pt(le.start+le.count-1,R.width,4)===Y?B.count=Math.max(B.count,le.start+le.count-B.start):(++Ie,Ae[Ie]=le)}Ae.length=Ie+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),ue=t.getParameter(i.UNPACK_SKIP_PIXELS),Ce=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let Ve=0,B=Ae.length;Ve<B;Ve++){let le=Ae[Ve],ye=Math.floor(le.start/4),Y=Math.ceil(le.count/4),J=ye%R.width,Pe=Math.floor(ye/R.width),et=Y,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,Pe),t.texSubImage2D(i.TEXTURE_2D,0,J,Pe,et,xe,ne,Me,R.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce)}}function $t(F,R,ne){let Me=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Me=i.TEXTURE_3D);let me=kt(F,R),Ae=R.source;t.bindTexture(Me,F.__webglTexture,i.TEXTURE0+ne);let Ie=n.get(Ae);if(Ae.version!==Ie.__version||me===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let xe=St.getPrimaries(St.workingColorSpace),nt=R.colorSpace===qi?null:St.getPrimaries(R.colorSpace),Ye=R.colorSpace===qi||xe===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye)}t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let ue=I(R.image,!1,s.maxTextureSize);ue=Ke(R,ue);let Ce=o.convert(R.format,R.colorSpace),Ve=o.convert(R.type),B=L(R.internalFormat,Ce,Ve,R.normalized,R.colorSpace,R.isVideoTexture);ke(Me,R);let le,ye=R.mipmaps,Y=R.isVideoTexture!==!0,J=Ie.__version===void 0||me===!0,Pe=Ae.dataReady,et=T(R,ue);if(R.isDepthTexture)B=M(R.format===Ai,R.type),J&&(Y?t.texStorage2D(i.TEXTURE_2D,1,B,ue.width,ue.height):t.texImage2D(i.TEXTURE_2D,0,B,ue.width,ue.height,0,Ce,Ve,null));else if(R.isDataTexture)if(ye.length>0){Y&&J&&t.texStorage2D(i.TEXTURE_2D,et,B,ye[0].width,ye[0].height);for(let xe=0,nt=ye.length;xe<nt;xe++)le=ye[xe],Y?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,Ce,Ve,le.data):t.texImage2D(i.TEXTURE_2D,xe,B,le.width,le.height,0,Ce,Ve,le.data);R.generateMipmaps=!1}else Y?(J&&t.texStorage2D(i.TEXTURE_2D,et,B,ue.width,ue.height),Pe&&Nt(R,ue,Ce,Ve)):t.texImage2D(i.TEXTURE_2D,0,B,ue.width,ue.height,0,Ce,Ve,ue.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Y&&J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,B,ye[0].width,ye[0].height,ue.depth);for(let xe=0,nt=ye.length;xe<nt;xe++)if(le=ye[xe],R.format!==hi)if(Ce!==null)if(Y){if(Pe)if(R.layerUpdates.size>0){let Ye=ku(le.width,le.height,R.format,R.type);for(let Re of R.layerUpdates){let ct=le.data.subarray(Re*Ye/le.data.BYTES_PER_ELEMENT,(Re+1)*Ye/le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Re,le.width,le.height,1,Ce,ct)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,ue.depth,Ce,le.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,B,le.width,le.height,ue.depth,0,le.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?Pe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,le.width,le.height,ue.depth,Ce,Ve,le.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,B,le.width,le.height,ue.depth,0,Ce,Ve,le.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Y&&J&&t.texStorage2D(i.TEXTURE_2D,et,B,ye[0].width,ye[0].height);for(let xe=0,nt=ye.length;xe<nt;xe++)le=ye[xe],R.format!==hi?Ce!==null?Y?Pe&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,Ce,le.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,B,le.width,le.height,0,le.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,le.width,le.height,Ce,Ve,le.data):t.texImage2D(i.TEXTURE_2D,xe,B,le.width,le.height,0,Ce,Ve,le.data)}else if(R.isDataArrayTexture)if(Y){if(J&&t.texStorage3D(i.TEXTURE_2D_ARRAY,et,B,ue.width,ue.height,ue.depth),Pe)if(R.layerUpdates.size>0){let xe=ku(ue.width,ue.height,R.format,R.type);for(let nt of R.layerUpdates){let Ye=ue.data.subarray(nt*xe/ue.data.BYTES_PER_ELEMENT,(nt+1)*xe/ue.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ue.width,ue.height,1,Ce,Ve,Ye)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ve,ue.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ue.width,ue.height,ue.depth,0,Ce,Ve,ue.data);else if(R.isData3DTexture)Y?(J&&t.texStorage3D(i.TEXTURE_3D,et,B,ue.width,ue.height,ue.depth),Pe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ue.width,ue.height,ue.depth,Ce,Ve,ue.data)):t.texImage3D(i.TEXTURE_3D,0,B,ue.width,ue.height,ue.depth,0,Ce,Ve,ue.data);else if(R.isFramebufferTexture){if(J)if(Y)t.texStorage2D(i.TEXTURE_2D,et,B,ue.width,ue.height);else{let xe=ue.width,nt=ue.height;for(let Ye=0;Ye<et;Ye++)t.texImage2D(i.TEXTURE_2D,Ye,B,xe,nt,0,Ce,Ve,null),xe>>=1,nt>>=1}}else if(R.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let xe=i.canvas;if(xe.getAttribute("content")!=="drawable"&&xe.setAttribute("content","drawable"),ue.hasAttribute("drawable")||ue.setAttribute("drawable",""),ue.parentNode!==xe){xe.appendChild(ue),x.add(R),xe.onpaint=ct=>{let Kt=ct.changedElements;for(let Nn of x)Kt.includes(Nn.image)&&(Nn.needsUpdate=!0)},xe.requestPaint();return}let nt;try{nt=xe.getElementImageDefaultSize(ue)}catch(ct){if(ct.name!=="InvalidStateError")throw ct;xe.requestPaint();return}let Ye=Math.ceil(nt.width),Re=Math.ceil(nt.height);if(Ye===0||Re===0)return;(J||F.__width!==Ye||F.__height!==Re)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ye,Re,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=Ye,F.__height=Re),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ue,{width:Ye,height:Re}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ye.length>0){if(Y&&J){let xe=at(ye[0]);t.texStorage2D(i.TEXTURE_2D,et,B,xe.width,xe.height)}for(let xe=0,nt=ye.length;xe<nt;xe++)le=ye[xe],Y?Pe&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ce,Ve,le):t.texImage2D(i.TEXTURE_2D,xe,B,Ce,Ve,le);R.generateMipmaps=!1}else if(Y){if(J){let xe=at(ue);t.texStorage2D(i.TEXTURE_2D,et,B,xe.width,xe.height)}Pe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ce,Ve,ue)}else t.texImage2D(i.TEXTURE_2D,0,B,Ce,Ve,ue);z(R)&&R.mipmapsAutoUpdate===!0&&D(Me),Ie.__version=Ae.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function hn(F,R,ne){if(R.image.length!==6)return;let Me=kt(F,R),me=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ne);let Ae=n.get(me);if(me.version!==Ae.__version||Me===!0){t.activeTexture(i.TEXTURE0+ne);let Ie=St.getPrimaries(St.workingColorSpace),ce=R.colorSpace===qi?null:St.getPrimaries(R.colorSpace),ue=R.colorSpace===qi||Ie===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let Ce=R.isCompressedTexture||R.image[0].isCompressedTexture,Ve=R.image[0]&&R.image[0].isDataTexture,B=[];for(let Re=0;Re<6;Re++)!Ce&&!Ve?B[Re]=I(R.image[Re],!0,s.maxCubemapSize):B[Re]=Ve?R.image[Re].image:R.image[Re],B[Re]=Ke(R,B[Re]);let le=B[0],ye=o.convert(R.format,R.colorSpace),Y=o.convert(R.type),J=L(R.internalFormat,ye,Y,R.normalized,R.colorSpace),Pe=R.isVideoTexture!==!0,et=Ae.__version===void 0||Me===!0,xe=me.dataReady,nt=T(R,le);ke(i.TEXTURE_CUBE_MAP,R);let Ye;if(R.isDepthTexture){if(J=M(R.format===Ai,R.type),et)if(Pe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,J,le.width,le.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,J,le.width,le.height,0,ye,Y,null)}else if(Ce){Pe&&et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,J,le.width,le.height);for(let Re=0;Re<6;Re++){Ye=B[Re].mipmaps;for(let ct=0;ct<Ye.length;ct++){let Kt=Ye[ct];R.format!==hi?ye!==null?Pe?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,0,0,Kt.width,Kt.height,ye,Kt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,J,Kt.width,Kt.height,0,Kt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,0,0,Kt.width,Kt.height,ye,Y,Kt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct,J,Kt.width,Kt.height,0,ye,Y,Kt.data)}}}else{if(Ye=R.mipmaps,Pe&&et){Ye.length>0&&nt++;let Re=at(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,J,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(Ve){Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,B[Re].width,B[Re].height,ye,Y,B[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,J,B[Re].width,B[Re].height,0,ye,Y,B[Re].data);for(let ct=0;ct<Ye.length;ct++){let Nn=Ye[ct].image[Re].image;Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,0,0,Nn.width,Nn.height,ye,Y,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,J,Nn.width,Nn.height,0,ye,Y,Nn.data)}}else{Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,ye,Y,B[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,J,ye,Y,B[Re]);for(let ct=0;ct<Ye.length;ct++){let Kt=Ye[ct];Pe?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,0,0,ye,Y,Kt.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,ct+1,J,ye,Y,Kt.image[Re])}}}z(R)&&R.mipmapsAutoUpdate===!0&&D(i.TEXTURE_CUBE_MAP),Ae.__version=me.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function zt(F,R,ne,Me,me,Ae){let Ie=o.convert(ne.format,ne.colorSpace),ce=o.convert(ne.type),ue=L(ne.internalFormat,Ie,ce,ne.normalized,ne.colorSpace),Ce=n.get(R),Ve=n.get(ne);if(Ve.__renderTarget=R,!Ce.__hasExternalTextures){let B=Math.max(1,R.width>>Ae),le=Math.max(1,R.height>>Ae);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Ae,ue,B,le,R.depth,0,Ie,ce,null):t.texImage2D(me,Ae,ue,B,le,0,Ie,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Ee(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,me,Ve.__webglTexture,0,Dt(R)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,me,Ve.__webglTexture,Ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fn(F,R,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,F),R.depthBuffer){let Me=R.depthTexture,me=Me&&Me.isDepthTexture?Me.type:null,Ae=M(R.stencilBuffer,me),Ie=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ee(R)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(R),Ae,R.width,R.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(R),Ae,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Ae,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{let Me=R.textures;for(let me=0;me<Me.length;me++){let Ae=Me[me],Ie=o.convert(Ae.format,Ae.colorSpace),ce=o.convert(Ae.type),ue=L(Ae.internalFormat,Ie,ce,Ae.normalized,Ae.colorSpace);Ee(R)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt(R),ue,R.width,R.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt(R),ue,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ue,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function an(F,R,ne){let Me=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(R.depthTexture);me.__renderTarget=R;let Ae=Me?R.depthTexture.image[0]:R.depthTexture.image;(!me.__webglTexture||Ae.width!==R.width||Ae.height!==R.height)&&(Ae.width=R.width,Ae.height=R.height,R.depthTexture.needsUpdate=!0),Me?Te(R.depthTexture,0):Fe(R.depthTexture,0);let Ie=me.__webglTexture,ce=Dt(R),ue=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ce=R.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===xi)Ee(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ue,Ie,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ue,Ie,0);else if(R.depthTexture.format===Ai)Ee(R)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ce,ue,Ie,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ce,ue,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tn(F){let R=n.get(F),ne=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){let Me=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Me){let me=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Me.removeEventListener("dispose",me)};Me.addEventListener("dispose",me),R.__depthDisposeCallback=me}R.__boundDepthTexture=Me}if(F.depthTexture&&!R.__autoAllocateDepthBuffer)if(ne)for(let Me=0;Me<6;Me++)an(R.__webglFramebuffer[Me],F,Me);else F.texture.mipmaps.length>0?an(R.__webglFramebuffer[0],F,0):an(R.__webglFramebuffer,F,0);else if(ne){R.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Me]),R.__webglDepthbuffer[Me]===void 0)R.__webglDepthbuffer[Me]=i.createRenderbuffer(),Fn(R.__webglDepthbuffer[Me],F,!1);else{let me=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ae)}}else if(F.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Fn(R.__webglDepthbuffer,F,!1);else{let me=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function en(F,R,ne){let Me=n.get(F);R!==void 0&&zt(Me.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Tn(F)}function dn(F){let R=F.texture,ne=n.get(F),Me=n.get(R);F.addEventListener("dispose",U),Z(F);let me=F.textures,Ae=F.isWebGLCubeRenderTarget===!0,Ie=me.length>1;if(Ie||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=R.version,l.memory.textures++),Ae){ne.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0){ne.__webglFramebuffer[ce]=[];for(let ue=0;ue<R.mipmaps.length;ue++)ne.__webglFramebuffer[ce][ue]=i.createFramebuffer()}else ne.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let ce=0;ce<R.mipmaps.length;ce++)ne.__webglFramebuffer[ce]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let ce=0,ue=me.length;ce<ue;ce++){let Ce=n.get(me[ce]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=i.createTexture(),l.memory.textures++)}if(F.samples>0&&Ee(F)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){let ue=me[ce];ne.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[ce]);let Ce=o.convert(ue.format,ue.colorSpace),Ve=o.convert(ue.type),B=L(ue.internalFormat,Ce,Ve,ue.normalized,ue.colorSpace,F.isXRRenderTarget===!0),le=Dt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,B,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,ne.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),Fn(ne.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ae){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),ke(i.TEXTURE_CUBE_MAP,R);for(let ce=0;ce<6;ce++)if(R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)zt(ne.__webglFramebuffer[ce][ue],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ue);else zt(ne.__webglFramebuffer[ce],F,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);z(R)?D(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let ce=0,ue=me.length;ce<ue;ce++){let Ce=me[ce],Ve=n.get(Ce),B=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(B=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Ve.__webglTexture),ke(B,Ce),zt(ne.__webglFramebuffer,F,Ce,i.COLOR_ATTACHMENT0+ce,B,0),z(Ce)&&D(B)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ce=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Me.__webglTexture),ke(ce,R),R.mipmaps.length>0)for(let ue=0;ue<R.mipmaps.length;ue++)zt(ne.__webglFramebuffer[ue],F,R,i.COLOR_ATTACHMENT0,ce,ue);else zt(ne.__webglFramebuffer,F,R,i.COLOR_ATTACHMENT0,ce,0);z(R)?D(ce):R.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}F.depthBuffer&&Tn(F)}function W(F){let R=F.textures;for(let ne=0,Me=R.length;ne<Me;ne++){let me=R[ne];if(z(me)&&me.mipmapsAutoUpdate===!0){let Ae=O(F),Ie=n.get(me).__webglTexture;t.bindTexture(Ae,Ie),D(Ae),t.unbindTexture()}}}let tn=[];function Ut(F){if(F.samples>0){if(Ee(F)===!1){let R=F.textures,ne=F.width,Me=F.height,me=i.COLOR_BUFFER_BIT,Ae=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(F),ce=R.length>1;if(ce)for(let Ce=0;Ce<R.length;Ce++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ce=0;Ce<R.length;Ce++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Ve=n.get(R[Ce]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ve,0)}i.blitFramebuffer(0,0,ne,Me,0,0,ne,Me,me,i.NEAREST),d===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+Ce),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&tn.push(Ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ce=0;Ce<R.length;Ce++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ce]);let Ve=n.get(R[Ce]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ce,i.TEXTURE_2D,Ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&d){let R=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Dt(F){return Math.min(s.maxSamples,F.samples)}function Ee(F){let R=n.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function wt(F){let R=l.render.frame;m.get(F)!==R&&(m.set(F,R),F.update())}function Ke(F,R){let ne=F.colorSpace,Me=F.format,me=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ne!==Ws&&ne!==qi&&(St.getTransfer(ne)===Lt?(Me!==hi||me!==Dn)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):rt("WebGLTextures: Unsupported texture color space:",ne)),R}function at(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(f.width=F.naturalWidth||F.width,f.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(f.width=F.displayWidth,f.height=F.displayHeight):(f.width=F.width,f.height=F.height),f}this.allocateTextureUnit=ft,this.resetTextureUnits=_e,this.getTextureUnits=Ue,this.setTextureUnits=We,this.setTexture2D=Fe,this.setTexture2DArray=ze,this.setTexture3D=He,this.setTextureCube=Te,this.rebindTextures=en,this.setupRenderTarget=dn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=Tn,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Ee,this.dispose=se}function eb(i,e){function t(n,s=qi){let o,l=St.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Tu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Au)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===wu)return i.BYTE;if(n===Eu)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===ui)return i.HALF_FLOAT;if(n===Ru)return i.ALPHA;if(n===Cu)return i.RGB;if(n===hi)return i.RGBA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===pl)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===cr)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===_l)return i.RGBA_INTEGER;if(n===ya||n===xa||n===Sa||n===Ma)if(l===Lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ya)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ya)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===yl||n===xl||n===Sl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===vl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===bl||n===wl||n===El||n===Tl||n===ba||n===Al)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Ml||n===bl)return l===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===wl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return o.COMPRESSED_R11_EAC;if(n===Tl)return o.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return o.COMPRESSED_RG11_EAC;if(n===Al)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Fl||n===Nl||n===Ul||n===Ol||n===Bl||n===kl||n===zl||n===Hl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Rl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Cl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ol)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return l===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Gl)return l===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xl||n===$l||n===wa||n===ql)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Xl)return o.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var tb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nb=`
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

}`,Zu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wi({vertexShader:tb,fragmentShader:nb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new Xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ju=class extends Si{constructor(e,t){super();let n=this,s=null,o=1,l=null,h="local-floor",d=1,f=null,m=null,x=null,g=null,y=null,w=null,P=typeof XRWebGLBinding<"u",S=new Zu,v={},I=t.getContextAttributes(),z=null,D=null,O=[],L=[],M=new ut,T=null,Z=null,H=new Mn;H.viewport=new Xt;let K=new Mn;K.viewport=new Xt;let U=[H,K],q=new ll,ie=null,se=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pe){let Fe=O[pe];return Fe===void 0&&(Fe=new ls,O[pe]=Fe),Fe.getTargetRaySpace()},this.getControllerGrip=function(pe){let Fe=O[pe];return Fe===void 0&&(Fe=new ls,O[pe]=Fe),Fe.getGripSpace()},this.getHand=function(pe){let Fe=O[pe];return Fe===void 0&&(Fe=new ls,O[pe]=Fe),Fe.getHandSpace()};function fe(pe){let Fe=L.indexOf(pe.inputSource);if(Fe===-1)return;let ze=O[Fe];ze!==void 0&&(ze.update(pe.inputSource,pe.frame,f||l),ze.dispatchEvent({type:pe.type,data:pe.inputSource}))}function te(){s.removeEventListener("select",fe),s.removeEventListener("selectstart",fe),s.removeEventListener("selectend",fe),s.removeEventListener("squeeze",fe),s.removeEventListener("squeezestart",fe),s.removeEventListener("squeezeend",fe),s.removeEventListener("end",te),s.removeEventListener("inputsourceschange",ge);for(let pe=0;pe<O.length;pe++){let Fe=L[pe];Fe!==null&&(L[pe]=null,O[pe].disconnect(Fe))}ie=null,se=null,S.reset();for(let pe in v)delete v[pe];if(e.setRenderTarget(z),y=null,g=null,x=null,s=null,D=null,ft.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(M.width,M.height,!1),Z!==null){let pe=Z.camera;pe.fov=Z.fov,pe.zoom=Z.zoom,pe.updateProjectionMatrix(),Z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pe){o=pe,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pe){h=pe,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||l},this.setReferenceSpace=function(pe){f=pe},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return x===null&&P&&(x=new XRWebGLBinding(s,t)),x},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(pe){if(s=pe,s!==null){if(z=e.getRenderTarget(),s.addEventListener("select",fe),s.addEventListener("selectstart",fe),s.addEventListener("selectend",fe),s.addEventListener("squeeze",fe),s.addEventListener("squeezestart",fe),s.addEventListener("squeezeend",fe),s.addEventListener("end",te),s.addEventListener("inputsourceschange",ge),I.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(M),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let ze=null,He=null,Te=null;I.depth&&(Te=I.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ze=I.stencil?Ai:xi,He=I.stencil?Pr:ci);let Qe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:o};x=this.getBinding(),g=x.createProjectionLayer(Qe),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),D=new zn(g.textureWidth,g.textureHeight,{format:hi,type:Dn,depthTexture:new Wi(g.textureWidth,g.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,ze),stencilBuffer:I.stencil,colorSpace:e.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ze={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:o};y=new XRWebGLLayer(s,t,ze),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),D=new zn(y.framebufferWidth,y.framebufferHeight,{format:hi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}D.isXRRenderTarget=!0,this.setFoveation(d),f=null,l=await s.requestReferenceSpace(h),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ge(pe){for(let Fe=0;Fe<pe.removed.length;Fe++){let ze=pe.removed[Fe],He=L.indexOf(ze);He>=0&&(L[He]=null,O[He].disconnect(ze))}for(let Fe=0;Fe<pe.added.length;Fe++){let ze=pe.added[Fe],He=L.indexOf(ze);if(He===-1){for(let Qe=0;Qe<O.length;Qe++)if(Qe>=L.length){L.push(ze),He=Qe;break}else if(L[Qe]===null){L[Qe]=ze,He=Qe;break}if(He===-1)break}let Te=O[He];Te&&Te.connect(ze)}}function oe(pe,Fe){Fe===null?pe.matrixWorld.copy(pe.matrix):pe.matrixWorld.multiplyMatrices(Fe.matrixWorld,pe.matrix),pe.matrixWorldInverse.copy(pe.matrixWorld).invert()}this.updateCamera=function(pe){if(s===null)return;let Fe=pe.near,ze=pe.far;S.texture!==null&&(S.depthNear>0&&(Fe=S.depthNear),S.depthFar>0&&(ze=S.depthFar)),q.near=K.near=H.near=Fe,q.far=K.far=H.far=ze,(ie!==q.near||se!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),ie=q.near,se=q.far),q.layers.mask=pe.layers.mask|6,H.layers.mask=q.layers.mask&-5,K.layers.mask=q.layers.mask&-3;let He=pe.parent,Te=q.cameras;oe(q,He);for(let Qe=0;Qe<Te.length;Qe++)oe(Te[Qe],He);q.projectionMatrix.copy(H.projectionMatrix),q.projectionMatrixInverse.copy(H.projectionMatrixInverse),Z===null&&pe.isPerspectiveCamera&&(Z={camera:pe,fov:pe.fov,zoom:pe.zoom}),_e(pe,q,He)};function _e(pe,Fe,ze){ze===null?pe.matrix.copy(Fe.matrixWorld):(pe.matrix.copy(ze.matrixWorld),pe.matrix.invert(),pe.matrix.multiply(Fe.matrixWorld)),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.updateMatrixWorld(!0),pe.projectionMatrix.copy(Fe.projectionMatrix),pe.projectionMatrixInverse.copy(Fe.projectionMatrixInverse),pe.isPerspectiveCamera&&(pe.fov=Wo*2*Math.atan(1/pe.projectionMatrix.elements[5]),pe.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(g===null&&y===null))return d},this.setFoveation=function(pe){d=pe,g!==null&&(g.fixedFoveation=pe),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=pe)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(q)},this.getCameraTexture=function(pe){return v[pe]};let Ue=null;function We(pe,Fe){if(m=Fe.getViewerPose(f||l),w=Fe,m!==null){let ze=m.views;y!==null&&(e.setRenderTargetFramebuffer(D,y.framebuffer),e.setRenderTarget(D));let He=!1;ze.length!==q.cameras.length&&(q.cameras.length=0,He=!0);for(let ve=0;ve<ze.length;ve++){let ke=ze[ve],kt=null;if(y!==null)kt=y.getViewport(ke);else{let Nt=x.getViewSubImage(g,ke);kt=Nt.viewport,ve===0&&(e.setRenderTargetTextures(D,Nt.colorTexture,Nt.depthStencilTexture),e.setRenderTarget(D))}let pt=U[ve];pt===void 0&&(pt=new Mn,pt.layers.enable(ve),pt.viewport=new Xt,U[ve]=pt),pt.matrix.fromArray(ke.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(ke.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(kt.x,kt.y,kt.width,kt.height),ve===0&&(q.matrix.copy(pt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),He===!0&&q.cameras.push(pt)}let Te=s.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){x=n.getBinding();let ve=x.getDepthInformation(ze[0]);ve&&ve.isValid&&ve.texture&&S.init(ve,s.renderState)}if(Te&&Te.includes("camera-access")&&P){e.state.unbindTexture(),x=n.getBinding();for(let ve=0;ve<ze.length;ve++){let ke=ze[ve].camera;if(ke){let kt=v[ke];kt||(kt=new aa,v[ke]=kt);let pt=x.getCameraImage(ke);kt.sourceTexture=pt}}}}for(let ze=0;ze<O.length;ze++){let He=L[ze],Te=O[ze];He!==null&&Te!==void 0&&Te.update(He,Fe,f||l)}Ue&&Ue(pe,Fe),Fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Fe}),w=null}let ft=new Of;ft.setAnimationLoop(We),this.setAnimationLoop=function(pe){Ue=pe},this.dispose=function(){}}},ib=new Bt,qf=new lt;qf.set(-1,0,0,0,1,0,0,0,1);function rb(i,e){function t(S,v){S.matrixAutoUpdate===!0&&S.updateMatrix(),v.value.copy(S.matrix)}function n(S,v){v.color.getRGB(S.fogColor.value,Uu(i)),v.isFog?(S.fogNear.value=v.near,S.fogFar.value=v.far):v.isFogExp2&&(S.fogDensity.value=v.density)}function s(S,v,I,z,D){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?o(S,v):v.isMeshLambertMaterial?(o(S,v),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(o(S,v),x(S,v)):v.isMeshPhongMaterial?(o(S,v),m(S,v),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(o(S,v),g(S,v),v.isMeshPhysicalMaterial&&y(S,v,D)):v.isMeshMatcapMaterial?(o(S,v),w(S,v)):v.isMeshDepthMaterial?o(S,v):v.isMeshDistanceMaterial?(o(S,v),P(S,v)):v.isMeshNormalMaterial?o(S,v):v.isLineBasicMaterial?(l(S,v),v.isLineDashedMaterial&&h(S,v)):v.isPointsMaterial?d(S,v,I,z):v.isSpriteMaterial?f(S,v):v.isShadowMaterial?(S.color.value.copy(v.color),S.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function o(S,v){S.opacity.value=v.opacity,v.color&&S.diffuse.value.copy(v.color),v.emissive&&S.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.bumpMap&&(S.bumpMap.value=v.bumpMap,t(v.bumpMap,S.bumpMapTransform),S.bumpScale.value=v.bumpScale,v.side===vn&&(S.bumpScale.value*=-1)),v.normalMap&&(S.normalMap.value=v.normalMap,t(v.normalMap,S.normalMapTransform),S.normalScale.value.copy(v.normalScale),v.side===vn&&S.normalScale.value.negate()),v.displacementMap&&(S.displacementMap.value=v.displacementMap,t(v.displacementMap,S.displacementMapTransform),S.displacementScale.value=v.displacementScale,S.displacementBias.value=v.displacementBias),v.emissiveMap&&(S.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,S.emissiveMapTransform)),v.specularMap&&(S.specularMap.value=v.specularMap,t(v.specularMap,S.specularMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest);let I=e.get(v),z=I.envMap,D=I.envMapRotation;z&&(S.envMap.value=z,S.envMapRotation.value.setFromMatrix4(ib.makeRotationFromEuler(D)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(qf),S.reflectivity.value=v.reflectivity,S.ior.value=v.ior,S.refractionRatio.value=v.refractionRatio),v.lightMap&&(S.lightMap.value=v.lightMap,S.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,S.lightMapTransform)),v.aoMap&&(S.aoMap.value=v.aoMap,S.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,S.aoMapTransform))}function l(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform))}function h(S,v){S.dashSize.value=v.dashSize,S.totalSize.value=v.dashSize+v.gapSize,S.scale.value=v.scale}function d(S,v,I,z){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.size.value=v.size*I,S.scale.value=z*.5,v.map&&(S.map.value=v.map,t(v.map,S.uvTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function f(S,v){S.diffuse.value.copy(v.color),S.opacity.value=v.opacity,S.rotation.value=v.rotation,v.map&&(S.map.value=v.map,t(v.map,S.mapTransform)),v.alphaMap&&(S.alphaMap.value=v.alphaMap,t(v.alphaMap,S.alphaMapTransform)),v.alphaTest>0&&(S.alphaTest.value=v.alphaTest)}function m(S,v){S.specular.value.copy(v.specular),S.shininess.value=Math.max(v.shininess,1e-4)}function x(S,v){v.gradientMap&&(S.gradientMap.value=v.gradientMap)}function g(S,v){S.metalness.value=v.metalness,v.metalnessMap&&(S.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,S.metalnessMapTransform)),S.roughness.value=v.roughness,v.roughnessMap&&(S.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,S.roughnessMapTransform)),v.envMap&&(S.envMapIntensity.value=v.envMapIntensity)}function y(S,v,I){S.ior.value=v.ior,v.diffuseRoughness>0&&(S.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),v.sheen>0&&(S.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),S.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(S.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,S.sheenColorMapTransform)),v.sheenRoughnessMap&&(S.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,S.sheenRoughnessMapTransform))),v.clearcoat>0&&(S.clearcoat.value=v.clearcoat,S.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(S.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,S.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(S.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===vn&&S.clearcoatNormalScale.value.negate())),v.dispersion>0&&(S.dispersion.value=v.dispersion),v.retroreflectivity>0&&(S.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(S.iridescence.value=v.iridescence,S.iridescenceIOR.value=v.iridescenceIOR,S.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(S.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,S.iridescenceMapTransform)),v.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),v.transmission>0&&(S.transmission.value=v.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),v.transmissionMap&&(S.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,S.transmissionMapTransform)),S.thickness.value=v.thickness,v.thicknessMap&&(S.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=v.attenuationDistance,S.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(S.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(S.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=v.specularIntensity,S.specularColor.value.copy(v.specularColor),v.specularColorMap&&(S.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,S.specularColorMapTransform)),v.specularIntensityMap&&(S.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,S.specularIntensityMapTransform))}function w(S,v){v.matcap&&(S.matcap.value=v.matcap)}function P(S,v){let I=e.get(v).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sb(i,e,t,n){let s={},o={};function l(I,z){let D=z.program;n.uniformBlockBinding(I,D,s[I.id])}function h(I,z){let D=s[I.id];D===void 0&&(w(I),D=d(I),s[I.id]=D,I.addEventListener("dispose",S));let O=z.program;n.updateUBOMapping(I,O);let L=e.render.frame;o[I.id]!==L&&(f(I),o[I.id]=L)}function d(I){let z=i.createBuffer(),D=I.__size,O=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,z),i.bufferData(i.UNIFORM_BUFFER,D,O),i.bindBuffer(i.UNIFORM_BUFFER,null),z}function f(I){let z=s[I.id],D=I.uniforms,O=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,z);for(let L=0,M=D.length;L<M;L++){let T=D[L];if(Array.isArray(T))for(let Z=0,H=T.length;Z<H;Z++)m(T[Z],L,Z,O);else m(T,L,0,O)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(I,z,D,O){if(g(I,z,D,O)===!0){let L=I.__offset,M=I.value;if(Array.isArray(M)){let T=0;for(let Z=0;Z<M.length;Z++){let H=M[Z],K=P(H,!0);x(H,I.__data,T),T+=K.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}function x(I,z,D){typeof I=="number"||typeof I=="boolean"?z[D]=I:I.isMatrix3?(z[D]=I.elements[0],z[D+1]=I.elements[1],z[D+2]=I.elements[2],z[D+3]=0,z[D+4]=I.elements[3],z[D+5]=I.elements[4],z[D+6]=I.elements[5],z[D+7]=0,z[D+8]=I.elements[6],z[D+9]=I.elements[7],z[D+10]=I.elements[8],z[D+11]=0):ArrayBuffer.isView(I)?z.set(I.subarray(0,z.length-D),D):I.toArray(z,D)}function g(I,z,D,O){let L=I.value,M=z+"_"+D;if(Array.isArray(L)){O[M]===void 0&&(O[M]=[]);let T=O[M],Z=!1;for(let H=0;H<L.length;H++)y(L[H],T,H)===!0&&(Z=!0);return Z}return y(L,O,M)}function y(I,z,D){if(z[D]===void 0)return typeof I=="number"||typeof I=="boolean"?z[D]=I:ArrayBuffer.isView(I)?z[D]=I.slice():z[D]=I.clone(),!0;{let O=z[D];if(typeof I=="number"||typeof I=="boolean"){if(O!==I)return z[D]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(O.equals(I)===!1)return O.copy(I),!0}}return!1}function w(I){let z=I.uniforms,D=0,O=16;for(let M=0,T=z.length;M<T;M++){let Z=Array.isArray(z[M])?z[M]:[z[M]];for(let H=0,K=Z.length;H<K;H++){let U=Z[H],q=Array.isArray(U.value)?U.value:[U.value],ie=Array.isArray(z[M])||Array.isArray(U.value),se=D;for(let te=0,ge=q.length;te<ge;te++){let oe=q[te],_e=P(oe,ie),Ue=D%O,We=Ue%_e.boundary,ft=Ue+We;D+=We,ft!==0&&O-ft<_e.storage&&(D+=O-ft),te===0&&(se=D),D+=_e.storage}let fe=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new fe((D-se)/Float32Array.BYTES_PER_ELEMENT),U.__offset=se}}let L=D%O;return L>0&&(D+=O-L),I.__size=D,I.__cache={},this}function P(I,z){let D={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(D.boundary=4,D.storage=4):I.isVector2?(D.boundary=8,D.storage=8):I.isVector3||I.isColor?(D.boundary=16,D.storage=12):I.isVector4?(D.boundary=16,D.storage=16):I.isMatrix3?(D.boundary=16,D.storage=48):I.isMatrix4?(D.boundary=16,D.storage=64):I.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(D.boundary=16,D.storage=I.byteLength):st("WebGLRenderer: Unsupported uniform value type.",I),z===!0&&(D.boundary=16,D.storage=Math.ceil(D.storage/16)*16),D}function S(I){let z=I.target;z.removeEventListener("dispose",S),i.deleteBuffer(s[z.id]),delete s[z.id],delete o[z.id]}function v(){for(let I in s)i.deleteBuffer(s[I]);s={},o={}}return{bind:l,update:h,dispose:v}}var ab=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function ob(){return Ri===null&&(Ri=new Qs(ab,16,16,cr,ui),Ri.name="DFG_LUT",Ri.minFilter=Rn,Ri.magFilter=Rn,Ri.wrapS=yi,Ri.wrapT=yi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Ql=class{constructor(e={}){let{canvas:t=lf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:l=!1,antialias:h=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:f=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:y=Dn}=e;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=l;let P=y,S=new Set([_l,gl,ml]),v=new Set([Dn,ci,vs,Pr,dl,fl]),I=new Uint32Array(4),z=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,L=null,M=[],T=[],Z=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let H=this,K=!1,U=null,q=null,ie=null,se=null;this._outputColorSpace=Sn;let fe=0,te=0,ge=null,oe=-1,_e=null,Ue=new Xt,We=new Xt,ft=null,pe=new ot(0),Fe=0,ze=t.width,He=t.height,Te=1,Qe=null,Ft=null,ve=new Xt(0,0,ze,He),ke=new Xt(0,0,ze,He),kt=!1,pt=new tr,Nt=new Yo,$t=!1,hn=!1,zt=new Bt,Fn=new j,an=new Xt,Tn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function dn(){return ge===null?Te:1}let W=n;function tn(C,G){return t.getContext(C,G)}let Ut,Dt,Ee,wt,Ke,at,F,R,ne,Me,me,Ae,Ie,ce,ue,Ce,Ve,B,le,ye,Y,J,Pe;try{let C={alpha:!0,depth:s,stencil:o,antialias:h,premultipliedAlpha:d,preserveDrawingBuffer:f,powerPreference:m,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Re,!1),W===null){let G="webgl2";if(W=tn(G,C),W===null)throw tn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(C){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),rt("WebGLRenderer: "+C.message),C}function et(){Ut=new vS(W),Ut.init(),Y=new eb(W,Ut),Dt=new oS(W,Ut,e,Y),Ee=new jM(W,Ut),Dt.reversedDepthBuffer&&g&&Ee.buffers.depth.setReversed(!0),q=W.createFramebuffer(),ie=W.createFramebuffer(),se=W.createFramebuffer(),wt=new SS(W),Ke=new BM,at=new QM(W,Ut,Ee,Ke,Dt,Y,wt),F=new _S(H),R=new xv(W),J=new sS(W,R),ne=new yS(W,R,wt,J),Me=new bS(W,ne,R,J,wt),B=new MS(W,Dt,at),ue=new lS(Ke),me=new OM(H,F,Ut,Dt,J,ue),Ae=new rb(H,Ke),Ie=new zM,ce=new $M(Ut),Ve=new rS(H,F,Ee,Me,w,d),Ce=new KM(H,Me,Dt),Pe=new sb(W,wt,Dt,Ee),le=new aS(W,Ut,wt),ye=new xS(W,Ut,wt),wt.programs=me.programs,H.capabilities=Dt,H.extensions=Ut,H.properties=Ke,H.renderLists=Ie,H.shadowMap=Ce,H.state=Ee,H.info=wt}P!==Dn&&(Z=new ES(P,t.width,t.height,h,s,o));let xe=new Ju(H,W);this.xr=xe,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let C=Ut.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ut.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return Te},this.setPixelRatio=function(C){C===void 0||C===Te||(Te=C,this.setSize(ze,He,!1))},this.getSize=function(C){return C.set(ze,He)},this.setSize=function(C,G,re=!0){if(xe.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}ze=C,He=G,t.width=Math.floor(C*Te),t.height=Math.floor(G*Te),re===!0&&(t.style.width=C+"px",t.style.height=G+"px"),Z!==null&&Z.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(ze*Te,He*Te).floor()},this.setDrawingBufferSize=function(C,G,re){ze=C,He=G,Te=re,t.width=Math.floor(C*re),t.height=Math.floor(G*re),Z!==null&&Z.setSize(t.width,t.height),this.setViewport(0,0,C,G)},this.setEffects=function(C){if(P===Dn){rt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let G=0;G<C.length;G++)if(C[G].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(Ue)},this.getViewport=function(C){return C.copy(ve)},this.setViewport=function(C,G,re,ee){C.isVector4?ve.set(C.x,C.y,C.z,C.w):ve.set(C,G,re,ee),Ee.viewport(Ue.copy(ve).multiplyScalar(dn()).round())},this.getScissor=function(C){return C.copy(ke)},this.setScissor=function(C,G,re,ee){C.isVector4?ke.set(C.x,C.y,C.z,C.w):ke.set(C,G,re,ee),Ee.scissor(We.copy(ke).multiplyScalar(dn()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(C){Ee.setScissorTest(kt=C)},this.setOpaqueSort=function(C){Qe=C},this.setTransparentSort=function(C){Ft=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(C=!0,G=!0,re=!0){let ee=0;if(C){let V=!1;if(ge!==null){let Le=ge.texture.format;V=S.has(Le)}if(V){let Le=ge.texture.type,Xe=v.has(Le),De=Ve.getClearColor(),Ne=Ve.getClearAlpha(),Ze=De.r,it=De.g,vt=De.b;Xe?(I[0]=Ze,I[1]=it,I[2]=vt,I[3]=Ne,W.clearBufferuiv(W.COLOR,0,I)):(z[0]=Ze,z[1]=it,z[2]=vt,z[3]=Ne,W.clearBufferiv(W.COLOR,0,z))}else ee|=W.COLOR_BUFFER_BIT}G&&(ee|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),re&&(ee|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&W.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),U=C},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),Z!==null&&Z.dispose(),Ve.dispose(),Ie.dispose(),ce.dispose(),at.dispose(),Ke.dispose(),F.dispose(),Me.dispose(),ne.dispose(),J.dispose(),Pe.dispose(),me.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",hr),xe.removeEventListener("sessionend",Br),Fi.stop()};function nt(C){C.preventDefault(),Fu("WebGLRenderer: Context Lost."),K=!0}function Ye(){Fu("WebGLRenderer: Context Restored."),K=!1;let C=wt.autoReset,G=Ce.enabled,re=Ce.autoUpdate,ee=Ce.needsUpdate,V=Ce.type;et(),wt.autoReset=C,Ce.enabled=G,Ce.autoUpdate=re,Ce.needsUpdate=ee,Ce.type=V}function Re(C){rt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){let G=C.target;G.removeEventListener("dispose",ct),Kt(G)}function Kt(C){Nn(C),Ke.remove(C)}function Nn(C){let G=Ke.get(C).programs;G!==void 0&&(G.forEach(function(re){me.releaseProgram(re)}),(C.isShaderMaterial||C.isNodeMaterial)&&me.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,re,ee,V,Le){G===null&&(G=Tn);let Xe=V.isMesh&&V.matrixWorld.determinantAffine()<0,De=Yi(C,G,re,ee,V);Ee.setMaterial(ee,Xe);let Ne=re.index,Ze=1;if(ee.wireframe===!0){if(Ne=ne.getWireframeAttribute(re),Ne===void 0)return;Ze=2}let it=re.drawRange,vt=re.attributes.position,$e=it.start*Ze,mt=(it.start+it.count)*Ze;Le!==null&&($e=Math.max($e,Le.start*Ze),mt=Math.min(mt,(Le.start+Le.count)*Ze)),Ne!==null?($e=Math.max($e,0),mt=Math.min(mt,Ne.count)):vt!=null&&($e=Math.max($e,0),mt=Math.min(mt,vt.count));let qt=mt-$e;if(qt<0||qt===1/0)return;J.setup(V,ee,De,re,Ne);let b,tt=le;if(Ne!==null&&(b=R.get(Ne),tt=ye,tt.setIndex(b)),V.isMesh)ee.wireframe===!0?(Ee.setLineWidth(ee.wireframeLinewidth*dn()),tt.setMode(W.LINES)):tt.setMode(W.TRIANGLES);else if(V.isLine){let fn=ee.linewidth;fn===void 0&&(fn=1),Ee.setLineWidth(fn*dn()),V.isLineSegments?tt.setMode(W.LINES):V.isLineLoop?tt.setMode(W.LINE_LOOP):tt.setMode(W.LINE_STRIP)}else V.isPoints?tt.setMode(W.POINTS):V.isSprite&&tt.setMode(W.TRIANGLES);if(V.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{let fn=V._multiDrawStarts,Ge=V._multiDrawCounts,jt=V._multiDrawCount,Et=Ne?R.get(Ne).bytesPerElement:1,Ni=Ke.get(ee).currentProgram.getUniforms();for(let pn=0;pn<jt;pn++)Ni.setValue(W,"_gl_DrawID",pn),tt.render(fn[pn]/Et,Ge[pn])}else if(V.isInstancedMesh)tt.renderInstances($e,qt,V.count);else if(re.isInstancedBufferGeometry){let fn=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ge=Math.min(re.instanceCount,fn);tt.renderInstances($e,qt,Ge)}else tt.render($e,qt)};function Xn(C,G,re,ee){U!==null&&C.isNodeMaterial&&U.setObject(ee,C),$t===!0&&ue.setState(C,re,!1),C.transparent===!0&&C.side===Ln&&C.forceSinglePass===!1?(C.side=vn,C.needsUpdate=!0,dr(C,G,ee),C.side=or,C.needsUpdate=!0,dr(C,G,ee),C.side=Ln):dr(C,G,ee)}this.compile=function(C,G,re=null){re===null&&(re=C),U!==null&&U.renderStart(C,G,re),L=ce.get(re),L.init(G),T.push(L),re.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(L.pushLight(V),V.castShadow&&L.pushShadow(V))}),C!==re&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(L.pushLight(V),V.castShadow&&L.pushShadow(V))}),L.setupLights(),U!==null&&U.updateLights(L.state.lightsArray),hn=this.localClippingEnabled,$t=ue.init(this.clippingPlanes,hn),$t===!0&&ue.setGlobalState(this.clippingPlanes,G),U!==null&&Ce.render(L.state.shadowsArray,re,G);let ee=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;let Le=V.material;if(Le)if(Array.isArray(Le))for(let Xe=0;Xe<Le.length;Xe++){let De=Le[Xe];Xn(De,re,G,V),ee.add(De)}else Xn(Le,re,G,V),ee.add(Le)}),L=T.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(C,G,re=null){let ee=this.compile(C,G,re);return new Promise(V=>{function Le(){if(ee.forEach(function(Xe){let Ne=Ke.get(Xe).currentProgram;(Ne===void 0||Ne.isReady())&&ee.delete(Xe)}),ee.size===0){V(C);return}setTimeout(Le,10)}Ut.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Rs=null;function Or(C){Rs&&Rs(C)}function hr(){Fi.stop()}function Br(){Fi.start()}let Fi=new Of;Fi.setAnimationLoop(Or),typeof self<"u"&&Fi.setContext(self),this.setAnimationLoop=function(C){Rs=C,xe.setAnimationLoop(C),C===null?Fi.stop():Fi.start()},xe.addEventListener("sessionstart",hr),xe.addEventListener("sessionend",Br),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){rt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(K===!0)return;U!==null&&U.renderStart(C,G);let re=xe.enabled===!0&&xe.isPresenting===!0,ee=Z!==null&&(ge===null||re)&&Z.begin(H,ge);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),C.isScene===!0&&C.onBeforeRender(H,C,G,ge),L=ce.get(C,T.length),L.init(G),L.state.textureUnits=at.getTextureUnits(),T.push(L),zt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Nt.setFromArrayCamera(G):pt.setFromProjectionMatrix(zt,Yn,G.reversedDepth),hn=this.localClippingEnabled,$t=ue.init(this.clippingPlanes,hn),O=Ie.get(C,M.length),O.init(),M.push(O),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let Xe=H.xr.getDepthSensingMesh();Xe!==null&&Cs(Xe,G,-1/0,H.sortObjects)}Cs(C,G,0,H.sortObjects),O.finish(),U!==null&&U.updateLights(L.state.lightsArray),H.sortObjects===!0&&O.sort(Qe,Ft),en=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,en&&Ve.addToRenderList(O,C),this.info.autoReset===!0&&this.info.reset(),$t===!0&&ue.beginShadows();let V=L.state.shadowsArray;if(Ce.render(V,C,G),$t===!0&&ue.endShadows(),(ee&&Z.hasRenderPass())===!1){let Xe=O.opaque,De=O.transmissive;if(L.setupLights(),G.isArrayCamera){let Ne=G.cameras;if(De.length>0)for(let Ze=0,it=Ne.length;Ze<it;Ze++){let vt=Ne[Ze];Ps(Xe,De,C,vt)}en&&Ve.render(C);for(let Ze=0,it=Ne.length;Ze<it;Ze++){let vt=Ne[Ze];Ua(O,C,vt,vt.viewport)}}else De.length>0&&Ps(Xe,De,C,G),en&&Ve.render(C),Ua(O,C,G)}ge!==null&&te===0&&(at.updateMultisampleRenderTarget(ge),at.updateRenderTargetMipmap(ge)),ee&&Z.end(H),C.isScene===!0&&C.onAfterRender(H,C,G),J.resetDefaultState(),oe=-1,_e=null,T.pop(),T.length>0?(L=T[T.length-1],at.setTextureUnits(L.state.textureUnits),$t===!0&&ue.setGlobalState(H.clippingPlanes,L.state.camera)):L=null,M.pop(),M.length>0?O=M[M.length-1]:O=null,U!==null&&U.renderEnd()};function Cs(C,G,re,ee){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)L.pushLight(C),C.castShadow&&L.pushShadow(C);else if(C.isSprite){let Xe=G.isArrayCamera?Nt:pt;if(!C.frustumCulled||C.intersectsFrustum(Xe)){ee&&an.setFromMatrixPosition(C.matrixWorld).applyMatrix4(zt);let De=Me.update(C),Ne=C.material;Ne.visible&&O.push(C,De,Ne,re,an.z,null,G)}}else if(C.isMesh||C.isLine||C.isPoints){let Xe=G.isArrayCamera?Nt:pt;if(!C.frustumCulled||C.intersectsFrustum(Xe)){let De=Me.update(C),Ne=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),an.copy(C.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),an.copy(De.boundingSphere.center)),an.applyMatrix4(C.matrixWorld).applyMatrix4(zt)),Array.isArray(Ne)){let Ze=De.groups;for(let it=0,vt=Ze.length;it<vt;it++){let $e=Ze[it],mt=Ne[$e.materialIndex];mt&&mt.visible&&O.push(C,De,mt,re,an.z,$e,G)}}else Ne.visible&&O.push(C,De,Ne,re,an.z,null,G)}}}let Le=C.children;for(let Xe=0,De=Le.length;Xe<De;Xe++)Cs(Le[Xe],G,re,ee)}function Ua(C,G,re,ee){let{opaque:V,transmissive:Le,transparent:Xe}=C;L.setupLightsView(re),$t===!0&&ue.setGlobalState(H.clippingPlanes,re),ee&&Ee.viewport(Ue.copy(ee)),V.length>0&&kr(V,G,re),Le.length>0&&kr(Le,G,re),Xe.length>0&&kr(Xe,G,re),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Ps(C,G,re,ee){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ee.id]===void 0){let $e=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ee.id]=new zn(1,1,{generateMipmaps:!0,type:$e?ui:Dn,minFilter:Cr,samples:Math.max(4,Dt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let Le=L.state.transmissionRenderTarget[ee.id],Xe=ee.viewport||Ue;Le.setSize(Xe.z*H.transmissionResolutionScale,Xe.w*H.transmissionResolutionScale);let De=H.getRenderTarget(),Ne=H.getActiveCubeFace(),Ze=H.getActiveMipmapLevel();H.setRenderTarget(Le),H.getClearColor(pe),Fe=H.getClearAlpha(),Fe<1&&H.setClearColor(16777215,.5),H.clear(),en&&Ve.render(re);let it=H.toneMapping;H.toneMapping=Ti;let vt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),L.setupLightsView(ee),$t===!0&&ue.setGlobalState(H.clippingPlanes,ee),kr(C,re,ee),at.updateMultisampleRenderTarget(Le),at.updateRenderTargetMipmap(Le),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let mt=0,qt=G.length;mt<qt;mt++){let b=G[mt],{object:tt,geometry:fn,material:Ge,group:jt}=b;if(Ge.side===Ln&&tt.layers.test(ee.layers)){let Et=Ge.side;Ge.side=vn,Ge.needsUpdate=!0,Oa(tt,re,ee,fn,Ge,jt),Ge.side=Et,Ge.needsUpdate=!0,$e=!0}}$e===!0&&(at.updateMultisampleRenderTarget(Le),at.updateRenderTargetMipmap(Le))}H.setRenderTarget(De,Ne,Ze),H.setClearColor(pe,Fe),vt!==void 0&&(ee.viewport=vt),H.toneMapping=it}function kr(C,G,re){let ee=G.isScene===!0?G.overrideMaterial:null;for(let V=0,Le=C.length;V<Le;V++){let Xe=C[V],{object:De,geometry:Ne,group:Ze}=Xe,it=Xe.material;it.allowOverride===!0&&ee!==null&&(it=ee),De.layers.test(re.layers)&&Oa(De,G,re,Ne,it,Ze)}}function Oa(C,G,re,ee,V,Le){U!==null&&V.isNodeMaterial&&U.setObject(C,V),C.onBeforeRender(H,G,re,ee,V,Le),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(H,G,re,ee,C,Le),V.transparent===!0&&V.side===Ln&&V.forceSinglePass===!1?(V.side=vn,V.needsUpdate=!0,H.renderBufferDirect(re,G,ee,V,C,Le),V.side=or,V.needsUpdate=!0,H.renderBufferDirect(re,G,ee,V,C,Le),V.side=Ln):H.renderBufferDirect(re,G,ee,V,C,Le),C.onAfterRender(H,G,re,ee,V,Le)}function Ba(C){let G=0;for(let re of C)re.texture!==null&&G++;return G}function dr(C,G,re){G.isScene!==!0&&(G=Tn);let ee=Ke.get(C),V=L.state.lights,Le=L.state.shadowsArray,Xe=V.state.version,De=me.getParameters(C,V.state,Le,G,re,L.state.lightProbeGridArray),Ne=me.getProgramCacheKey(De),Ze=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,ee.fog=G.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=F.get(C.envMap||ee.environment,it),ee.envMapRotation=ee.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ze===void 0&&(C.addEventListener("dispose",ct),Ze=new Map,ee.programs=Ze,ee.programVariants=new Map);let vt=Ze.get(Ne);if(vt!==void 0){if(ee.currentProgram===vt&&ee.lightsStateVersion===Xe)return Is(C,De),vt}else De.uniforms=me.getUniforms(C),U!==null&&C.isNodeMaterial&&U.build(C,re,De),C.onBeforeCompile(De,H),vt=me.acquireProgram(De,Ne),Ze.set(Ne,vt),ee.uniforms=De.uniforms;let $e=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&($e.clippingPlanes=ue.uniform),Is(C,De),ee.needsLights=Zi(C),ee.lightsStateVersion=Xe,ee.needsLights&&($e.ambientLightColor.value=V.state.ambient,$e.sunLights.value=V.state.sun,$e.sunLightShadows.value=V.state.sunShadow,$e.directionalLights.value=V.state.directional,$e.directionalLightShadows.value=V.state.directionalShadow,$e.spotLights.value=V.state.spot,$e.spotLightShadows.value=V.state.spotShadow,$e.rectAreaLights.value=V.state.rectArea,$e.ltc_1.value=V.state.rectAreaLTC1,$e.ltc_2.value=V.state.rectAreaLTC2,$e.pointLights.value=V.state.point,$e.pointLightShadows.value=V.state.pointShadow,$e.hemisphereLights.value=V.state.hemi,$e.sunShadowMatrix.value=V.state.sunShadowMatrix,$e.sunShadowCascade.value=V.state.sunShadowCascade,$e.directionalShadowMatrix.value=V.state.directionalShadowMatrix,$e.spotLightMatrix.value=V.state.spotLightMatrix,$e.spotLightMap.value=V.state.spotLightMap,$e.pointShadowMatrix.value=V.state.pointShadowMatrix),ee.numLightProbeGrids=Ba(L.state.lightProbeGridArray),ee.currentProgram=vt,ee.uniformsList=null,vt}function Pt(C,G,re,ee,V){let Le=Ke.get(C),Xe=Le.currentProgram.id+","+ee+","+V,De=Le.programVariants.get(Xe);return De===void 0?(De=dr(C,G,re),Le.programVariants.set(Xe,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=ee,Le.toneMapping=V),De}function ka(C){if(C.uniformsList===null){let G=C.currentProgram.getUniforms();C.uniformsList=ys.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function Is(C,G){let re=Ke.get(C);re.outputColorSpace=G.outputColorSpace,re.batching=G.batching,re.batchingColor=G.batchingColor,re.instancing=G.instancing,re.instancingColor=G.instancingColor,re.instancingMorph=G.instancingMorph,re.skinning=G.skinning,re.morphTargets=G.morphTargets,re.morphNormals=G.morphNormals,re.morphColors=G.morphColors,re.morphTargetsCount=G.morphTargetsCount,re.numClippingPlanes=G.numClippingPlanes,re.numIntersection=G.numClipIntersection,re.vertexAlphas=G.vertexAlphas,re.vertexTangents=G.vertexTangents,re.toneMapping=G.toneMapping}function Yi(C,G,re,ee,V){G.isScene!==!0&&(G=Tn),at.resetTextureUnits();let Le=G.fog,Xe=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?G.environment:null,De=ge===null?H.outputColorSpace:ge.isXRRenderTarget===!0?ge.texture.colorSpace:St.workingColorSpace,Ne=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ze=F.get(ee.envMap||Xe,Ne),it=ee.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,vt=!!re.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),$e=!!re.morphAttributes.position,mt=!!re.morphAttributes.normal,qt=!!re.morphAttributes.color,b=Ti;ee.toneMapped&&(ge===null||ge.isXRRenderTarget===!0)&&(b=H.toneMapping);let tt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,fn=tt!==void 0?tt.length:0,Ge=Ke.get(ee),jt=L.state.lights;if($t===!0&&(hn===!0||C!==_e)){let Rt=C===_e&&ee.id===oe;ue.setState(ee,C,Rt)}let Et=!1,Ni=!1;ee.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==jt.state.version||V.isBatchedMesh&&Ge.batching===!1||!V.isBatchedMesh&&Ge.batching===!0||V.isBatchedMesh&&Ge.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&Ge.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&Ge.instancing===!1||!V.isInstancedMesh&&Ge.instancing===!0||V.isSkinnedMesh&&Ge.skinning===!1||!V.isSkinnedMesh&&Ge.skinning===!0||V.isInstancedMesh&&Ge.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Ge.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Ge.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Ge.instancingMorph===!1&&V.morphTexture!==null||Ge.envMap!==Ze||ee.fog===!0&&Ge.fog!==Le||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==ue.numPlanes||Ge.numIntersection!==ue.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==vt||Ge.morphTargets!==$e||Ge.morphNormals!==mt||Ge.morphColors!==qt||Ge.morphTargetsCount!==fn||Ge.numLightProbeGrids!==Ba(L.state.lightProbeGridArray)?Et=!0:(Ge.outputColorSpace!==De||Ge.toneMapping!==b)&&(Ni=!0):(Et=!0,Ge.__version=ee.version);let pn=Ge.currentProgram;(Et===!0||Ni===!0)&&(pn=Ni===!0?Pt(ee,G,V,De,b):dr(ee,G,V),U&&ee.isNodeMaterial&&U.onUpdateProgram(ee,pn,Ge));let zr=!1,di=!1,Ui=!1,Mt=pn.getUniforms(),nn=Ge.uniforms;if(Ee.useProgram(pn.program)&&(zr=!0,di=!0,Ui=!0),ee.id!==oe&&(oe=ee.id,di=!0),zr||_e!==C){Ee.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Mt.setValue(W,"projectionMatrix",C.projectionMatrix),Mt.setValue(W,"viewMatrix",C.matrixWorldInverse);let Ht=Mt.map.cameraPosition;Ht!==void 0&&Ht.setValue(W,Fn.setFromMatrixPosition(C.matrixWorld)),Dt.logarithmicDepthBuffer&&Mt.setValue(W,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Mt.setValue(W,"isOrthographic",C.isOrthographicCamera===!0),_e!==C&&(_e=C,di=!0,Ui=!0)}if(Ge.needsLights&&(jt.state.sunShadowMap.length>0&&Mt.setValue(W,"sunShadowMap",jt.state.sunShadowMap,at),jt.state.directionalShadowMap.length>0&&Mt.setValue(W,"directionalShadowMap",jt.state.directionalShadowMap,at),jt.state.spotShadowMap.length>0&&Mt.setValue(W,"spotShadowMap",jt.state.spotShadowMap,at),jt.state.pointShadowMap.length>0&&Mt.setValue(W,"pointShadowMap",jt.state.pointShadowMap,at)),V.isSkinnedMesh){Mt.setOptional(W,V,"bindMatrix"),Mt.setOptional(W,V,"bindMatrixInverse");let Rt=V.skeleton;Rt&&(Rt.boneTexture===null&&Rt.computeBoneTexture(),Mt.setValue(W,"boneTexture",Rt.boneTexture,at))}V.isBatchedMesh&&(Mt.setOptional(W,V,"batchingTexture"),Mt.setValue(W,"batchingTexture",V._matricesTexture,at),Mt.setOptional(W,V,"batchingIdTexture"),Mt.setValue(W,"batchingIdTexture",V._indirectTexture,at),Mt.setOptional(W,V,"batchingColorTexture"),V._colorsTexture!==null&&Mt.setValue(W,"batchingColorTexture",V._colorsTexture,at));let Ct=re.morphAttributes;if((Ct.position!==void 0||Ct.normal!==void 0||Ct.color!==void 0)&&B.update(V,re,pn),(di||Ge.receiveShadow!==V.receiveShadow)&&(Ge.receiveShadow=V.receiveShadow,Mt.setValue(W,"receiveShadow",V.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&G.environment!==null&&(nn.envMapIntensity.value=G.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=ob()),di){if(Mt.setValue(W,"toneMappingExposure",H.toneMappingExposure),Ge.needsLights&&Ls(nn,Ui),Le&&ee.fog===!0&&Ae.refreshFogUniforms(nn,Le),Ae.refreshMaterialUniforms(nn,ee,Te,He,L.state.transmissionRenderTarget[C.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Rt=D,Ht=0;for(let An of L.state.lightProbeGridArray)An.texture!==null&&(Rt.textures[Ht]=An.texture,Rt.min[Ht]=An.boundingBox.min,Rt.max[Ht]=An.boundingBox.max,Rt.resolution[Ht]=An.resolution,Rt.intensity[Ht]=An.intensity,Ht++);for(let An in Rt)Rt[An].length=Ht;nn.probesSH.value=Rt.textures,nn.probesMin.value=Rt.min,nn.probesMax.value=Rt.max,nn.probesResolution.value=Rt.resolution,nn.probesIntensity.value=Rt.intensity}ys.upload(W,ka(Ge),nn,at)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(ys.upload(W,ka(Ge),nn,at),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Mt.setValue(W,"center",V.center),Mt.setValue(W,"modelViewMatrix",V.modelViewMatrix),Mt.setValue(W,"normalMatrix",V.normalMatrix),Mt.setValue(W,"modelMatrix",V.matrixWorld),ee.uniformsGroups!==void 0){let Rt=ee.uniformsGroups;for(let Ht=0,An=Rt.length;Ht<An;Ht++){let Ji=Rt[Ht];Pe.update(Ji,pn),Pe.bind(Ji,pn)}}return pn}function Ls(C,G){C.ambientLightColor.needsUpdate=G,C.sunLights.needsUpdate=G,C.sunLightShadows.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Zi(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return te},this.getRenderTarget=function(){return ge},this.setRenderTargetTextures=function(C,G,re){let ee=Ke.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ke.get(C.texture).__webglTexture=G,Ke.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:re,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,G){let re=Ke.get(C);re.__webglFramebuffer=G,re.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,re=0){ge=C,fe=G,te=re;let ee=null,V=!1,Le=!1;if(C){let De=Ke.get(C);if(De.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(W.FRAMEBUFFER,De.__webglFramebuffer),Ue.copy(C.viewport),We.copy(C.scissor),ft=C.scissorTest,Ee.viewport(Ue),Ee.scissor(We),Ee.setScissorTest(ft),oe=-1;return}else if(De.__webglFramebuffer===void 0)at.setupRenderTarget(C);else if(De.__hasExternalTextures)at.rebindTextures(C,Ke.get(C.texture).__webglTexture,Ke.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(De.__boundDepthTexture!==it){if(it!==null&&Ke.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(C)}}let Ne=C.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Le=!0);let Ze=Ke.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ze[G])?ee=Ze[G][re]:ee=Ze[G],V=!0):C.samples>0&&at.useMultisampledRTT(C)===!1?ee=Ke.get(C).__webglMultisampledFramebuffer:Array.isArray(Ze)?ee=Ze[re]:ee=Ze,Ue.copy(C.viewport),We.copy(C.scissor),ft=C.scissorTest}else Ue.copy(ve).multiplyScalar(Te).round(),We.copy(ke).multiplyScalar(Te).round(),ft=kt;if(re!==0&&(ee=q),Ee.bindFramebuffer(W.FRAMEBUFFER,ee)&&Ee.drawBuffers(C,ee),Ee.viewport(Ue),Ee.scissor(We),Ee.setScissorTest(ft),V){let De=Ke.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+G,De.__webglTexture,re)}else if(Le){let De=G;for(let Ne=0;Ne<C.textures.length;Ne++){let Ze=Ke.get(C.textures[Ne]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+Ne,Ze.__webglTexture,re,De)}}else if(C!==null&&re!==0){let De=Ke.get(C.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,De.__webglTexture,re)}oe=-1};function Ds(C){let G=Ke.get(C);return(G.__readFormat!==C.format||G.__readType!==C.type)&&(G.__readFormat=C.format,G.__readType=C.type,G.__formatReadable=Dt.textureFormatReadable(C.format),G.__typeReadable=Dt.textureTypeReadable(C.type)),G}this.readRenderTargetPixels=function(C,G,re,ee,V,Le,Xe,De=0){if(!(C&&C.isWebGLRenderTarget)){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=Ke.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ne=Ne[Xe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne){let Ze=Ee.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Ne);try{let it=C.textures[De],vt=it.format,$e=it.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);let mt=Ds(it);if(mt.__formatReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){rt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-ee&&re>=0&&re<=C.height-V&&W.readPixels(G,re,ee,V,Y.convert(vt),Y.convert($e),Le)}finally{Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(C,G,re,ee,V,Le,Xe,De=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=Ke.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ne=Ne[Xe]),Array.isArray(Ne)&&(Ne=Ne[0]),Ne)if(G>=0&&G<=C.width-ee&&re>=0&&re<=C.height-V){let Ze=Ee.getBoundFramebuffer(W.READ_FRAMEBUFFER);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Ne);let it=C.textures[De],vt=it.format,$e=it.type;C.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+De);let mt=Ds(it);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,qt),W.bufferData(W.PIXEL_PACK_BUFFER,Le.byteLength,W.STREAM_READ),W.readPixels(G,re,ee,V,Y.convert(vt),Y.convert($e),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Ze);let b=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await uf(W,b,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,qt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Le),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(qt),W.deleteSync(b),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,G=null,re=0){let ee=Math.pow(2,-re),V=Math.floor(C.image.width*ee),Le=Math.floor(C.image.height*ee),Xe=G!==null?G.x:0,De=G!==null?G.y:0;at.setTexture2D(C,0),Ee.activeTexture(W.TEXTURE0),W.copyTexSubImage2D(W.TEXTURE_2D,re,0,0,Xe,De,V,Le),Ee.unbindTexture()},this.copyTextureToTexture=function(C,G,re=null,ee=null,V=0,Le=0){let Xe,De,Ne,Ze,it,vt,$e,mt,qt,b=C.isCompressedTexture?C.mipmaps[Le]:C.image;if(re!==null)Xe=re.max.x-re.min.x,De=re.max.y-re.min.y,Ne=re.isBox3?re.max.z-re.min.z:1,Ze=re.min.x,it=re.min.y,vt=re.isBox3?re.min.z:0;else{let Mt=Math.pow(2,-V);Xe=Math.floor(C.width*Mt),De=Math.floor(C.height*Mt),C.isDataArrayTexture?Ne=b.depth:C.isData3DTexture?Ne=Math.floor(b.depth*Mt):Ne=1,Ze=0,it=0,vt=0}ee!==null?($e=ee.x,mt=ee.y,qt=ee.z):($e=0,mt=0,qt=0);let tt=Y.convert(G.format),fn=Y.convert(G.type),Ge;G.isData3DTexture?(at.setTexture3D(G,0),Ge=W.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(at.setTexture2DArray(G,0),Ge=W.TEXTURE_2D_ARRAY):(at.setTexture2D(G,0),Ge=W.TEXTURE_2D),Ee.activeTexture(W.TEXTURE0),Ee.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,G.flipY),Ee.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ee.pixelStorei(W.UNPACK_ALIGNMENT,G.unpackAlignment);let jt=Ee.getParameter(W.UNPACK_ROW_LENGTH),Et=Ee.getParameter(W.UNPACK_IMAGE_HEIGHT),Ni=Ee.getParameter(W.UNPACK_SKIP_PIXELS),pn=Ee.getParameter(W.UNPACK_SKIP_ROWS),zr=Ee.getParameter(W.UNPACK_SKIP_IMAGES);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,b.width),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b.height),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,Ze),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,it),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,vt);let di=C.isDataArrayTexture||C.isData3DTexture,Ui=G.isDataArrayTexture||G.isData3DTexture;if(C.isDepthTexture){let Mt=Ke.get(C),nn=Ke.get(G),Ct=Ke.get(Mt.__renderTarget),Rt=Ke.get(nn.__renderTarget);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,Ct.__webglFramebuffer),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Ht=0;Ht<Ne;Ht++)di&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.get(C).__webglTexture,V,vt+Ht),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ke.get(G).__webglTexture,Le,qt+Ht)),W.blitFramebuffer(Ze,it,Ze+Xe,it+De,$e,mt,$e+Xe,mt+De,W.DEPTH_BUFFER_BIT,W.NEAREST);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(V!==0||C.isRenderTargetTexture||Ke.has(C)){let Mt=Ke.get(C),nn=Ke.get(G);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,ie),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,se);for(let Ct=0;Ct<Ne;Ct++)di?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Mt.__webglTexture,V,vt+Ct):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Mt.__webglTexture,V),Ui?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,nn.__webglTexture,Le,qt+Ct):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,nn.__webglTexture,Le),V!==0?W.blitFramebuffer(Ze,it,Ze+Xe,it+De,$e,mt,$e+Xe,mt+De,W.COLOR_BUFFER_BIT,W.NEAREST):Ui?W.copyTexSubImage3D(Ge,Le,$e,mt,qt+Ct,Ze,it,Xe,De):W.copyTexSubImage2D(Ge,Le,$e,mt,Ze,it,Xe,De);Ee.bindFramebuffer(W.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Ui?C.isDataTexture||C.isData3DTexture?W.texSubImage3D(Ge,Le,$e,mt,qt,Xe,De,Ne,tt,fn,b.data):G.isCompressedArrayTexture?W.compressedTexSubImage3D(Ge,Le,$e,mt,qt,b.width,b.height,Ne,tt,b.data):W.texSubImage3D(Ge,Le,$e,mt,qt,Xe,De,Ne,tt,fn,b):C.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Le,$e,mt,Xe,De,tt,fn,b.data):C.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Le,$e,mt,b.width,b.height,tt,b.data):W.texSubImage2D(W.TEXTURE_2D,Le,$e,mt,Xe,De,tt,fn,b);Ee.pixelStorei(W.UNPACK_ROW_LENGTH,jt),Ee.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Et),Ee.pixelStorei(W.UNPACK_SKIP_PIXELS,Ni),Ee.pixelStorei(W.UNPACK_SKIP_ROWS,pn),Ee.pixelStorei(W.UNPACK_SKIP_IMAGES,zr),Le===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&W.generateMipmap(Ge),Ee.unbindTexture()},this.initRenderTarget=function(C){Ke.get(C).__webglFramebuffer===void 0&&at.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?at.setTextureCube(C,0):C.isData3DTexture?at.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?at.setTexture2DArray(C,0):at.setTexture2D(C,0),Ee.unbindTexture()},this.resetState=function(){fe=0,te=0,ge=null,Ee.reset(),J.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var Pa=new j;function jn(i,e,t,n,s,o){let l=2*Math.PI*s/4,h=Math.max(o-2*s,0),d=Math.PI/4;Pa.copy(e),Pa[n]=0,Pa.normalize();let f=.5*l/(l+h),m=1-Pa.angleTo(i)/d;return Math.sign(Pa[t])===1?m*f:h/(l+h)+f+f*(1-m)}var Lr=class i extends Pn{constructor(e=1,t=1,n=1,s=2,o=.1){let l=s*2+1;if(o=Math.min(e/2,t/2,n/2,o),super(1,1,1,l,l,l),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:o},l===1)return;let h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;let d=new j,f=new j,m=new j(e,t,n).divideScalar(2).subScalar(o),x=this.attributes.position.array,g=this.attributes.normal.array,y=this.attributes.uv.array,w=x.length/6,P=new j,S=.5/l;for(let v=0,I=0;v<x.length;v+=3,I+=2)switch(d.fromArray(x,v),f.copy(d),f.x-=Math.sign(f.x)*S,f.y-=Math.sign(f.y)*S,f.z-=Math.sign(f.z)*S,f.normalize(),x[v+0]=m.x*Math.sign(d.x)+f.x*o,x[v+1]=m.y*Math.sign(d.y)+f.y*o,x[v+2]=m.z*Math.sign(d.z)+f.z*o,g[v+0]=f.x,g[v+1]=f.y,g[v+2]=f.z,Math.floor(v/w)){case 0:P.set(1,0,0),y[I+0]=jn(P,f,"z","y",o,n),y[I+1]=1-jn(P,f,"y","z",o,t);break;case 1:P.set(-1,0,0),y[I+0]=1-jn(P,f,"z","y",o,n),y[I+1]=1-jn(P,f,"y","z",o,t);break;case 2:P.set(0,1,0),y[I+0]=1-jn(P,f,"x","z",o,e),y[I+1]=jn(P,f,"z","x",o,n);break;case 3:P.set(0,-1,0),y[I+0]=1-jn(P,f,"x","z",o,e),y[I+1]=1-jn(P,f,"z","x",o,n);break;case 4:P.set(0,0,1),y[I+0]=1-jn(P,f,"x","y",o,e),y[I+1]=1-jn(P,f,"y","x",o,t);break;case 5:P.set(0,0,-1),y[I+0]=jn(P,f,"x","y",o,e),y[I+1]=1-jn(P,f,"y","x",o,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var nc=class extends Er{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Pn;e.deleteAttribute("uv");let t=new Kn({side:vn}),n=new Kn,s=new ar(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let o=new gt(e,t);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);let l=new ta(e,n,6),h=new on;h.position.set(-10.906,2.009,1.846),h.rotation.set(0,-.195,0),h.scale.set(2.328,7.905,4.651),h.updateMatrix(),l.setMatrixAt(0,h.matrix),h.position.set(-5.607,-.754,-.758),h.rotation.set(0,.994,0),h.scale.set(1.97,1.534,3.955),h.updateMatrix(),l.setMatrixAt(1,h.matrix),h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),h.updateMatrix(),l.setMatrixAt(2,h.matrix),h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),h.updateMatrix(),l.setMatrixAt(3,h.matrix),h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),h.updateMatrix(),l.setMatrixAt(4,h.matrix),h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),h.updateMatrix(),l.setMatrixAt(5,h.matrix),this.add(l);let d=new gt(e,bs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let f=new gt(e,bs(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);let m=new gt(e,bs(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let x=new gt(e,bs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new gt(e,bs(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let y=new gt(e,bs(100));y.position.set(0,20,0),y.scale.set(1,.1,1),this.add(y)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function bs(i){return new ua({color:0,emissive:16777215,emissiveIntensity:i})}var Zf=Math.PI/180,Yf=35,ic=50*Zf,Ku=.3;function sc(i,e,{repeat:t=!1}={}){let n=document.createElement("canvas");n.width=i,n.height=i;let s=n.getContext("2d");e(s,i);let o=new ra(n);return o.colorSpace=Sn,t&&(o.wrapS=wr,o.wrapT=wr),o}function cb(i){let e=i.halfSize+.08;return sc(1024,(t,n)=>{let s=y=>(y+e)/(2*e)*n,o=y=>(1-(y+e)/(2*e))*n,l=t.createLinearGradient(0,0,n,n);l.addColorStop(0,"#0a1727"),l.addColorStop(.48,"#081321"),l.addColorStop(1,"#050c17"),t.fillStyle=l,t.fillRect(0,0,n,n);let h=t.createRadialGradient(n*.55,n*.42,0,n*.55,n*.42,n*.58);h.addColorStop(0,"rgba(47, 154, 204, 0.16)"),h.addColorStop(.45,"rgba(26, 93, 145, 0.07)"),h.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=h,t.fillRect(0,0,n,n),t.lineWidth=1;for(let y=-i.halfSize;y<=i.halfSize+.001;y+=.25){let w=Math.abs(y-Math.round(y))<.001;t.strokeStyle=w?"rgba(128, 189, 225, 0.15)":"rgba(105, 169, 211, 0.065)",t.beginPath(),t.moveTo(s(y),o(-i.halfSize)),t.lineTo(s(y),o(i.halfSize)),t.stroke(),t.beginPath(),t.moveTo(s(-i.halfSize),o(y)),t.lineTo(s(i.halfSize),o(y)),t.stroke()}t.save(),t.globalAlpha=.055,t.strokeStyle="#b4e5ff",t.lineWidth=1.2;for(let y=-1;y<8;y+=1)t.beginPath(),t.moveTo(s(-i.halfSize)+y*170,o(-i.halfSize)),t.lineTo(s(-i.halfSize)+y*170+380,o(i.halfSize)),t.stroke();t.restore(),t.strokeStyle="rgba(98, 191, 236, 0.3)",t.lineWidth=2,t.strokeRect(s(-i.halfSize),o(i.halfSize),s(i.halfSize)-s(-i.halfSize),o(-i.halfSize)-o(i.halfSize)),t.strokeStyle="rgba(164, 226, 255, 0.35)",t.lineWidth=2;let d=26,f=s(-i.halfSize),m=o(i.halfSize),x=s(i.halfSize),g=o(-i.halfSize);for(let[y,w,P,S]of[[f,m,1,1],[x,m,-1,1],[f,g,1,-1],[x,g,-1,-1]])t.beginPath(),t.moveTo(y+P*d,w),t.lineTo(y,w),t.lineTo(y,w+S*d),t.stroke()})}function ub(){return sc(512,(i,e)=>{let t=i.createLinearGradient(0,0,0,e);t.addColorStop(0,"#f7fbff"),t.addColorStop(.5,"#e8eef7"),t.addColorStop(1,"#c6d2e2"),i.fillStyle=t,i.fillRect(0,0,e,e),i.fillStyle="#ffad3d",i.fillRect(0,e*.43,e,e*.075),i.fillStyle="#ffd68a",i.fillRect(0,e*.43,e,e*.012),i.fillStyle="#e58a1f",i.fillRect(0,e*.492,e,e*.008),i.fillStyle="rgba(63, 200, 255, 0.85)",i.fillRect(e*.22,0,e*.022,e),i.fillRect(e*.72,0,e*.022,e),i.fillStyle="rgba(5, 18, 33, 0.72)";for(let[n,s,o]of[[.1,.24,12],[.36,.3,8],[.61,.7,11],[.86,.62,7]])i.beginPath(),i.arc(e*n,e*s,o,0,Math.PI*2),i.fill();i.fillStyle="#0d263a",i.fillRect(0,0,e,e*.035),i.fillRect(0,e*.965,e,e*.035)})}function hb(){return sc(256,(i,e)=>{i.fillStyle="#ee9c2e",i.fillRect(0,0,e,e),i.save(),i.translate(e/2,e/2),i.rotate(-Math.PI/4),i.translate(-e,-e);for(let n=-e;n<e*3;n+=42)i.fillStyle="rgba(93, 40, 4, 0.46)",i.fillRect(n,0,17,e*2),i.fillStyle="rgba(255, 222, 137, 0.3)",i.fillRect(n+17,0,3,e*2);i.restore();let t=i.createLinearGradient(0,0,e,e);t.addColorStop(0,"rgba(255, 255, 255, 0.35)"),t.addColorStop(.5,"rgba(255, 255, 255, 0)"),t.addColorStop(1,"rgba(255, 255, 255, 0.08)"),i.fillStyle=t,i.fillRect(0,0,e,e)},{repeat:!0})}function db(){return sc(512,(i,e)=>{let t=i.createRadialGradient(e/2,e/2,0,e/2,e/2,e/2);t.addColorStop(0,"rgba(78, 164, 255, 0.36)"),t.addColorStop(.28,"rgba(53, 128, 235, 0.17)"),t.addColorStop(.62,"rgba(25, 77, 168, 0.06)"),t.addColorStop(1,"rgba(0, 0, 0, 0)"),i.fillStyle=t,i.fillRect(0,0,e,e)})}var rc=class{constructor(e,t){this.canvas=e,this.level=t,this.renderer=new Ql({canvas:e,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setClearColor(0,0),this.renderer.outputColorSpace=Sn,this.renderer.toneMapping=ga,this.renderer.toneMappingExposure=1.04,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Tr,this.scene=new Er,this.camera=new Mn(Yf,1,.1,120),this.camera.up.set(0,0,1),this.cameraTarget=new j(0,0,.08),this.board=new Jn,this.scene.add(this.board),this.tiltX=0,this.tiltY=0,this._qx=new kn,this._qy=new kn,this._axisX=new j(1,0,0),this._axisY=new j(0,1,0),this._tempObject=new on,this.pulseItems=[],this.goalOrbit=null,this.dust=null,this.elapsed=0,this._setupEnvironment(),this._setupLights(),this._buildStage(),this._buildBoard(),this._buildWalls(),this._buildGoal(),this._buildStart(),this._buildDust(),this._buildBall(),this.resize()}_setupEnvironment(){let e=new xs(this.renderer),t=new nc;this.scene.environment=e.fromScene(t,.04).texture,this.scene.environmentIntensity=.58,t.dispose?.(),e.dispose()}_setupLights(){let e=new da(10471167,330002,1.15);this.scene.add(e);let t=new ps(15923199,2.55);t.position.set(-3.8,-5.4,10),t.target.position.set(0,0,0),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),t.shadow.camera.left=-5.6,t.shadow.camera.right=5.6,t.shadow.camera.top=5.6,t.shadow.camera.bottom=-5.6,t.shadow.camera.near=.5,t.shadow.camera.far=26,t.shadow.bias=-25e-5,t.shadow.normalBias=.025,this.scene.add(t,t.target),this.keyLight=t;let n=new ps(7523839,.62);n.position.set(6,4.5,6),n.target.position.set(0,0,0),this.scene.add(n,n.target);let s=new ar(16754237,8,5.5,2);s.position.set(.5,-1.7,1.55),this.scene.add(s);let o=new ar(3784181,7,5.5,2);o.position.set(-2.5,1.8,1.4),this.scene.add(o)}_buildStage(){let e=db(),t=new gt(new Xi(18,18),new wn({map:e,transparent:!0,depthWrite:!1,blending:Ei,opacity:.8}));t.position.set(0,0,-.68),t.renderOrder=-3,this.scene.add(t),this.stageGlow=t;let n=new gt(new Xi(36,36),new ca({color:1034,opacity:.54,depthWrite:!1}));n.position.set(0,0,-.64),n.receiveShadow=!0,n.renderOrder=-2,this.scene.add(n)}_buildBoard(){let{level:e}=this,t=e.halfSize+.08,n=2*(t+.02),s=new Lr(6.68,6.68,.3,6,.17),o=new Kn({color:660772,roughness:.34,metalness:.76,envMapIntensity:.9}),l=new gt(s,o);l.position.z=-.17,l.castShadow=!0,l.receiveShadow=!0,this.board.add(l);let h=new gt(new Lr(6.92,6.92,.07,4,.06),new Kn({color:264466,roughness:.3,metalness:.82,envMapIntensity:.6}));h.position.z=-.33,h.castShadow=!0,h.receiveShadow=!0,this.board.add(h);let d=cb(e);d.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let f=new gt(new Xi(n,n),new Kn({map:d,roughness:.5,metalness:.34,envMapIntensity:.62}));f.position.z=.002,f.receiveShadow=!0,this.board.add(f),this.surface=f;let m=new nr({color:860210,roughness:.27,metalness:.56,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:.9}),x=new wn({color:5819639,transparent:!0,opacity:.82,toneMapped:!1}),g=.08,y=2*t,w=[[y,2*g,0,t],[y,2*g,0,-t],[2*g,y,t,0],[2*g,y,-t,0]];for(let[v,I,z,D]of w){let O=new gt(new Lr(v,I,.34,3,.03),m);O.position.set(z,D,.34/2),O.castShadow=!0,O.receiveShadow=!0,this.board.add(O);let L=new gt(new Pn(v*.995,I*.62,.012),x);L.position.set(z,D,.34+.007),this.board.add(L)}let P=new wn({color:2989008,transparent:!0,opacity:.24,toneMapped:!1}),S=.012;for(let[v,I,z,D]of[[e.halfSize*2-.06,S,0,e.halfSize-.045],[e.halfSize*2-.06,S,0,-e.halfSize+.045],[S,e.halfSize*2-.06,e.halfSize-.045,0],[S,e.halfSize*2-.06,-e.halfSize+.045,0]]){let O=new gt(new Pn(v,I,.004),P);O.position.set(z,D,.008),this.board.add(O)}}_buildWalls(){let e=hb();this.wallMaterials=[];for(let t of this.level.walls){let n=Hr[t.type]??Hr.solid,s=t.hx*2,o=t.hy*2,l=t.type==="bouncy",h=l?new nr({map:e,color:16777215,roughness:.28,metalness:.18,clearcoat:.65,clearcoatRoughness:.25,emissive:new ot(8008704),emissiveIntensity:.28,envMapIntensity:.75}):new nr({color:1190462,roughness:.32,metalness:.62,clearcoat:.55,clearcoatRoughness:.22,envMapIntensity:1}),d=new gt(new Lr(s,o,Ku,3,.035),h);d.position.set(t.x,t.y,Ku/2),d.castShadow=!0,d.receiveShadow=!0,this.board.add(d);let f=new wn({color:l?16766842:6806015,transparent:!0,opacity:l?.94:.75,toneMapped:!1}),m=new gt(new Pn(Math.max(.02,s*.86),Math.max(.02,o*.86),.012),f);if(m.position.set(t.x,t.y,Ku+.007),this.board.add(m),l){this.wallMaterials.push({material:h,capMat:f,phase:t.x*1.7+t.y*2.1});let x=new gt(new Pn(s*1.004,o*1.004,.022),new wn({color:16755506,transparent:!0,opacity:.36,blending:Ei,depthWrite:!1,toneMapped:!1}));x.position.set(t.x,t.y,.045),this.board.add(x)}}}_buildGoal(){let{level:e}=this,t=new Jn;t.position.set(e.goal.x,e.goal.y,0),this.board.add(t);let n=new gt(new us(e.goal.radius*.82,64),new wn({color:3600821,transparent:!0,opacity:.14,depthWrite:!1,blending:Ei,toneMapped:!1}));n.position.z=.006,t.add(n);let s=new gt(new ds(e.goal.radius,.022,16,96),new Kn({color:880725,emissive:1765550,emissiveIntensity:1.65,roughness:.26,metalness:.3}));s.position.z=.035,t.add(s);let o=new gt(new ds(e.goal.radius*.74,.007,12,96),new wn({color:10158047,transparent:!0,opacity:.74,toneMapped:!1}));o.position.z=.04,t.add(o);let l=new gt(new oa(e.goal.radius*.78,e.goal.radius*.98,.58,48,1,!0),new wn({color:3138734,transparent:!0,opacity:.055,depthWrite:!1,side:Ln,blending:Ei,toneMapped:!1}));l.rotation.x=Math.PI/2,l.position.z=.3,t.add(l);let h=new Jn,d=new wn({color:11141094,toneMapped:!1});for(let f=0;f<3;f+=1){let m=new gt(new hs(.018,12,12),d),x=f/3*Math.PI*2;m.position.set(Math.cos(x)*e.goal.radius,Math.sin(x)*e.goal.radius,.14),h.add(m)}t.add(h),this.goal={group:t,ring:s,innerRing:o,beam:l,orbit:h,disc:n}}_buildStart(){let{level:e}=this,t=new Jn;t.position.set(e.start.x,e.start.y,0),this.board.add(t);let n=new gt(new la(e.ballRadius*1.7,e.ballRadius*1.86,48),new wn({color:6473716,transparent:!0,opacity:.38,side:Ln,depthWrite:!1,toneMapped:!1}));n.position.z=.006,t.add(n);let s=new gt(new us(e.ballRadius*1.2,40),new wn({color:4041178,transparent:!0,opacity:.08,depthWrite:!1,side:Ln,blending:Ei,toneMapped:!1}));s.position.z=.007,t.add(s),this.startPad=t}_buildDust(){let t=new Float32Array(420),n=1234567,s=()=>(n=n*1664525+1013904223>>>0,n/4294967296);for(let h=0;h<140;h+=1)t[h*3]=(s()-.5)*16,t[h*3+1]=(s()-.5)*14,t[h*3+2]=.3+s()*5;let o=new bn;o.setAttribute("position",new Bn(t,3));let l=new na(o,new cs({color:9422591,size:.025,transparent:!0,opacity:.42,depthWrite:!1,sizeAttenuation:!0,blending:Ei,toneMapped:!1}));l.position.z=.1,this.scene.add(l),this.dust=l}_buildBall(){let{level:e}=this,t=ub();t.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let n=new nr({map:t,color:16777215,roughness:.19,metalness:.24,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.25}),s=new gt(new hs(e.ballRadius,64,48),n);s.castShadow=!0,s.receiveShadow=!0,s.position.set(e.start.x,e.start.y,e.ballRadius+.02),this.board.add(s),this.ball=s}setTilt(e,t){this.tiltX=e,this.tiltY=t,this._qx.setFromAxisAngle(this._axisX,e),this._qy.setFromAxisAngle(this._axisY,t),this.board.quaternion.copy(this._qy).multiply(this._qx)}setBall(e){this.ball.position.set(e.x,e.y,e.z),this.ball.quaternion.set(e.qx,e.qy,e.qz,e.qw)}_fitCamera(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight,n=e/Math.max(1,t);this.camera.aspect=n;let s=new j(0,-Math.cos(ic),Math.sin(ic)),o=new j(1,0,0),l=new j(0,Math.sin(ic),Math.cos(ic)),h=Math.tan(Yf*Zf/2),d=n<.75?.9:.84,f=n<.75?.8:.79,m=this.level.halfSize+.08+.26,x=[];for(let w of[-m,m])for(let P of[-m,m])for(let S of[-.9,.68])x.push(new j(w,P,S));let g=0,y=new j;for(let w of x){y.copy(w).sub(this.cameraTarget);let P=y.dot(s),S=P+Math.abs(y.dot(o))/(d*h*n),v=P+Math.abs(y.dot(l))/(f*h);g=Math.max(g,S,v)}g=Math.max(g+.3,8.6),this.camera.position.copy(this.cameraTarget).addScaledVector(s,g),this.camera.lookAt(this.cameraTarget),this.camera.near=.1,this.camera.far=Math.max(80,g*4),this.camera.updateProjectionMatrix()}resize(){let e=this.canvas.clientWidth||window.innerWidth,t=this.canvas.clientHeight||window.innerHeight;this.renderer.setSize(e,t,!1),this._fitCamera()}update(e,t){this.elapsed=t;let n=.5+.5*Math.sin(t*2.6);if(this.goal){let s=1+n*.035;this.goal.ring.scale.setScalar(s),this.goal.innerRing.scale.setScalar(1.01+n*.055),this.goal.beam.material.opacity=.04+n*.035,this.goal.orbit.rotation.z=t*.7,this.goal.orbit.position.z=Math.sin(t*1.4)*.012}for(let s of this.wallMaterials)s.material.emissiveIntensity=.24+.1*Math.sin(t*3.1+s.phase),s.capMat.opacity=.82+.16*(.5+.5*Math.sin(t*3.1+s.phase));this.dust&&(this.dust.rotation.z=t*.005,this.dust.position.y=Math.sin(t*.12)*.12)}render(){this.renderer.render(this.scene,this.camera)}};var ac=Math.PI/180,un={maxPhoneTiltDeg:16,maxSin:Math.sin(16*ac),flatMaxDeg:12,stabilityMaxDeg:3.2,holdStabilityMaxDeg:4,pickupDeg:7,pickupHoldMs:260,captureMs:1400,staleMs:1e3,filterTau:.027,deadzone:.035,holdWindowMs:450},ws="landscape-left",cc={portrait:{id:"portrait",label:"\u7AD6\u5C4F\u63E1\u6301",short:"\u7AD6\u5C4F"},"landscape-left":{id:"landscape-left",label:"\u6A2A\u5C4F\u63E1\u6301\uFF08\u624B\u673A\u9876\u90E8\u671D\u5DE6\uFF09",short:"\u6A2A\u5C4F\xB7\u9876\u5DE6"},"landscape-right":{id:"landscape-right",label:"\u6A2A\u5C4F\u63E1\u6301\uFF08\u624B\u673A\u9876\u90E8\u671D\u53F3\uFF09",short:"\u6A2A\u5C4F\xB7\u9876\u53F3"}};function Qu(i){return cc[i]?i:ws}function fb(i,e,t){return t==="landscape-left"?{x:-e,y:i}:t==="landscape-right"?{x:e,y:-i}:{x:i,y:e}}function Jf(i,e,t){return t==="landscape-left"?{x:e,y:-i}:t==="landscape-right"?{x:-e,y:i}:{x:i,y:e}}var La=(i,e,t)=>Math.min(t,Math.max(e,i));function Ia(i){let e=Number(i?.[0]),t=Number(i?.[1]),n=Number(i?.[2]);if(![e,t,n].every(Number.isFinite))return null;let s=Math.hypot(e,t,n);return!Number.isFinite(s)||s<.15?null:[e/s,t/s,n/s]}function ju(i,e){if(!i||!e)return 0;let t=La(i[0]*e[0]+i[1]*e[1]+i[2]*e[2],-1,1);return Math.acos(t)/ac}var oc=class{constructor(){this.resetAll()}resetAll(){this.raw=null,this.filtered=null,this.source="gravity",this.lastRawAt=-1/0,this.lastTimestamp=0,this.frameCount=0,this.baseline=null,this.capture=null,this.liftStart=null,this.window=[],this.invertX=!1,this.invertY=!1,this.grip=ws,this.holdReference=null,this.holdCenter=null}resetCalibration(){this.baseline=null,this.filtered=null,this.capture=null,this.liftStart=null,this.holdReference=null,this.holdCenter=null}resetWindow(){this.window=[],this.lastRawAt=-1/0,this.raw=null,this.filtered=null}get calibrated(){return this.baseline!==null}isFresh(e=performance.now()){return e-this.lastRawAt<=un.staleMs}ingest(e,t=performance.now()){let n=null,s="gravity";if(Array.isArray(e.gravity)&&(n=Ia(e.gravity)),!n&&Array.isArray(e.accel)&&(n=Ia(e.accel),s="accel"),!n)return!1;let o=La((t-this.lastRawAt)/1e3,1/200,.1);if(this.raw=n,this.source=s,this.lastRawAt=t,this.lastTimestamp=Number(e.ts)||0,this.frameCount+=1,this.calibrated)if(!this.filtered)this.filtered=n.slice();else{let h=1-Math.exp(-o/un.filterTau);for(let d=0;d<3;d+=1)this.filtered[d]+=(n[d]-this.filtered[d])*h}this.window.push({t,g:n});let l=t-1100;for(;this.window.length&&this.window[0].t<l;)this.window.shift();return this.capture&&this.capture.samples.push({t,g:n}),!0}flatAngleDeg(){return this.raw?Math.acos(La(Math.abs(this.raw[2]),0,1))/ac:null}stabilityAngleDeg(e=750,t=performance.now()){let n=this.window.filter(d=>t-d.t<=e);if(n.length<6||n[n.length-1].t-n[0].t<300)return null;let o=[0,0,0];for(let d of n)o[0]+=d.g[0],o[1]+=d.g[1],o[2]+=d.g[2];let l=Ia(o);if(!l)return null;let h=0;for(let d of n)h=Math.max(h,ju(d.g,l));return h}readyToCalibrate(e=performance.now()){if(!this.raw||!this.isFresh(e))return!1;let t=this.flatAngleDeg(),n=this.stabilityAngleDeg(750,e);return t!==null&&t<=un.flatMaxDeg&&n!==null&&n<=un.stabilityMaxDeg}startCapture(e=performance.now()){return this.capture={start:e,samples:[]},this.liftStart=null,!0}cancelCapture(){this.capture=null}captureProgress(e=performance.now()){return this.capture?La((e-this.capture.start)/un.captureMs,0,1):0}updateCapture(e=performance.now()){if(!this.capture||e-this.capture.start<un.captureMs)return null;let t=this.capture;this.capture=null;let n=t.samples,s=n.length?e-n[n.length-1].t:1/0;if(n.length<12||s>450)return{ok:!1,reason:"no-data"};let o=[0,0,0];for(let f of n)o[0]+=f.g[0],o[1]+=f.g[1],o[2]+=f.g[2];let l=Ia(o);if(!l)return{ok:!1,reason:"no-data"};let h=Math.acos(La(Math.abs(l[2]),0,1))/ac,d=0;for(let f of n)d=Math.max(d,ju(f.g,l));return h>un.flatMaxDeg?{ok:!1,reason:"not-flat",flatAngle:h,stability:d}:d>un.stabilityMaxDeg?{ok:!1,reason:"unstable",flatAngle:h,stability:d}:(this.baseline=l,this.filtered=l.slice(),this.liftStart=null,this.holdReference=null,this.holdCenter=null,this.window=[],{ok:!0,flatAngle:h,stability:d,sampleCount:n.length,baseline:l})}liftAngleDeg(){return!this.baseline||!this.raw?0:ju(this.raw,this.baseline)}resetPickup(){this.liftStart=null}updatePickup(e=performance.now()){return!this.baseline||!this.raw||!this.isFresh(e)?(this.liftStart=null,!1):this.liftAngleDeg()<un.pickupDeg?(this.liftStart=null,!1):this.liftStart===null?(this.liftStart=e,!1):e-this.liftStart>=un.pickupHoldMs}beginHoldCenter(e=performance.now()){this.holdReference=null,this.holdCenter={startedAt:e},this.window=[],this.liftStart=null,this.filtered=this.raw?this.raw.slice():null}updateHoldCenter(e=performance.now()){if(!this.holdCenter)return{done:!1};if(!this.raw||!this.isFresh(e))return{done:!1,reason:"no-data"};let t=this.stabilityAngleDeg(un.holdWindowMs,e);if(t===null||t>un.holdStabilityMaxDeg)return{done:!1,stability:t};let n=this.window.filter(l=>e-l.t<=600);if(n.length<10)return{done:!1,stability:t};let s=[0,0,0];for(let l of n)s[0]+=l.g[0],s[1]+=l.g[1],s[2]+=l.g[2];let o=Ia(s);return o?(this.holdReference=o,this.filtered=o.slice(),this.holdCenter=null,{done:!0,stability:t,reference:o}):{done:!1,reason:"no-data"}}axes(e=performance.now()){let t={x:0,y:0,magnitude:0,active:!1};if(!this.calibrated||!this.filtered||!this.isFresh(e))return t;let n=this.holdReference??this.baseline,s=(this.filtered[0]-n[0])/un.maxSin,o=(this.filtered[1]-n[1])/un.maxSin,{x:l,y:h}=fb(s,o,this.grip);this.invertX&&(l=-l),this.invertY&&(h=-h);let d=Math.hypot(l,h);return d<un.deadzone?{...t,active:!0}:(d>1&&(l/=d,h/=d,d=1),{x:l,y:h,magnitude:Math.min(1,d),active:!0})}},lc=class{constructor({onHello:e,onImu:t,onError:n,onClose:s,onStatus:o}={}){this.onHello=e,this.onImu=t,this.onError=n,this.onClose=s,this.onStatus=o,this.ws=null,this.state="idle",this.intentional=!1,this.ip="",this.demo=!1,this.lastImuAt=-1/0,this.lastHello=null,this._connectToken=0}connect(e){this.close(!0),this.intentional=!1,this.ip=e,this.demo=!1,this.lastHello=null,this.lastImuAt=-1/0;let t=++this._connectToken;this.state="connecting",this._status("connecting");let n;try{let o=`${window.location.protocol==="https:"?"wss:":"ws:"}//${window.location.host}/ws?ip=${encodeURIComponent(e)}&streams=imu`;n=new WebSocket(o)}catch{this.state="error",this._error("\u65E0\u6CD5\u521B\u5EFA\u6570\u636E\u8FDE\u63A5");return}this.ws=n,n.onopen=()=>{if(t!==this._connectToken){try{n.close()}catch{}return}this.state="open",this._status("open")},n.onmessage=s=>{if(t!==this._connectToken)return;let o;try{o=JSON.parse(s.data)}catch{return}o.type==="hello"?(this.lastHello=o,this.demo=!!o.demo,o.ip&&(this.ip=o.ip),this.onHello?.(o)):o.type==="imu"?(this.lastImuAt=performance.now(),this.onImu?.(o)):o.type==="error"&&this._error(o.message||"IMU \u8FDE\u63A5\u5931\u8D25")},n.onerror=()=>{t===this._connectToken&&this._error("\u65E0\u6CD5\u8FDE\u63A5\u5230\u624B\u673A\u6570\u636E\u6D41")},n.onclose=()=>{if(t!==this._connectToken)return;let s=this.intentional,o=this.state;this.state=s?"idle":"closed",this.ws=null,this._status("closed"),!s&&o!=="error"&&this._error("\u624B\u673A\u6570\u636E\u8FDE\u63A5\u5DF2\u65AD\u5F00"),this.onClose?.({intentional:s})}}send(e){if(this.ws&&this.ws.readyState===WebSocket.OPEN)try{return this.ws.send(JSON.stringify(e)),!0}catch{return!1}return!1}close(e=!0){if(this.intentional=e,this._connectToken+=1,this.state="idle",this.ws){try{this.ws.close()}catch{}this.ws=null}this._status("idle")}_status(e){this.onStatus?.(e)}_error(e){this.state="error",this.onError?.(e)}};var Dr=Jh[0],sp=Math.PI/180,pb=13*sp,mb=11*sp,gb=.055,_b=12e3,ap=`tiltmaze.best.${Dr.id}`,op="asmagic.ip",lp="tiltmaze.invert.x",cp="tiltmaze.invert.y",up="tiltmaze.grip",vb=3e3,qe=i=>document.getElementById(i),X={canvas:qe("scene"),topbar:document.querySelector(".topbar"),brandButton:qe("brandButton"),menuButton:qe("menuButton"),restartButton:qe("restartButton"),levelChip:qe("levelChip"),timerDisplay:qe("timerDisplay"),modeChipWrap:qe("modeChipWrap"),modeChip:qe("modeChip"),legendCard:qe("legendCard"),hintBar:qe("hintBar"),loadingLayer:qe("loadingLayer"),loadingText:qe("loadingText"),menuLayer:qe("menuLayer"),menuDemoFlag:qe("menuDemoFlag"),menuBest:qe("menuBest"),continueButton:qe("continueButton"),continueTime:qe("continueTime"),recalibrateButton:qe("recalibrateButton"),modeGrid:qe("modeGrid"),keyboardModeButton:qe("keyboardModeButton"),phoneModeButton:qe("phoneModeButton"),phoneDemoBadge:qe("phoneDemoBadge"),phoneSetup:qe("phoneSetup"),phoneBackButton:qe("phoneBackButton"),ipForm:qe("ipForm"),ipInput:qe("ipInput"),connectButton:qe("connectButton"),connectStatus:qe("connectStatus"),connectError:qe("connectError"),menuFoot:qe("menuFoot"),calibrationLayer:qe("calibrationLayer"),calCard:document.querySelector(".calibration-card"),stepRail:qe("stepRail"),calCancelButton:qe("calCancelButton"),calStage1:qe("calStage1"),calStage2:qe("calStage2"),calStage3:qe("calStage3"),calTitle2:qe("calTitle2"),calCopy2:qe("calCopy2"),calTitle3:qe("calTitle3"),flatAngle:qe("flatAngle"),flatStability:qe("flatStability"),flatGauge:document.querySelector(".flat-gauge"),flatGaugeFill:qe("flatGaugeFill"),calHint:qe("calHint"),calibrateButton:qe("calibrateButton"),captureBar:qe("captureBar"),captureBarFill:qe("captureBarFill"),calError:qe("calError"),liftAngle:qe("liftAngle"),pickupLabel:qe("pickupLabel"),calError2:qe("calError2"),demoLiftNote:qe("demoLiftNote"),countdownNumber:qe("countdownNumber"),invertX:qe("invertX"),invertY:qe("invertY"),gripOptions:qe("gripOptions"),gripHelp:qe("gripHelp"),calDemoLabel:qe("calDemoLabel"),winLayer:qe("winLayer"),winTime:qe("winTime"),winBest:qe("winBest"),winRecord:qe("winRecord"),winReplayButton:qe("winReplayButton"),winModeButton:qe("winModeButton"),toastRegion:qe("toastRegion")},k={ready:!1,phase:"boot",mode:null,menuOpen:!1,pausedByMenu:!1,demo:!1,serverDemo:!1,connectionLost:!1,grip:ws,winTimeMs:0,winFreezeAt:0,winCardShown:!1,newRecord:!1},Be={active:!1,stage:1,capturing:!1,autoPickupAt:0,autoPickupSent:!1,centering:!1,countdownStart:0,countdownShown:null},Vt={waiting:!1,ip:"",timeoutId:0,helloReceived:!1},Vn={accumulatedMs:0,startedAt:null,running:!1,start(i=performance.now()){this.startedAt===null&&(this.startedAt=i,this.running=!0)},pause(i=performance.now()){this.startedAt!==null&&(this.accumulatedMs+=Math.max(0,i-this.startedAt),this.startedAt=null),this.running=!1},reset(){this.accumulatedMs=0,this.startedAt=null,this.running=!1},value(i=performance.now()){return this.accumulatedMs+(this.startedAt!==null?Math.max(0,i-this.startedAt):0)}},Qn=new Set,hp=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),Pi={x:0,y:0},ur={timerText:"",hintHtml:null,chipText:null,chipClass:""},gn=null,In=null,je=null,At=null,Kf=null,Ii=0,Ts=performance.now(),jf=0,eh=!1,ei=null,Qf=null;function uc(i,e,t){return Math.min(t,Math.max(e,i))}function Da(i){let e=Math.max(0,Number.isFinite(i)?i:0),t=Math.floor(e/6e4),n=Math.floor(e%6e4/1e3),s=Math.floor(e%1e3/10);return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}.${String(s).padStart(2,"0")}`}function ih(){try{let i=localStorage.getItem(ap);if(i===null)return null;let e=Number(i);return Number.isFinite(e)&&e>=0?e:null}catch{return null}}function yb(i){try{localStorage.setItem(ap,String(i))}catch{}}function xb(i){return i?k.serverDemo||i==="usb"||i.startsWith("usb:")?!0:/^(?:(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(?:25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(i):!1}function Jt(i,e){i&&i.textContent!==e&&(i.textContent=e)}function Wn(i){i&&window.requestAnimationFrame(()=>{try{i.focus({preventScroll:!0})}catch{}})}function fc(){Wn(X.canvas)}function Fa(){Qn.clear()}function Sb(){let i=Qn.has("KeyA")||Qn.has("ArrowLeft"),e=Qn.has("KeyD")||Qn.has("ArrowRight"),t=Qn.has("KeyW")||Qn.has("ArrowUp"),n=Qn.has("KeyS")||Qn.has("ArrowDown"),s=(e?1:0)-(i?1:0),o=(t?1:0)-(n?1:0),l=Math.hypot(s,o);return l>1&&(s/=l,o/=l),{x:s,y:o,magnitude:Math.min(1,l),active:l>0}}function Mb(i){return i instanceof Element?i.isContentEditable?!0:!!i.closest("input, textarea, select"):!1}function pc(i,e="info",t=3200){if(!X.toastRegion)return;let n=document.createElement("div");n.className=`toast${e==="info"?"":` is-${e}`}`,n.textContent=i,X.toastRegion.appendChild(n),window.setTimeout(()=>{n.classList.add("is-out"),window.setTimeout(()=>n.remove(),280)},t)}function ep(i){try{return localStorage.getItem(i)==="1"}catch{return!1}}function tp(i,e){try{localStorage.setItem(i,e?"1":"0")}catch{}}function bb(){try{return Qu(localStorage.getItem(up))}catch{return ws}}function wb(i){try{localStorage.setItem(up,i)}catch{}}function hc(){return cc[k.grip]??cc[ws]}function rh(){let i=hc();X.calCard.dataset.phoneGrip=k.grip;for(let e of X.gripOptions.querySelectorAll("button[data-grip]")){let t=e.dataset.grip===k.grip;e.classList.toggle("is-active",t),e.setAttribute("aria-pressed",t?"true":"false")}Jt(X.gripHelp,`\u5F53\u524D\uFF1A${i.label}`)}function Na(i=!1){let e=hc();if(i){Jt(X.calTitle2,"\u63E1\u7A33\u624B\u673A\uFF0C\u6B63\u5728\u5BF9\u4E2D"),Jt(X.calCopy2,"\u4FDD\u6301\u73B0\u5728\u8212\u670D\u7684\u63E1\u6301\u59FF\u52BF\uFF0C\u62FF\u7A33\u4E0D\u52A8\u3002\u5BF9\u4E2D\u5B8C\u6210\u540E\u4F1A\u81EA\u52A8\u5F00\u59CB\u5012\u8BA1\u65F6\u3002"),Jt(X.pickupLabel,k.demo?"\u6F14\u793A\u6A21\u5F0F\uFF1A\u6B63\u5728\u6A21\u62DF\u63E1\u6301\u5BF9\u4E2D\u2026":"\u6B63\u5728\u786E\u8BA4\u63E1\u6301\u59FF\u52BF\uFF0C\u8BF7\u4FDD\u6301\u7A33\u5B9A\u2026");return}Jt(X.calTitle2,"\u6821\u51C6\u5B8C\u6210\uFF0C\u8BF7\u62FF\u8D77\u624B\u673A"),Jt(X.calCopy2,`\u6309\u300C${e.label}\u300D\u7684\u65B9\u5F0F\uFF0C\u50CF\u62FF\u624B\u67C4\u4E00\u6837\u63E1\u7A33\u624B\u673A\uFF08\u5C4F\u5E55\u671D\u4E0A\u6216\u7565\u671D\u5411\u81EA\u5DF1\uFF09\uFF0C\u518D\u8F7B\u8F7B\u503E\u659C\u4E00\u4E0B\u3002\u7CFB\u7EDF\u4F1A\u81EA\u52A8\u5BF9\u4E2D\u63E1\u6301\u57FA\u51C6\u5E76\u5F00\u59CB\u5012\u8BA1\u65F6\u3002`),Jt(X.pickupLabel,k.demo?"\u6F14\u793A\u6A21\u5F0F\uFF1A\u7B49\u5F85\u62FF\u8D77\u2026":"\u6B63\u5728\u7B49\u5F85\u62FF\u8D77\u2026")}function Eb(i,{persist:e=!0}={}){let t=Qu(i);k.grip=t,je&&(je.grip=t),e&&wb(t),rh(),Be.active&&Be.stage===2&&Na(Be.centering),k.ready&&Wt()}function dp(i=performance.now()){let e=Da(Vn.value(i));e!==ur.timerText&&(ur.timerText=e,Jt(X.timerDisplay,e))}function fp(){let i=ih();Jt(X.menuBest,i===null?"\u6700\u4F73\u7EAA\u5F55 \xB7 \u5C1A\u672A\u901A\u5173":`\u6700\u4F73\u7EAA\u5F55 \xB7 ${Da(i)}`)}function Tb(i,e=[]){let t=e.join(" ");if(!(ur.chipText===i&&ur.chipClass===t)){ur.chipText=i,ur.chipClass=t,X.modeChip.textContent=i,X.modeChipWrap.classList.remove("is-keyboard","is-phone","is-demo","is-warning");for(let n of e)X.modeChipWrap.classList.add(n)}}function Ab(){return k.ready?k.phase==="boot"?{text:"\u521D\u59CB\u5316\u4E2D",classes:[]}:k.mode==="keyboard"?{text:"\u952E\u76D8\u63A7\u5236",classes:["is-keyboard"]}:k.mode==="phone"?k.connectionLost?{text:"\u4F53\u611F\u8FDE\u63A5\u4E2D\u65AD",classes:["is-warning"]}:Be.active?Be.stage===1?{text:"asMagic \xB7 \u5E73\u653E\u6821\u51C6",classes:[k.demo?"is-demo":"is-phone"]}:Be.stage===2?{text:"asMagic \xB7 \u62FF\u8D77\u624B\u673A",classes:[k.demo?"is-demo":"is-phone"]}:{text:"asMagic \xB7 \u51C6\u5907\u5F00\u59CB",classes:[k.demo?"is-demo":"is-phone"]}:Vt.waiting?{text:"\u624B\u673A\u8FDE\u63A5\u4E2D",classes:["is-warning"]}:{text:k.demo?"DEMO \xB7 \u4F53\u611F\u6A21\u62DF":"asMagic \u4F53\u611F",classes:[k.demo?"is-demo":"is-phone"]}:k.phase==="menu"?{text:k.serverDemo?"\u6F14\u793A\u6A21\u5F0F\u53EF\u7528":"\u9009\u62E9\u63A7\u5236",classes:[]}:{text:"\u5F85\u5F00\u59CB",classes:[]}:{text:"\u521D\u59CB\u5316\u4E2D",classes:[]}}function Rb(){if(!k.ready||Be.active||!X.calibrationLayer.hidden)return"";if(k.mode==="keyboard"){if(k.phase==="ready")return'<strong>\u952E\u76D8\u5DF2\u5C31\u7EEA</strong><span class="hint-dot"></span>\u6309 <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> \u6216\u65B9\u5411\u952E\u5F00\u59CB\u8BA1\u65F6';if(k.phase==="playing")return'<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / \u65B9\u5411\u952E\u503E\u659C\u5E73\u53F0<span class="hint-dot"></span><kbd>R</kbd> \u91CD\u65B0\u5F00\u59CB'}return k.mode==="phone"&&k.phase==="ready"?k.demo?'<strong>\u6F14\u793A\u6A21\u5F0F</strong><span class="hint-dot"></span>\u6309\u65B9\u5411\u952E\u5F00\u59CB\uFF08\u6A21\u62DF\u503E\u659C\u624B\u673A\uFF09':`<strong>\u4F53\u611F\u5DF2\u6821\u51C6</strong><span class="hint-dot"></span>${hc().short} \xB7 \u8F7B\u8F7B\u503E\u659C\u624B\u673A\u5F00\u59CB\u8BA1\u65F6`:k.mode==="phone"&&k.phase==="playing"?k.demo?'<strong>\u6F14\u793A\u6A21\u5F0F</strong><span class="hint-dot"></span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> / \u65B9\u5411\u952E\u6A21\u62DF\u624B\u673A\u503E\u659C<span class="hint-dot"></span><kbd>R</kbd> \u91CD\u65B0\u5F00\u59CB':`\u65CB\u8F6C\u624B\u673A\u63A7\u5236\u5E73\u53F0<span class="hint-dot"></span>${hc().short} \xB7 \u50CF\u62FF\u624B\u67C4\u4E00\u6837\u63E1\u6301<span class="hint-dot"></span><kbd>R</kbd> \u91CD\u65B0\u5F00\u59CB`:""}function Wt(i=performance.now()){let e=Ab();Tb(e.text,e.classes);let t=(k.phase==="ready"||k.phase==="playing")&&!!k.mode,n=k.menuOpen||Be.active||!X.winLayer.hidden,s=t&&!n;if(X.legendCard.hidden=!s,X.hintBar.hidden=!s,s){let l=Rb();ur.hintHtml!==l&&(ur.hintHtml=l,X.hintBar.innerHTML=l)}X.restartButton.disabled=!(k.phase==="ready"||k.phase==="playing"||k.phase==="won")||k.menuOpen||Be.active||!k.ready;let o=n||!X.loadingLayer.hidden;X.topbar&&(X.topbar.inert=o),document.body.classList.toggle("is-menu-open",k.menuOpen),document.body.dataset.phase=k.phase,document.body.dataset.mode=k.mode||"none",X.menuDemoFlag.hidden=!k.serverDemo,X.phoneDemoBadge.hidden=!k.serverDemo,X.calDemoLabel.hidden=!k.demo,X.demoLiftNote.hidden=!k.demo,dp(i)}function Li(i,e,t=!1){if(!At||!At.demo)return;let n=uc(Number(i)||0,-1,1),s=uc(Number(e)||0,-1,1);!t&&ei&&Math.abs(n-ei.x)<.004&&Math.abs(s-ei.y)<.004||(ei={x:n,y:s},At.send({type:"demo_input",x:n,y:s}))}function Cb(i,e){if(!At||!At.demo||k.mode!=="phone"||Be.active)return;if(!e&&(k.phase==="ready"||k.phase==="playing")&&X.winLayer.hidden){let n=Jf(i.x,i.y,k.grip);Li(n.x,n.y)}else ei&&(ei.x!==0||ei.y!==0)&&Li(0,0,!0)}function Nr(i){X.connectButton.disabled=i,X.connectButton.textContent=i?"\u8FDE\u63A5\u4E2D\u2026":"\u8FDE\u63A5",X.ipInput.disabled=i}function Fr(i,e=!1){X.connectStatus.textContent=i||"",X.connectStatus.classList.toggle("is-demo",!!e)}function As(){Vt.timeoutId&&(window.clearTimeout(Vt.timeoutId),Vt.timeoutId=0)}function Es(i){X.connectError.textContent=i||""}function Ur(i){X.phoneSetup.hidden=!0,X.modeGrid.hidden=!1,X.menuBest.hidden=!1,X.menuFoot.hidden=!1,X.continueButton.hidden=!i;let e=!!i&&k.mode==="phone"&&At?.state==="open"&&je?.calibrated&&je.isFresh()&&!k.connectionLost;X.recalibrateButton.hidden=!e,i&&(X.continueTime.textContent=Da(Vn.value())),Nr(!1),Fr(""),Es(""),fp(),X.menuLayer.hidden=!1}function pp({error:i=""}={}){X.modeGrid.hidden=!0,X.continueButton.hidden=!0,X.recalibrateButton.hidden=!0,X.menuBest.hidden=!0,X.menuFoot.hidden=!0,X.phoneSetup.hidden=!1,X.menuLayer.hidden=!1,Nr(!1),Es(i),k.serverDemo?Fr("\u5F53\u524D\u670D\u52A1\u8FD0\u884C\u5728\u6F14\u793A\u6A21\u5F0F\uFF0C\u4EFB\u610F\u5730\u5740\u90FD\u53EF\u4EE5\u8FDE\u63A5\u4F53\u9A8C\u3002",!0):Fr(""),X.ipInput.value||(X.ipInput.value=k.serverDemo?"demo":""),Wn(X.ipInput)}function th(){!k.ready||k.menuOpen||!k.mode||!(k.phase==="ready"||k.phase==="playing")||(k.pausedByMenu||(k.pausedByMenu=!0,Vn.pause()),k.menuOpen=!0,Fa(),At&&At.demo&&Li(0,0,!0),Ur(!0),Wt(),Wn(X.continueButton.hidden?X.keyboardModeButton:X.continueButton))}function Pb(){X.menuLayer.hidden=!0,k.menuOpen=!1}function mp(i=performance.now()){!k.menuOpen||!k.pausedByMenu||(X.menuLayer.hidden=!0,k.menuOpen=!1,k.pausedByMenu=!1,k.phase==="playing"&&Vn.start(i),Ii=0,Ts=i,ei=null,Wt(i),fc())}function Ib(){if(Vt.waiting){gc("\u5DF2\u53D6\u6D88\u8FDE\u63A5\u3002",{silent:!0});return}let i=k.mode&&!k.pausedByMenu?!0:k.pausedByMenu&&!!k.mode;Ur(i),Wt(),Wn(i?X.continueButton:X.keyboardModeButton)}function gp(){if(X.winLayer)for(let i of X.winLayer.querySelectorAll(".confetti-piece"))i.remove()}function sh(){X.winLayer.hidden||(X.winLayer.hidden=!0,gp(),k.winCardShown=!1)}function Di(){Vn.reset(),In&&In.reset(),gn&&(Pi.x=0,Pi.y=0,gn.setTilt(0,0),gn.setBall(In.getBallState())),Ii=0,ei=null,Fa(),k.winTimeMs=0,k.winFreezeAt=0,k.winCardShown=!1,k.newRecord=!1,sh()}function Lb(){X.calibrationLayer.hidden=!1,X.winLayer.hidden=!0}function mc(){X.calibrationLayer.hidden=!0}function ah(i){Be.stage=i,X.calStage1.hidden=i!==1,X.calStage2.hidden=i!==2,X.calStage3.hidden=i!==3;for(let e of X.stepRail.querySelectorAll(".step")){let t=Number(e.dataset.step);e.classList.toggle("is-active",t===i),e.classList.toggle("is-done",t<i)}X.calCard.setAttribute("aria-labelledby",i===1?"calTitle":i===2?"calTitle2":"calTitle3"),i===3&&(Be.countdownShown=null,X.countdownNumber.textContent="3"),i===2&&(X.calError2.textContent="",X.liftAngle.textContent="0.0\xB0")}function _p(i=""){Be.stage===1?X.calError.textContent=i:Be.stage===2&&(X.calError2.textContent=i)}function vp(i){je.resetCalibration(),je.invertX=X.invertX.checked,je.invertY=X.invertY.checked,Be.active=!0,Be.capturing=!1,Be.autoPickupAt=0,Be.autoPickupSent=!1,Be.centering=!1,Be.countdownStart=0,Be.countdownShown=null,rh(),Na(!1),X.calError.textContent="",X.calError2.textContent="",X.captureBar.hidden=!0,X.captureBarFill.style.width="0%",X.calibrateButton.textContent="\u5F00\u59CB\u6821\u51C6",ah(1),Lb(),X.liftAngle.textContent="0.0\xB0",X.pickupLabel.textContent="\u6B63\u5728\u7B49\u5F85\u62FF\u8D77\u2026",Wt(i),Jt(X.pickupLabel,k.demo?"\u6F14\u793A\u6A21\u5F0F\uFF1A\u7B49\u5F85\u62FF\u8D77\u2026":"\u6B63\u5728\u7B49\u5F85\u62FF\u8D77\u2026"),Wn(X.calCard)}function Db(i){Be.active||Vt.waiting&&(As(),Vt.waiting=!1,Nr(!1),k.demo=!!(At&&At.demo),k.phase="ready",k.mode="phone",k.connectionLost=!1,k.pausedByMenu=!1,Pb(),Di(),vp(i))}function Fb(i,e){return Be.capturing=!1,X.captureBar.hidden=!0,X.calibrateButton.disabled=!1,X.calibrateButton.textContent="\u5F00\u59CB\u6821\u51C6",X.calError.textContent="",Nb(e),i}function Nb(i){je.resetPickup(),Be.centering=!1,Na(!1),ah(2),Be.autoPickupSent=!1,Be.autoPickupAt=k.demo?i+550:0,X.pickupLabel.textContent=k.demo?"\u6F14\u793A\u6A21\u5F0F\uFF1A\u7B49\u5F85\u62FF\u8D77\u2026":"\u6B63\u5728\u7B49\u5F85\u62FF\u8D77\u2026",X.demoLiftNote.hidden=!k.demo,_p(""),Wt(i),Wn(X.calCard)}function Ub(i=performance.now()){!Be.active||Be.stage!==1||Be.capturing||je.readyToCalibrate(i)&&(X.calError.textContent="",Be.capturing=!0,je.startCapture(i),X.calibrateButton.disabled=!0,X.calibrateButton.textContent="\u6821\u51C6\u4E2D\u2026",X.captureBar.hidden=!1,X.captureBarFill.style.width="0%",X.calHint.textContent="\u4FDD\u6301\u5E73\u653E\u3001\u4E0D\u8981\u79FB\u52A8\uFF0C\u6B63\u5728\u91C7\u96C6\u6C34\u5E73\u57FA\u51C6\u2026",X.calHint.className="cal-hint is-warn")}function Ob(i){!Be.active||Be.stage===3||(je.resetPickup(),Be.centering=!1,Jt(X.calTitle3,"\u63E1\u6301\u5DF2\u5BF9\u4E2D \xB7 \u5373\u5C06\u5F00\u59CB"),ah(3),Be.countdownStart=i,Be.countdownShown=null,k.demo&&Li(0,0,!0),Wt(i))}function Bb(i){Be.active&&(Be.active=!1,Be.capturing=!1,Be.centering=!1,Be.stage=0,je.cancelCapture(),mc(),X.winLayer.hidden||sh(),k.phase="playing",k.menuOpen=!1,k.pausedByMenu=!1,Vn.start(i),Wt(i),fc(),pc("\u4F53\u611F\u63A7\u5236\u5DF2\u5C31\u7EEA\uFF0C\u5F00\u59CB\uFF01"))}function yp(){Be.active&&(Be.active=!1,Be.capturing=!1,Be.centering=!1,je.cancelCapture(),mc(),As(),Vt.waiting=!1,At&&At.close(!0),Di(),k.phase="menu",k.mode=null,k.menuOpen=!0,k.pausedByMenu=!1,k.connectionLost=!1,k.demo=!1,Ur(!1),Wt(),Wn(X.keyboardModeButton))}function kb(i=performance.now()){if(!(!je||!At||k.mode!=="phone"||Be.active)){if(At.state!=="open"||!je.isFresh(i)||k.connectionLost){pc("\u624B\u673A\u8FDE\u63A5\u4E0D\u53EF\u7528\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u540E\u518D\u6821\u51C6\u3002","warn");return}X.menuLayer.hidden=!0,k.menuOpen=!1,k.pausedByMenu=!1,k.phase="ready",Di(),vp(i)}}function zb(i){if(!je||!je.raw||!je.isFresh(i)){Jt(X.flatAngle,"\u2014"),Jt(X.flatStability,"\u2014"),X.flatGaugeFill.style.width="0%",X.flatGauge.classList.add("is-warn"),Jt(X.calHint,"\u7B49\u5F85\u624B\u673A IMU \u6570\u636E\u2026"),X.calHint.className="cal-hint",X.calibrateButton.disabled=!0;return}let e=je.flatAngleDeg(),t=je.stabilityAngleDeg(750,i);Jt(X.flatAngle,`${e.toFixed(1)}\xB0`),Jt(X.flatStability,t===null?"\u91C7\u6837\u4E2D\u2026":`\xB1${t.toFixed(1)}\xB0`);let n=uc(1-(e??0)/(un.flatMaxDeg*2),0,1);X.flatGaugeFill.style.width=`${(n*100).toFixed(1)}%`;let s=je.readyToCalibrate(i),o="\u5DF2\u653E\u5E73\u4E14\u7A33\u5B9A\uFF0C\u53EF\u4EE5\u5F00\u59CB\u6821\u51C6",l="cal-hint is-good";e>un.flatMaxDeg?(o="\u8BF7\u5C06\u624B\u673A\u653E\u5E73\uFF08\u5C4F\u5E55\u671D\u4E0A\uFF09",l="cal-hint is-warn"):t===null?(o="\u4FDD\u6301\u9759\u6B62\uFF0C\u6B63\u5728\u8BFB\u53D6\u7A33\u5B9A\u5EA6\u2026",l="cal-hint"):t>un.stabilityMaxDeg&&(o="\u68C0\u6D4B\u5230\u6643\u52A8\uFF0C\u8BF7\u4FDD\u6301\u9759\u6B62",l="cal-hint is-warn"),X.calHint.textContent=o,X.calHint.className=l,X.flatGauge.classList.toggle("is-warn",!s),X.calibrateButton.disabled=!s}function Hb(i,e){if(Be.active){if(Be.stage===1){if(Be.capturing){let t=je.captureProgress(i);X.captureBarFill.style.width=`${(t*100).toFixed(1)}%`,Jt(X.flatAngle,je.flatAngleDeg()===null?"\u2014":`${je.flatAngleDeg().toFixed(1)}\xB0`);let n=je.updateCapture(i);if(!n)return;if(Be.capturing=!1,n.ok){Fb(n,i);return}X.calibrateButton.textContent="\u5F00\u59CB\u6821\u51C6",X.calibrateButton.disabled=!1,X.captureBar.hidden=!0,X.captureBarFill.style.width="0%";let s="\u6821\u51C6\u6CA1\u6709\u5B8C\u6210\uFF0C\u8BF7\u518D\u8BD5\u4E00\u6B21\u3002";n.reason==="not-flat"?s="\u6821\u51C6\u5931\u8D25\uFF1A\u624B\u673A\u6CA1\u6709\u5E73\u653E\uFF0C\u8BF7\u91CD\u65B0\u653E\u5E73\u540E\u518D\u6821\u51C6\u3002":n.reason==="unstable"?s="\u6821\u51C6\u5931\u8D25\uFF1A\u91C7\u96C6\u671F\u95F4\u68C0\u6D4B\u5230\u6643\u52A8\uFF0C\u8BF7\u4FDD\u6301\u9759\u6B62\u540E\u91CD\u8BD5\u3002":n.reason==="no-data"&&(s="\u6821\u51C6\u5931\u8D25\uFF1A\u6CA1\u6709\u6536\u5230\u8DB3\u591F\u7684 IMU \u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u624B\u673A\u63A8\u6D41\u3002"),X.calError.textContent=s,Wt(i);return}zb(i);return}if(Be.stage===2){if(Jt(X.liftAngle,`${je.liftAngleDeg().toFixed(1)}\xB0`),Be.centering){if(!je.isFresh(i)){Jt(X.pickupLabel,"\u7B49\u5F85 IMU \u6570\u636E\u2026");return}if(je.updateHoldCenter(i).done){Ob(i);return}Jt(X.pickupLabel,k.demo?"\u6F14\u793A\u6A21\u5F0F\uFF1A\u6B63\u5728\u6A21\u62DF\u63E1\u6301\u5BF9\u4E2D\u2026":"\u6B63\u5728\u786E\u8BA4\u63E1\u6301\u59FF\u52BF\uFF0C\u8BF7\u4FDD\u6301\u7A33\u5B9A\u2026");return}if(k.demo&&!Be.autoPickupSent&&i>=Be.autoPickupAt&&(Be.autoPickupSent=!0,X.demoLiftNote.hidden=!1,X.pickupLabel.textContent="\u6F14\u793A\u6A21\u5F0F\uFF1A\u6B63\u5728\u6A21\u62DF\u62FF\u8D77\u624B\u673A\u2026",Li(.55,.32,!0),Wt(i)),je.updatePickup(i)){Be.centering=!0,je.beginHoldCenter(i),k.demo&&Li(0,0,!0),Na(!0),_p(""),Wt(i);return}je.isFresh(i)?!k.demo&&je.liftAngleDeg()<2?Jt(X.pickupLabel,"\u6B63\u5728\u7B49\u5F85\u62FF\u8D77\u2026"):k.demo||Jt(X.pickupLabel,"\u68C0\u6D4B\u5230\u79FB\u52A8\uFF0C\u4FDD\u6301\u4E00\u4E0B\u2026"):Jt(X.pickupLabel,"\u7B49\u5F85 IMU \u6570\u636E\u2026");return}if(Be.stage===3){let t=Be.countdownStart+vb-i;if(t<=0){Bb(i);return}let n=Math.min(3,Math.max(1,Math.ceil(t/1e3)));Be.countdownShown!==n&&(Be.countdownShown=n,X.countdownNumber.textContent=String(n),X.countdownNumber.style.animation="none",X.countdownNumber.offsetWidth,X.countdownNumber.style.animation="")}}}function np(i){k.phase!=="ready"||!k.mode||(k.phase="playing",Vn.start(i),Wt(i))}function Gb(i){if(k.phase!=="playing")return;Vn.pause(i),k.winTimeMs=Vn.value(i);let e=ih(),t=e===null||k.winTimeMs<e;k.newRecord=t,t&&yb(k.winTimeMs),k.phase="won",k.winFreezeAt=i+650,k.winCardShown=!1,Fa(),At&&At.demo&&Li(0,0,!0),Wt(i)}function Vb(){if(window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;let i=["#65d9ff","#ffb347","#45e6b1","#ffffff","#ff7b9c","#81e9ff","#ffd77a"];for(let e=0;e<64;e+=1){let t=document.createElement("span");t.className="confetti-piece",t.style.left=`${Math.random()*100}%`,t.style.background=i[e%i.length],t.style.width=`${4+Math.random()*6}px`,t.style.height=`${7+Math.random()*10}px`,t.style.opacity=String(.55+Math.random()*.45),t.style.animationDuration=`${2.1+Math.random()*2.1}s`,t.style.animationDelay=`${Math.random()*.55}s`,t.style.setProperty("--drift",`${(Math.random()-.5)*220}px`),t.style.setProperty("--spin",`${360+Math.random()*900}deg`),Math.random()>.55&&(t.style.borderRadius="999px"),X.winLayer.appendChild(t)}}function Wb(){if(k.phase!=="won"||k.winCardShown)return;k.winCardShown=!0,gp();let i=ih();X.winTime.textContent=Da(k.winTimeMs),X.winBest.textContent=Da(i??k.winTimeMs),X.winRecord.hidden=!k.newRecord,X.winLayer.hidden=!1,Vb(),Wt(),Wn(X.winReplayButton)}function oh(){As(),Vt.waiting=!1,Vt.helloReceived=!1,Vt.ip="",ei=null,At&&At.close(!0),Be.active=!1,Be.capturing=!1,je&&je.cancelCapture(),mc(),Nr(!1),k.demo=!1,k.connectionLost=!1}function Xb(i=performance.now()){oh(),Di(),k.mode="keyboard",k.phase="ready",k.menuOpen=!1,k.pausedByMenu=!1,k.connectionLost=!1,X.menuLayer.hidden=!0,Ii=0,Ts=i,Wt(i),fc()}function nh(i=performance.now()){if(k.ready&&!(k.menuOpen||Be.active)){if(k.mode==="phone"&&k.connectionLost){dc("\u624B\u673A\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u540E\u518D\u5F00\u59CB\u3002");return}(k.phase==="ready"||k.phase==="playing"||k.phase==="won")&&(Di(),k.phase="ready",k.pausedByMenu=!1,k.connectionLost=!1,At&&At.demo&&Li(0,0,!0),Wt(i),fc())}}function $b(i){if(Vt.waiting)return;let e=String(i||"").trim();if(!e){Es("\u8BF7\u8F93\u5165 iPhone \u5730\u5740"),Wn(X.ipInput);return}if(!xb(e)){Es("\u5730\u5740\u683C\u5F0F\u4E0D\u6B63\u786E\uFF0C\u4F8B\u5982 192.168.1.100 \u6216 usb"),Wn(X.ipInput);return}Es("");try{localStorage.setItem(op,e)}catch{}oh(),Di(),k.mode="phone",k.phase="menu",k.menuOpen=!0,k.pausedByMenu=!1,k.connectionLost=!1,k.menuOpen=!0,Nr(!0),Fr("\u6B63\u5728\u8FDE\u63A5\u624B\u673A\u2026"),Vt.waiting=!0,Vt.helloReceived=!1,Vt.ip=e,As(),Vt.timeoutId=window.setTimeout(()=>{Vt.waiting&&gc("\u7B49\u5F85 IMU \u6570\u636E\u8D85\u65F6\uFF0C\u8BF7\u786E\u8BA4 asMagic \u5DF2\u5F00\u542F IMU Sensors \u63A8\u6D41\u3002")},_b),At.connect(e),Wt()}function gc(i,{silent:e=!1}={}){Vt.waiting&&(As(),Vt.waiting=!1,Vt.ip="",At&&At.close(!0),Nr(!1),Fr(""),e||Es(i),Be.active||(k.mode=null,k.phase="menu",k.demo=!1),Di(),Wt(),e||Wn(X.ipInput))}function qb(i){Vt.helloReceived=!0,i.demo&&(k.serverDemo=!0,k.demo=!0),X.menuDemoFlag.hidden=!k.serverDemo,X.phoneDemoBadge.hidden=!k.serverDemo,Vt.waiting&&Fr(k.demo?"\u6F14\u793A\u6A21\u5F0F\uFF1A\u5DF2\u8FDE\u63A5\uFF0C\u7B49\u5F85\u6A21\u62DF IMU \u6570\u636E\u2026":"\u5DF2\u8FDE\u63A5\uFF0C\u6B63\u5728\u7B49\u5F85 IMU \u6570\u636E\u2026",k.demo)}function Yb(i){if(!je)return;let e=performance.now();je.ingest(i,e),Vt.waiting&&Db(e)}function dc(i){As(),Vt.waiting=!1,Vt.ip="",At&&At.close(!0),Be.active=!1,Be.capturing=!1,Be.centering=!1,je.cancelCapture(),mc(),Di(),k.mode=null,k.phase="menu",k.menuOpen=!0,k.pausedByMenu=!1,k.connectionLost=!1,k.demo=!1,Nr(!1),Fr(""),Wt(),X.menuLayer.hidden=!1,Ur(!1),pp({error:i}),Wt(),i&&pc(i,"error",4200)}function ip(i){if(At){if(Vt.waiting){gc(i);return}if(Be.active){dc(i);return}if(k.mode==="phone"&&(k.phase==="ready"||k.phase==="playing")){k.connectionLost=!0,dc(i);return}k.mode==="phone"&&k.phase==="won"&&(k.connectionLost=!0,Wt(),pc("\u624B\u673A\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF1B\u518D\u6765\u4E00\u5C40\u524D\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002","warn",4200))}}function Zb(){At=new lc({onHello:qb,onImu:Yb,onError:i=>ip(i),onClose:({intentional:i})=>{i||ip("\u624B\u673A\u6570\u636E\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u3002")}})}function Jb(i){i.preventDefault(),$b(X.ipInput.value)}function xp(){if(Vt.waiting){gc("",{silent:!0}),Ur(!1),Wt();return}Ib()}function Kb(i){if(k.ready){if(i.code==="Escape"){if(Be.active){i.preventDefault(),yp();return}if(k.menuOpen){if(!X.phoneSetup.hidden){i.preventDefault(),xp();return}X.continueButton.hidden||(i.preventDefault(),mp());return}if(!X.winLayer.hidden)return;(k.phase==="ready"||k.phase==="playing")&&(i.preventDefault(),th());return}if(!(i.ctrlKey||i.metaKey||i.altKey)&&!Mb(i.target)){if(i.code==="KeyR"){if(i.repeat||k.menuOpen||Be.active)return;(k.phase==="ready"||k.phase==="playing"||k.phase==="won")&&(i.preventDefault(),nh());return}hp.has(i.code)&&(k.menuOpen||Be.active||k.phase!=="ready"&&k.phase!=="playing"||(Qn.add(i.code),i.preventDefault()))}}}function jb(i){Qn.has(i.code)&&(Qn.delete(i.code),hp.has(i.code)&&i.preventDefault())}function Qb(){Fa(),At&&At.demo&&Li(0,0,!0)}function ew(){document.hidden?(Fa(),At&&At.demo&&Li(0,0,!0),k.phase==="playing"&&Vn.running&&(Vn.pause(),eh=!0)):(Ts=performance.now(),Ii=0,eh&&(k.phase==="playing"&&!k.menuOpen&&!k.pausedByMenu&&Vn.start(),eh=!1))}function rp(){je&&(je.invertX=X.invertX.checked,je.invertY=X.invertY.checked,tp(lp,je.invertX),tp(cp,je.invertY))}function tw(){oh(),sh(),Di(),k.phase="menu",k.mode=null,k.menuOpen=!0,k.pausedByMenu=!1,k.connectionLost=!1,k.demo=!1,Ur(!1),Wt(),Wn(X.keyboardModeButton)}function nw(){X.keyboardModeButton.addEventListener("click",()=>Xb()),X.phoneModeButton.addEventListener("click",()=>pp()),X.phoneBackButton.addEventListener("click",xp),X.ipForm.addEventListener("submit",Jb),X.brandButton.addEventListener("click",()=>th()),X.menuButton.addEventListener("click",()=>th()),X.restartButton.addEventListener("click",()=>nh()),X.continueButton.addEventListener("click",()=>mp()),X.recalibrateButton.addEventListener("click",()=>kb()),X.gripOptions.addEventListener("click",i=>{let e=i.target instanceof Element?i.target.closest("button[data-grip]"):null;!e||!X.gripOptions.contains(e)||Eb(e.dataset.grip)}),X.calibrateButton.addEventListener("click",()=>Ub()),X.calCancelButton.addEventListener("click",()=>yp()),X.invertX.addEventListener("change",rp),X.invertY.addEventListener("change",rp),X.winReplayButton.addEventListener("click",()=>{k.mode==="phone"&&k.connectionLost?dc("\u624B\u673A\u8FDE\u63A5\u5DF2\u65AD\u5F00\uFF0C\u8BF7\u91CD\u65B0\u8FDE\u63A5\u540E\u518D\u5F00\u59CB\u3002"):nh()}),X.winModeButton.addEventListener("click",tw),window.addEventListener("keydown",Kb),window.addEventListener("keyup",jb),window.addEventListener("blur",Qb),window.addEventListener("pagehide",()=>{At&&At.close(!0)}),document.addEventListener("visibilitychange",ew),window.addEventListener("resize",()=>{gn&&gn.resize()})}function Sp(i){if(window.requestAnimationFrame(Sp),!In||!gn||!je)return;let e=(i-Ts)/1e3;Ts=i;let t=uc(e,0,.12);Be.active&&Hb(i,t);let n=k.menuOpen||k.pausedByMenu||Be.active||!X.winLayer.hidden,s=Sb(),o={x:0,y:0,magnitude:0,active:!1};n||(k.mode==="keyboard"?o=s:k.mode==="phone"&&(o=je.axes(i))),Cb(s,n),!n&&k.phase==="ready"&&(k.mode==="keyboard"&&s.magnitude>.05||k.mode==="phone"&&je.calibrated&&(k.demo?s.magnitude>.05:o.magnitude>.2))&&np(i);let l=0,h=0;if(k.phase==="playing"&&!n){let m=k.mode==="phone"?pb:mb;l=-o.y*m,h=o.x*m}let d=k.phase==="won"&&i>=k.winFreezeAt;if(!k.pausedByMenu&&!d){let m=1-Math.exp(-t/gb);Pi.x+=(l-Pi.x)*m,Pi.y+=(h-Pi.y)*m,gn.setTilt(Pi.x,Pi.y),In.setTilt(Pi.x,Pi.y)}if(!n&&!d&&(k.phase==="ready"||k.phase==="playing"||k.phase==="won")){Ii=Math.min(Ii+t,.18);let m=0;for(;Ii>=io&&m<16;)In.tick(),Ii-=io,m+=1;m===16&&(Ii=0),k.phase==="playing"&&In.isAtGoal()&&Gb(i)}else Ii=0;k.phase,k.phase==="won"&&i>=k.winFreezeAt&&!k.winCardShown&&Wb(),gn.setBall(In.getBallState()),gn.update(t,i/1e3),gn.render(),dp(i),i-jf>=70&&(jf=i,Wt(i))}async function iw(){try{let i=await fetch("/api/health",{cache:"no-store"});return i.ok?{demo:!!(await i.json()).demo}:{demo:!1}}catch{return{demo:!1}}}function rw(){new URLSearchParams(window.location.search).has("debug")&&(Qf={getState(){return{ready:k.ready,phase:k.phase,mode:k.mode,menuOpen:k.menuOpen,pausedByMenu:k.pausedByMenu,connectionLost:k.connectionLost,timerMs:Vn.value(),ball:In?In.getBallState():null,goal:{...Dr.goal},demo:k.demo,serverDemo:k.serverDemo,calibrated:je?je.calibrated:!1,calibrationActive:Be.active,calibrationStage:Be.stage,winCardVisible:!X.winLayer.hidden,demoLastSent:ei?{...ei}:null,grip:k.grip,centering:Be.centering,holdReference:je?.holdReference?[...je.holdReference]:null}},placeBall(e,t){return!In||k.phase!=="playing"?!1:(In.teleportBall(Number(e),Number(t)),gn&&gn.setBall(In.getBallState()),!0)},placeBallAtGoal(){return this.placeBall(Dr.goal.x,Dr.goal.y)}},window.__tiltMazeDebug=Qf)}async function sw(){try{document.body.classList.remove("is-ready");let i=iw();X.loadingText.textContent="\u52A0\u8F7D MuJoCo WASM \u7269\u7406\u5F15\u64CE\u2026",Kf=await Zh({locateFile:t=>new URL(`./${t}`,import.meta.url).href}),X.loadingText.textContent="\u7F16\u8BD1\u8FF7\u5BAB\u573A\u666F\u4E0E\u5899\u4F53\u63A5\u89E6\u53C2\u6570\u2026",In=new no(Kf,Dr),X.loadingText.textContent="\u642D\u5EFA Three.js \u573A\u666F\u2026",gn=new rc(X.canvas,Dr);let e=await i;k.serverDemo=e.demo,k.demo=e.demo,je=new oc,je.invertX=ep(lp),je.invertY=ep(cp),X.invertX.checked=je.invertX,X.invertY.checked=je.invertY,k.grip=bb(),je.grip=k.grip,rh(),Na(!1),Zb(),nw(),fp(),X.levelChip.textContent=String(Dr.index).padStart(2,"0");try{let t=localStorage.getItem(op);t?X.ipInput.value=t:k.serverDemo&&(X.ipInput.value="demo")}catch{k.serverDemo&&(X.ipInput.value="demo")}Di(),gn.setBall(In.getBallState()),gn.setTilt(0,0),gn.resize(),gn.update(0,0),gn.render(),rw(),k.ready=!0,k.phase="menu",k.mode=null,k.menuOpen=!0,k.pausedByMenu=!1,Ur(!1),Wt(),Wn(X.keyboardModeButton),X.loadingLayer.classList.add("is-hidden"),document.body.classList.add("is-ready"),window.setTimeout(()=>{X.loadingLayer.hidden=!0,Wt()},480),Ts=performance.now(),window.requestAnimationFrame(Sp)}catch(i){console.error(i),X.loadingText.textContent=`\u521D\u59CB\u5316\u5931\u8D25\uFF1A${i instanceof Error?i.message:String(i)}`,X.loadingText.classList.add("is-error"),X.loadingLayer.classList.add("is-error");let e=X.loadingLayer.querySelector(".loading-bar");e&&(e.hidden=!0)}}sw();
//# sourceMappingURL=game.js.map
