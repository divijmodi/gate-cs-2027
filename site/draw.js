// Turns chapter blocks into HTML. Shared by the page and by check-chapter.js.
(root=>{
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I=s=>{const c=[];return E(s).replace(/`([^`]+)`/g,(_,x)=>'\u0001'+(c.push(x)-1)+'\u0001').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\u0001(\d+)\u0001/g,(_,n)=>'<code>'+c[n]+'</code>')};
const W=s=>[...String(s??'')].length*8.6,lines=s=>String(s??'').split('\n'),mw=s=>Math.max(0,...lines(s).map(W));
const T=(x,y,s,c='',a='middle')=>{const L=lines(s);return L.map((l,i)=>`<text x="${x}" y="${y+(i-(L.length-1)/2)*18+5}" text-anchor="${a}" class="${c}">${E(l)}</text>`).join('')};
const svg=(w,h,b,x0=0,y0=0)=>`<div class="scroll dg"><svg viewBox="${Math.floor(x0)} ${Math.floor(y0)} ${Math.ceil(w)} ${Math.ceil(h)}" width="${Math.ceil(w)}" height="${Math.ceil(h)}" role="img"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="13" markerHeight="13" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>${b}</svg></div>`;
const size=n=>{const w=mw(n.label),h=lines(n.label).length*18;return n.shape=='box'?[w/2+12,h/2+9]:(r=>[r,r])(Math.max(21,w/2+9,h/2+9))};
const D={
graph(b){const gx=b.gapX||120,gy=b.gapY||95,N={};let mx=0,my=0,o='',e='',bx=[1e9,1e9,-1e9,-1e9];const hit=(x,y,w=0,h=0)=>{bx=[Math.min(bx[0],x-w),Math.min(bx[1],y-h),Math.max(bx[2],x+w),Math.max(bx[3],y+h)]};const S=b.nodes.map(size),px=Math.max(...S.map(s=>s[0]))+46,py=Math.max(...S.map(s=>s[1]))+44;
b.nodes.forEach((n,i)=>{const x=px+n.x*gx,y=py+n.y*gy,[a,c]=S[i];N[n.id]={x,y,a,c,box:n.shape=='box'};mx=Math.max(mx,x);my=Math.max(my,y);const k=n.hl?'hl':'nd';
o+=n.shape=='box'?`<rect x="${x-a}" y="${y-c}" width="${2*a}" height="${2*c}" rx="5" class="${k}"/>`:`<circle cx="${x}" cy="${y}" r="${a}" class="${k}"/>`+(n.double?`<circle cx="${x}" cy="${y}" r="${a-5}" class="rg"/>`:'');
hit(x,y,a,c);if(n.start)hit(x-a-34,y);if(n.start)o+=`<path d="M${x-a-32} ${y}L${x-a-1} ${y}" class="ed" marker-end="url(#ar)"/>`;o+=T(x,y,n.label,n.hl?'th':'')});
const rim=(n,dx,dy)=>{const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const k=n.box?Math.min(n.a/Math.abs(dx||1e-9),n.c/Math.abs(dy||1e-9)):n.a;return[n.x+dx*(k+1),n.y+dy*(k+1)]};
for(const g of b.edges||[]){const p=N[g.from],q=N[g.to];if(!p||!q)throw Error('edge to unknown node '+g.from+'>'+g.to);const m=g.dir===false?'':' marker-end="url(#ar)"',c='ed'+(g.hl?' eh':'')+(g.dash?' da':'');let lx,ly;
if(p===q){const t=p.y-p.c;e+=`<path d="M${p.x-9} ${t+1}C${p.x-30} ${t-38} ${p.x+30} ${t-38} ${p.x+9} ${t+1}" class="${c}"${m}/>`;lx=p.x+(g.label?W(g.label)/2+22:0);ly=t-20;hit(p.x,t-20,22,16)}
else{const dx=q.x-p.x,dy=q.y-p.y,l=Math.hypot(dx,dy),k=(g.curve||0)*l*.5,cx=(p.x+q.x)/2-dy/l*k,cy=(p.y+q.y)/2+dx/l*k,[x1,y1]=rim(p,cx-p.x,cy-p.y),[x2,y2]=rim(q,cx-q.x,cy-q.y);e+=`<path d="M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}" class="${c}"${m}/>`;lx=(x1+x2)/4+cx/2;ly=(y1+y2)/4+cy/2;hit(lx,ly,4,4)}
if(g.label!=null&&g.label!==''){const w=mw(g.label)+8,h=lines(g.label).length*18+2;hit(lx,ly,w/2,h/2);e+=`<rect x="${lx-w/2}" y="${ly-h/2}" width="${w}" height="${h}" class="bk"/>`+T(lx,ly,g.label,'el')}}
return svg(bx[2]-bx[0]+12,bx[3]-bx[1]+12,e+o,bx[0]-6,bx[1]-6)},
tree(b){let ml=1,el=0;(function f(n){if(!n)return;ml=Math.max(ml,lines(n.label).length);if(n.edge!=null)el=1;(n.children||[]).forEach(f)})(b.root);const gap=b.gap||14,gy=66+(ml-1)*20+el*8;let o='',e='',my=0;const ws=n=>n===null?34:n._w=Math.max(2*size(n)[0]+gap,(n.children||[]).reduce((s,k)=>s+ws(k),0));
const go=(n,x0,d)=>{const[a,c]=size(n),y=30+d*gy,K=n.children||[],tot=K.reduce((s,k)=>s+(k===null?34:k._w),0);let x=x0+(n._w-tot)/2;const pos=K.map(k=>{const w=k===null?34:k._w,p=k===null?null:go(k,x,d+1);x+=w;return p}),R=pos.filter(Boolean);
let cx=!R.length?x0+n._w/2:K.length==2&&R.length==1?R[0].x+(K[0]===null?-34:34):(R[0].x+R.at(-1).x)/2;cx=Math.min(Math.max(cx,x0+a+gap/2),x0+n._w-a-gap/2);const k=n.hl?'hl':'nd';
pos.forEach((p,i)=>{if(!p)return;e+=`<path d="M${cx} ${y}L${p.x} ${p.y}" class="ed"/>`;const l=K[i].edge;if(l!=null){const u=(cx+p.x)/2,v=(y+p.y)/2;e+=`<rect x="${u-W(l)/2-3}" y="${v-10}" width="${W(l)+6}" height="20" class="bk"/>`+T(u,v,l,'el')}});
o+=(n.shape=='box'?`<rect x="${cx-a}" y="${y-c}" width="${2*a}" height="${2*c}" rx="4" class="${k}"/>`:`<circle cx="${cx}" cy="${y}" r="${a}" class="${k}"/>`)+T(cx,y,n.label,n.hl?'th':'');my=Math.max(my,y+c);return{x:cx,y}};ws(b.root);go(b.root,4,0);return svg(b.root._w+8,my+8,e+o)},
gantt(b){const rows=[...new Set(b.bars.map(r=>r.row||''))],lw=Math.max(0,...rows.map(W))+10,t0=Math.min(...b.bars.map(r=>r.from)),t1=Math.max(...b.bars.map(r=>r.to));let u=Math.max(b.scale||0,Math.min(80,640/(t1-t0)));for(const r of b.bars)u=Math.max(u,Math.min(90,(W(r.label)+8)/(r.to-r.from)));let o='';const X=t=>lw+8+(t-t0)*u,H=rows.length*42;
for(const r of b.bars){const y=rows.indexOf(r.row||'')*42+4;o+=`<rect x="${X(r.from)}" y="${y}" width="${(r.to-r.from)*u}" height="34" class="${r.hl?'hl':'nd'}"/>`+T((X(r.from)+X(r.to))/2,y+17,r.label,r.hl?'th':'')}
rows.forEach((r,i)=>o+=T(lw,i*42+21,r,'','end'));let last=-99;for(const t of [...new Set(b.bars.flatMap(r=>[r.from,r.to]))].sort((a,c)=>a-c)){o+=`<path d="M${X(t)} ${H}v6" class="ed"/>`;if(X(t)-last>W(t)+4){o+=T(X(t),H+16,t,'el');last=X(t)}}
return svg(X(t1)+22,H+(b.unit?48:30),o+(b.unit?T(lw+8,H+37,'Time in '+b.unit,'el','start'):''))},
cells(b){const lw=Math.max(0,...b.rows.map(r=>mw(r.label)))+(b.rows.some(r=>r.label)?12:2);let u=b.unit||0;for(const r of b.rows)for(const c of r.cells)u=Math.max(u,(mw(c.v)+16)/(c.w||1));u=Math.max(u,38/Math.max(1,Math.min(...b.rows.flatMap(r=>r.cells.map(c=>c.w||1)))));u=Math.min(u,680/Math.max(...b.rows.map(r=>r.cells.reduce((s,c)=>s+(c.w||1),0))));let y=2,o='',mx=0;
for(const r of b.rows){const t=r.cells.some(c=>c.top!=null)?20:0,h=Math.max(...r.cells.map(c=>lines(c.v).length))*18+18;let x=lw;for(const c of r.cells){const w=Math.max((c.w||1)*u,mw(c.v)+12,c.top!=null?W(c.top)+4:0);if(c.top!=null)o+=T(x+w/2,y+9,c.top,'el');o+=`<rect x="${x}" y="${y+t}" width="${w}" height="${h}" class="${c.hl?'hl':'nd'}"/>`+T(x+w/2,y+t+h/2,c.v,c.hl?'th':'');x+=w}if(r.label)o+=T(lw-8,y+t+h/2,r.label,'','end');mx=Math.max(mx,x);y+=t+h+(b.tight?0:12)}return svg(mx+3,y+3,o)},
seq(b){const g=Math.max(170,...b.msgs.map(m=>{const n=Math.abs(b.actors.indexOf(m.to)-b.actors.indexOf(m.from))||1;return(mw(m.label)+34)/n})),mg=k=>Math.max(mw(b.actors[k])/2+16,...b.msgs.filter(m=>m.from==m.to&&b.actors.indexOf(m.from)==k).map(m=>mw(m.label)/2+14)),L0=mg(0),R0=mg(b.actors.length-1),X=i=>L0+i*g,H=66+b.msgs.length*50;let o='';b.actors.forEach((a,i)=>{o+=`<path d="M${X(i)} 40V${H}" class="ed da"/><rect x="${X(i)-mw(a)/2-12}" y="6" width="${mw(a)+24}" height="34" rx="5" class="nd"/>`+T(X(i),23,a)});
b.msgs.forEach((m,i)=>{const p=b.actors.indexOf(m.from),q=b.actors.indexOf(m.to),y=72+i*50;if(p<0||q<0)throw Error('unknown actor '+m.from+'>'+m.to);if(p==q)o+=`<rect x="${X(p)-mw(m.label)/2-8}" y="${y-12}" width="${mw(m.label)+16}" height="28" class="bk"/>`+T(X(p),y,m.label,'el');else{const s=p<q?2:-2,xe=m.lost?(X(p)+X(q))/2:X(q)-s;o+=`<path d="M${X(p)+s} ${y}L${xe} ${m.lost?y+9:y+18}" class="ed${m.hl?' eh':''}" marker-end="url(#ar)"/>`+T((X(p)+X(q))/2,y-8,m.label,'el');if(m.lost)o+=T(xe+14*Math.sign(s),y+10,'✕','lo')}});return svg(X(b.actors.length-1)+R0,H+6,o)},
svg(b){return `<div class="scroll dg">${b.svg}</div>`}};
const B={
summary:b=>`<div class="box nt sm"><h2>Summary</h2><ul>${b.items.map(x=>`<li>${I(x)}</li>`).join('')}</ul></div>`,
h:b=>`<h2>${I(b.text)}</h2>`,p:b=>`<p>${I(b.text)}</p>`,note:b=>`<div class="box nt"><b>${I(b.title||'Remember')}</b><div>${I(b.text)}</div></div>`,
list:b=>`<${b.ordered?'ol':'ul'}>${b.items.map(x=>`<li>${I(x)}</li>`).join('')}</${b.ordered?'ol':'ul'}>`,
formula:b=>`<div class="box"><p class="f">${E(b.text)}</p>${b.where?`<div class="mut">${I(b.where)}</div>`:''}</div>`,
code:b=>`<pre class="box"><code>${E(b.code)}</code></pre>`,
table:b=>`<div class="scroll"><table>${b.head?`<thead><tr>${b.head.map(h=>`<th>${I(h)}</th>`).join('')}</tr></thead>`:''}<tbody>${b.rows.map(r=>`<tr>${r.map(c=>`<td>${I(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
example:b=>`<div class="box ex"><h3>Example: ${I(b.title)}</h3><p>${I(b.problem)}</p><ol>${b.steps.map(x=>`<li>${I(x)}</li>`).join('')}</ol><p><b>Answer: ${I(b.answer)}</b></p></div>`,
check:b=>`<details class="box"><summary><b>Check yourself:</b> ${I(b.q)}</summary><p style="padding-top:10px">${I(b.a)}</p></details>`};
const block=b=>D[b.t]?`<figure>${D[b.t](b)}<figcaption>${I(b.caption)}</figcaption></figure>`:B[b.t](b);
root.Draw={block,chapter:c=>c.blocks.map(block).join(''),drawn:Object.keys(D),plain:Object.keys(B)};
})(globalThis);
