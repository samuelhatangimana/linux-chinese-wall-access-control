// Exercise the inline demo using a minimal, in-memory DOM.
const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8');
const js=html.split('<script>')[1].split('</script>')[0];
assert(js.includes(fs.readFileSync(__dirname+'/../scripts/policy.js','utf8')));
const nodes={};
const element=()=>({dataset:{},rows:[],append(...items){this.items=items},replaceChildren(...items){this.rows=items},reset(){},insertRow(){
 const row={cells:[],insertCell(){this.lastElementChild=element();this.cells.push(this.lastElementChild);return this.lastElementChild}};
 this.rows.unshift(row);return row;
}});
const q=s=>nodes[s]??=element();
vm.runInNewContext(js,{document:{querySelector:q,createElement:element}});
const click=()=>q('#step').onclick();
for(const result of ['GRANTED','DENIED','DENIED','GRANTED','GRANTED','DENIED','GRANTED','DENIED']){
 click();assert.equal(q('aside').dataset.state,result);
}
assert.equal(q('tbody').rows.length,8);
assert.equal(q('tbody').rows[0].cells[1].textContent,'unknownuser');
click();assert.equal(q('tbody').rows.length,1);
q('#company').value='Pepsi';q('form').onsubmit({preventDefault(){}});
assert.equal(q('aside').dataset.state,'DENIED');
q('#reset').onclick();assert.equal(q('tbody').rows.length,0);assert(q('table').hidden);
console.log('Passed replay, audit order, restart, manual override and reset');
