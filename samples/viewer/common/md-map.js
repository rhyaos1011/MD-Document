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
// 1件につき1フォルダーの設計書（対象ファイルが */*.md）。MDを直接入れているフォルダー名がIDで、
// 設計書フォルダーとの間のフォルダーは分類（何段でもよい）。README.md は対象外。
// 1フォルダーにMDが複数あれば、それぞれを1件にする（何も隠さないため）
function docs(list,map,name){
  const d=dir(map,name),out=[],flat=map.rows[name]?.file==='*.md'; // *.md は設計書フォルダー直下に並べる形（ファイル名がID）
  if(d===null)return out;
  for(const x of list){
    if(!x.p.startsWith(d))continue;
    const parts=x.p.slice(d.length).split('/'),n=parts.length;
    if((flat?n!==1:n<2)||!/\.md$/i.test(parts[n-1])||/^readme\.md$/i.test(parts[n-1]))continue;
    out.push({key:parts.join('/'),id:flat?parts[0].slice(0,-3):parts[n-2],file:parts[n-1].slice(0,-3),group:parts.slice(0,-2).join(' / '),p:x.p,f:x.f});
  }
  const count=new Map();
  for(const o of out){const k=o.group+'/'+o.id;count.set(k,(count.get(k)||0)+1)}
  for(const o of out)o.multi=count.get(o.group+'/'+o.id)>1;
  const cmp=(a,b)=>a.localeCompare(b,'ja',{numeric:true});
  return out.sort((a,b)=>cmp(a.group,b.group)||cmp(a.id,b.id)||cmp(a.file,b.file));
}
return {toList,read,dir,locate,docs};
})();
