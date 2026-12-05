/* Fictional, rolling 60-day dataset. No network or personal information. */
function createDarahimDemo(anchor=new Date()){
 const end=new Date(anchor.getFullYear(),anchor.getMonth(),anchor.getDate(),12), key=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`, offset=n=>new Date(end.getFullYear(),end.getMonth(),end.getDate()+n,12), day=n=>key(offset(n)), money=n=>Math.round(n*100)/100;
 const bank='demo-bank',cash='demo-cash',saving='demo-saving';const tx=[];let seq=0;
 const add=(date,type,amount,category='',note='',wallet=bank,extra={})=>tx.push({id:'demo-t-'+(++seq),type,amount:money(amount),category,note,wallet,to:'',goal:'',bill:'',source:'',occurrence:'',date,created:new Date(date+'T12:00:00').getTime()+seq,...extra});
 const bills=[{id:'demo-electric',name:'فاتورة الكهرباء',amount:285,day:8,provider:'electricity',endMonth:''},{id:'demo-water',name:'فاتورة الماء',amount:75,day:12,provider:'water',endMonth:''},{id:'demo-internet',name:'إنترنت المنزل',amount:230,day:15,provider:'internet',endMonth:''},{id:'demo-car',name:'قسط السيارة',amount:620,day:23,provider:'installment',endMonth:key(new Date(end.getFullYear(),end.getMonth()+5,1,12)).slice(0,7)},{id:'demo-club',name:'اشتراك النادي',amount:99,day:3,provider:'other',endMonth:''}];
 const sources=[{id:'demo-salary',name:'راتب',amount:6800,day:27,wallet:bank,skipped:[]},{id:'demo-support',name:'حساب المواطن',amount:1050,day:10,wallet:bank,skipped:[]}];
 const from=day(-59),to=day(0),first=offset(-59);
 function monthly(n){const out=[];for(let i=0;i<4;i++){const y=first.getFullYear(),m=first.getMonth()+i,d=key(new Date(y,m,Math.min(n,new Date(y,m+1,0).getDate()),12));if(d>=from&&d<=to)out.push(d)}return out}
 for(const src of sources){const dates=monthly(src.day);src.start=dates[0]||to;for(const d of dates)add(d,'income',src.amount,src.name,src.name,bank,{source:src.id,occurrence:d})}
 for(const bill of bills)for(const d of monthly(bill.day)){if(d<day(-2))add(d,'expense',bill.amount,'فواتير',bill.name,bank,{bill:bill.id})}
 // A varied previous period and a more recent period with higher dining spend.
 for(let i=-59;i<=0;i++){
  const n=i+59,d=day(i),recent=i>=-29;
  if(n%2===0)add(d,'expense',recent?24+(n%7)*6:17+(n%5)*4,'مطاعم ومقاهي',n%6===0?'قهوة الصباح':'مطعم',bank);
  if(n%5===0)add(d,'expense',135+(n%9)*9,'مقاضي','مقاضي المنزل',bank);
  if(n%6===1)add(d,'expense',85+(n%4)*12,'مواصلات','بنزين',bank);
  if(n%13===3)add(d,'expense',recent?310:180,'تسوق','مشتريات شخصية',bank);
  if(n%11===4)add(d,'expense',45+(n%3)*15,'ترفيه','طلعة مع الأصدقاء',cash);
  if(n%17===2)add(d,'expense',70,'صحة','صيدلية',bank);
 }
 add(day(-43),'income',500,'دخل إضافي','عمل حر');add(day(-17),'income',750,'دخل إضافي','مشروع تصميم');
 add(day(-38),'transfer',450,'','تغذية المحفظة اليومية',bank,{to:cash});add(day(-20),'transfer',500,'','ادخار',bank,{to:saving});
 add(day(-36),'saving',250,'','ادخار للسفر',bank,{goal:'demo-travel'});add(day(-9),'saving',350,'','ادخار للطوارئ',bank,{goal:'demo-emergency'});
 add(day(-6),'withdraw',100,'','سحب من ادخار السفر',bank,{goal:'demo-travel'});
 tx.sort((a,b)=>a.date.localeCompare(b.date)||a.created-b.created);
 return {version:1,profile:{name:'مستخدم تجريبي',income:0,day:27,opening:4200},tx,wallets:[{id:bank,name:'الحساب البنكي',initial:3500,kind:'spending'},{id:cash,name:'المحفظة اليومية',initial:700,kind:'spending'},{id:saving,name:'المحفظة الادخارية',initial:2100,kind:'savings'}],goals:[{id:'demo-travel',name:'السفر',target:6000,initial:600},{id:'demo-emergency',name:'الطوارئ',target:10000,initial:850}],bills,budgets:[{id:'demo-budget-food',category:'مطاعم ومقاهي',amount:450},{id:'demo-budget-shop',category:'تسوق',amount:600},{id:'demo-budget-grocery',category:'مقاضي',amount:900}],sources,loans:[{id:'demo-lent',role:'lent',person:'صديق تجريبي',amount:400,date:day(-24),wallet:bank,note:'سلفة تجريبية',returns:[{id:'demo-return',amount:100,date:day(-4)}],repayments:[]},{id:'demo-borrowed',role:'borrowed',person:'قريب تجريبي',amount:350,date:day(-15),wallet:'',note:'سلفة سابقة',returns:[],repayments:[]}],adjustments:[],ledgerVersion:2,defaultWalletId:bank,goalWalletId:saving,dark:false,hide:false,lastBackup:null,preferences:{theme:'auto',quick:true,backupReminder:false},shortcuts:[{emoji:'☕',name:'قهوة'},{emoji:'🚘',name:'بنزين'},{emoji:'🛒',name:'مقاضي'}],customCats:[],demoMode:true};
}
if(typeof module!=='undefined'&&module.exports)module.exports=createDarahimDemo;
