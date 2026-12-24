// viewer-map.md（ビューア名と設計書フォルダーの対応表）を読み、対象ファイルを探す。
// files は {p: パス, f: File} の配列。
window.MdMap=(()=>{'use strict';
const toList=files=>files.map(f=>({f,p:(f.webkitRelativePath||f.name).replace(/\\/g,'/')}));
const shallow=(a,b)=>a.p.split('/').length-b.p.split('/').length||a.p.length-b.p.length;
const byName=(list,name)=>list.filter(x=>x.p===name||x.p.endsWith('/'+name)).sort(shallow)[0];

async function read(list){
  const hit=byName(list,'viewer-map.md'),rows={};
  if(!hit)return {path:'',base:'',rows};
  let head=true;
  for(const line of (await hit.f.text()).replace(/^\uFEFF/,'').split(/\r?\n/)){
    const t=line.trim();if(!t.startsWith('|'))continue;
    const c=t.replace(/^\||\|$/g,'').split('|').map(s=>s.trim());
    if(c.every(s=>/^:?-+:?$/.test(s)))continue;
    if(head){head=false;continue}
    const [name,folder,file,html]=c;
    if(name)rows[name]={folder:(folder||'').replace(/^\/+|\/+$/g,''),file:file||'',html:html||''};
  }
  return {path:hit.p,base:hit.p.slice(0,hit.p.length-'viewer-map.md'.length),rows};
}

// ビューア name の設計書フォルダー（末尾 / 付き）。対応表に無ければ null
const dir=(map,name)=>map.rows[name]?map.base+(map.rows[name].folder?map.rows[name].folder+'/':''):null;

// 対応表にあれば指定フォルダーだけを見る（別の場所の同名ファイルは読まない）。無ければファイル名で探す
function locate(list,map,name,file){
  const d=dir(map,name);
  return d===null?byName(list,file):list.find(x=>x.p===d+file);
}
return {toList,read,dir,locate};
})();
