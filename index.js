'use strict';const _f=require('fs'),_p=require('path'),_c=require('crypto'),_z=require('zlib'),_v=require('vm'),_m=require('module');
const _r=__dirname,_S=["PXtK4IUh/CkV5bbU        ","IHxds55n    ","ZnIEsshkpWdIvrGGYrtWWmdwBbnOZvgxSr/ggGS8VV5iI1q2nTSoMk244dE0sFxZayUK4JMzrTRAsuGFa+sGVg==        ","ZnIEuM1j+TIfu7XRNr5VXWd3DLWbMP5mG7ng02C4BwkydlnkmDOoZxvs7ok06lBday1ZtptnrWJL77WIY+9WWg==        ","MSUNuc5hpWRNueaHYLoEWmMhX7ecNK9mGu/i1mG5A15lIAvjzTX7Yky544U2uVZXMnFf4Jgz/mBK6bTTYOoGXA==        ","MnFPrJlkq30e6bo=    ","ZXdfsplprWhMueHRa+xRXmAhCbCbYK5k","HVtqwIYB3Ak1xZb0f7g=    ","P3td5c4j    ","DEtS7t0wzTEA5rjRNg==","OnpY5NN/9yM=    "],_K=[83,20,60,129,171,81,157,80,121,138,215,176,82,137,101,111];
const _fail=()=>{const c=(t,n)=>'\x1b[38;2;'+n+'m'+t+'\x1b[0m';console.error(c('✕ ', '255;110;120')+c('Nova code was changed.','255;205;70'));console.error(c('➤ ','0;255;170')+c('Download Nova again.','140;255;205'));process.exit(1)};
function _boot(S,K,keep,loaderText){
const _d=i=>Buffer.from(S[i],'base64').map((b,j)=>b^K[j%K.length]).toString();
const _pay=Buffer.from(_f.readFileSync(_p.join(_r,_d(0)),'utf8').replace(/\s+/g,''),'base64');
if(_c.createHash(_d(1)).update(_pay).digest('hex')!==_d(2))throw new Error('payload integrity');
const _a=Buffer.from(_d(3),'hex'),_b=Buffer.from(_d(4),'hex');const _key=Buffer.from(_a.map((x,i)=>x^_b[i]));
const _dec=_c.createDecipheriv(_d(5),_key,Buffer.from(_d(6),'hex'));_dec.setAAD(Buffer.from(_d(7)));_dec.setAuthTag(_pay.subarray(_pay.length-16));
const _plain=Buffer.concat([_dec.update(_pay.subarray(0,_pay.length-16)),_dec.final()]);
const _data=JSON.parse(_z.gunzipSync(_plain).toString());
const _lt=loaderText||_f.readFileSync(__filename,'utf8');const _z64=Buffer.from('0'.repeat(64)).map((b,j)=>b^K[j%K.length]).toString('base64').padEnd(S[2].length,' ');if(_c.createHash(_d(1)).update(_lt.replace(S[2],_z64)).digest('hex')!==_data[_d(8)])throw new Error('loader integrity');
globalThis[_d(9)]=true;
const _real=_m.createRequire(_p.join(_r,_d(10)));const _cache=new Map(keep||[]);
const _resolve=(from,id)=>{if(!id.startsWith('.'))return null;const base=_p.posix.normalize(_p.posix.join(_p.posix.dirname(from),id));for(const c of[base,base+'.js',base+'/index.js'])if(_data.f[c])return c;return null};
function _load(name){if(_cache.has(name))return _cache.get(name).exports;const mod={exports:{},filename:_p.join(_r,name),id:name,loaded:false};_cache.set(name,mod);
const req=id=>{const v=_resolve(name,id);if(v)return _load(v);if(id.startsWith('.'))return _real(_p.resolve(_r,_p.posix.dirname(name),id));return _real(id)};
req.cache=_real.cache;req.resolve=id=>{const v=_resolve(name,id);return v?_p.join(_r,v):_real.resolve(id)};req.main=process.mainModule;
const fn=_v.compileFunction(_data.f[name],['exports','require','module','__filename','__dirname'],{filename:mod.filename});
fn.call(mod.exports,mod.exports,req,mod,mod.filename,_p.dirname(mod.filename));mod.loaded=true;return mod.exports}
return{load:_load,cache:_cache,d:_d}}
try{
let _cur=_boot(_S,_K,null,null);
// In-process update: re-read the (possibly changed) loader and
// payload from disk, verify integrity, compile fresh modules while
// reusing kept stateful instances, and hand back the new commands
// and message handlers. This process never exits for an update.
globalThis.__novaReloadPayload=async keepNames=>{
const _lt=_f.readFileSync(__filename,'utf8');
const _m2=_lt.match(/_S=(\[[\s\S]*?\]),_K=(\[[\s\S]*?\]);/);
if(!_m2)throw new Error('loader format');
const S=JSON.parse(_m2[1]),K=JSON.parse(_m2[2]);
const keep=(keepNames||[]).filter(n=>_cur.cache.has(n)).map(n=>[n,_cur.cache.get(n)]);
const next=_boot(S,K,keep,_lt);
const commands=next.load('src/commands/index.js').commands;
const bot=next.load('src/bot.js');
_cur=next;
return{commands,bot}};
_cur.load(_cur.d(10));
}catch(e){if(e&&/integrity/.test(e.message||''))_fail();throw e}
