// Token Ledger — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==3 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  if(!c)throw Error('Budget must be positive');
  let k=(2*a+8*b)/1e6;
  s.n=(s.n||0)+k;
  return [k,s.n,100*s.n/c]
}
if(typeof module!=='undefined')module.exports=score
