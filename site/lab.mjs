import {Editor,inspect} from './model.mjs';
const $=id=>document.getElementById(id),editor=new Editor(),ns='http://www.w3.org/2000/svg';
function svg(tag,attrs){let e=document.createElementNS(ns,tag);for(let [key,v] of Object.entries(attrs))e.setAttribute(key,String(v));return e;}
function render(){let r=inspect(editor.current);$('dataset').value=r.c.dataset;$('lower').max=String(r.c.upper);$('upper').min=String(r.c.lower);$('lower').value=String(r.c.lower);$('upper').value=String(r.c.upper);
 $('lower-value').textContent=String(r.c.lower);$('upper-value').textContent=String(r.c.upper);for(let key of ['selected','total','excluded','bins'])$(key).textContent=String(r[key]);$('percent').textContent=r.percent.toFixed(1)+'%';$('interval').textContent=r.c.lower+'–'+r.c.upper;
 $('selection').setAttribute('x',String(r.x));$('selection').setAttribute('width',String(r.width));let fragment=document.createDocumentFragment(),rows=document.createDocumentFragment();
 r.counts.forEach((count,i)=>{let selected=i>=r.c.lower&&i<=r.c.upper,height=count*14;let rect=svg('rect',{x:28+30*i,y:188-height,width:22,height,'data-bin':i,'data-count':count,'data-selected':String(selected),class:selected?'bar selected':'bar'});fragment.append(rect);let t=svg('text',{x:39+30*i,y:206,'text-anchor':'middle',class:'tick'});t.textContent=String(i);fragment.append(t);let li=document.createElement('li');li.textContent='Bin '+i+': '+count+(selected?' · included':' · excluded');rows.append(li);});$('bars').replaceChildren(fragment);$('detail').replaceChildren(rows);
 let fd=new FormData($('range-form'));$('form-values').textContent='lower='+fd.get('lower')+' / upper='+fd.get('upper')+' / specimen='+fd.get('dataset');$('undo').disabled=!editor.history.length;$('history').textContent=String(editor.history.length);
}
function update(changed){render();$('status').textContent=changed?'Selection changed.':'Selection unchanged.';}
for(let id of ['lower','upper'])$(id).addEventListener('input',()=>update(editor.endpoint(id,$(id).valueAsNumber)));
$('dataset').addEventListener('change',()=>update(editor.dataset($('dataset').value)));
$('preset-load').addEventListener('click',()=>update(editor.window($('preset').value)));
$('undo').addEventListener('click',()=>{if(editor.undo()){render();$('status').textContent='Previous selection restored.'}});
$('reset').addEventListener('click',()=>{editor.reset();$('preset').value='opening';render();$('status').textContent='Opening selection restored.'});
$('range-form').addEventListener('submit',e=>e.preventDefault());render();
