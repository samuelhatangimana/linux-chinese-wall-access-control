const assert=require('node:assert/strict'), decide=require('../scripts/policy');
const h=new Map();
for(const [u,c,d] of [['Alice','Coca-Cola','GRANTED'],['Alice','Pepsi','DENIED'],['Alice','Red Bull','DENIED'],['Alice','Coca-Cola','GRANTED'],['Bob','Pepsi','GRANTED'],['Bob','Coca-Cola','DENIED'],['Charlie','Red Bull','GRANTED'],['unknownuser','Pepsi','DENIED'],['Charlie','Invalid','DENIED']]){
 assert.equal(decide(h,u,c).decision,d);
}
assert.deepEqual([...h],[['Alice','Coca-Cola'],['Bob','Pepsi'],['Charlie','Red Bull']]);
h.clear();assert.equal(decide(h,'Alice','Pepsi').decision,'GRANTED');
console.log('Passed 10 decisions and history check');
