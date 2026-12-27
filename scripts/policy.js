function decide(history,user,company){
 const deny=reason=>({decision:'DENIED',reason});
 if(!['Alice','Bob','Charlie'].includes(user))return deny('This user is not a registered consultant.');
 if(!['Coca-Cola','Pepsi','Red Bull'].includes(company))return deny('This company is not in the lab.');
 const previous=history.get(user);
 if(previous && previous!==company)return deny(user+' already selected '+previous+'. Both companies belong to the same group of competitors.');
 history.set(user,company);
 return {decision:'GRANTED',reason:previous?user+' is returning to the same company.':company+' is now the first choice saved for '+user+'.'};
}
if(typeof module!=='undefined')module.exports=decide;
