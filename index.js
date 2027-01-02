'use strict';const _f=require('fs'),_p=require('path'),_c=require('crypto'),_z=require('zlib'),_v=require('vm'),_m=require('module');
const _r=__dirname,_S=["om2z1lDIFIKvf/vw        ","v2qkhUuO    ","/jSkhxjaTc/7Kaihky0SYv4y8IAdjUfO8nT/8JAqEmD6MaDRSt5Az/oj+6aafEFl+zb01EraQcn2Jfv3wHwSMA==        ","/GCmgxyKTZ6lIf+jlXoWNPk2oYNNiUfKoXaq8pcpSTD+MaCOHYwWy6El+/Wbe0ZnrTv10RvbFM/2dqL1wSoTZQ==        ","qGD1j0yPQM+ic/6mly9AM/swo4EYjhSeoXKu9sArRmP6OvzUT9xBzvAjqa2XexFi9GakhhqKQsrwI62jxi5DMw==        ","rWe2mkyNQ9akc/c=    ","qjqg0R/cF8ygJayiln0VZapk99NI2hfK","gk2T9lPoNKKPX9vQjik=    ","oG2k0xvK    ","k12r2AjZJZq6fPX1xw==","pWyh0gaWH4g=    "],_K=[204,2,197,183,126,184,117,251,195,16,154,148,163,24,112,86];
const _d=i=>Buffer.from(_S[i],'base64').map((b,j)=>b^_K[j%_K.length]).toString();
const _fail=()=>{const c=(t,n)=>'\x1b[38;2;'+n+'m'+t+'\x1b[0m';console.error(c('✕ ', '255;110;120')+c('Nova code was changed.','255;205;70'));console.error(c('➤ ','0;255;170')+c('Download Nova again.','140;255;205'));process.exit(1)};
try{
const _pay=Buffer.from(_f.readFileSync(_p.join(_r,_d(0)),'utf8').replace(/\s+/g,''),'base64');
if(_c.createHash(_d(1)).update(_pay).digest('hex')!==_d(2))_fail();
const _a=Buffer.from(_d(3),'hex'),_b=Buffer.from(_d(4),'hex');const _key=Buffer.from(_a.map((x,i)=>x^_b[i]));
const _dec=_c.createDecipheriv(_d(5),_key,Buffer.from(_d(6),'hex'));_dec.setAAD(Buffer.from(_d(7)));_dec.setAuthTag(_pay.subarray(_pay.length-16));
const _plain=Buffer.concat([_dec.update(_pay.subarray(0,_pay.length-16)),_dec.final()]);
const _data=JSON.parse(_z.gunzipSync(_plain).toString());
const _lt=_f.readFileSync(__filename,'utf8');const _z64=Buffer.from('0'.repeat(64)).map((b,j)=>b^_K[j%_K.length]).toString('base64').padEnd(_S[2].length,' ');if(_c.createHash(_d(1)).update(_lt.replace(_S[2],_z64)).digest('hex')!==_data[_d(8)])_fail();
globalThis[_d(9)]=true;
const _real=_m.createRequire(_p.join(_r,_d(10)));const _cache=new Map();
const _resolve=(from,id)=>{if(!id.startsWith('.'))return null;const base=_p.posix.normalize(_p.posix.join(_p.posix.dirname(from),id));for(const c of[base,base+'.js',base+'/index.js'])if(_data.f[c])return c;return null};
function _load(name){if(_cache.has(name))return _cache.get(name).exports;const mod={exports:{},filename:_p.join(_r,name),id:name,loaded:false};_cache.set(name,mod);
const req=id=>{const v=_resolve(name,id);if(v)return _load(v);if(id.startsWith('.'))return _real(_p.resolve(_r,_p.posix.dirname(name),id));return _real(id)};
req.cache=_real.cache;req.resolve=id=>{const v=_resolve(name,id);return v?_p.join(_r,v):_real.resolve(id)};req.main=process.mainModule;
const fn=_v.compileFunction(_data.f[name],['exports','require','module','__filename','__dirname'],{filename:mod.filename});
fn.call(mod.exports,mod.exports,req,mod,mod.filename,_p.dirname(mod.filename));mod.loaded=true;return mod.exports}
_load(_d(10));
}catch(e){if(e&&e.code==='NOVA_INTEGRITY')_fail();throw e}
