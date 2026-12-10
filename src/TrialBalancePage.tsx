import { useMemo, useState } from 'react';
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight, Download, Printer, Search, SlidersHorizontal, CheckCircle2, AlertCircle } from 'lucide-react';

type Row = { code:string; name:string; group:string; level:number; parent?:string; obD:number; obC:number; movD:number; movC:number };
const seed:Row[] = [
 {code:'1',name:'الأصول',group:'أصول',level:0,obD:0,obC:0,movD:0,movC:0},
 {code:'1110',name:'النقدية وما في حكمها',group:'أصول',level:1,parent:'1',obD:150000,obC:0,movD:42500,movC:18000},
 {code:'111001',name:'الخزينة الرئيسية',group:'أصول',level:2,parent:'1110',obD:55000,obC:0,movD:22500,movC:8000},
 {code:'111002',name:'البنك',group:'أصول',level:2,parent:'1110',obD:95000,obC:0,movD:20000,movC:10000},
 {code:'1120',name:'العملاء والمدينون',group:'أصول',level:1,parent:'1',obD:30000,obC:0,movD:15000,movC:5000},
 {code:'2',name:'الالتزامات',group:'التزامات',level:0,obD:0,obC:0,movD:0,movC:0},
 {code:'2110',name:'الموردون',group:'التزامات',level:1,parent:'2',obD:0,obC:76000,movD:12000,movC:28000},
 {code:'3',name:'حقوق الملكية',group:'حقوق ملكية',level:0,obD:0,obC:104000,movD:0,movC:0},
 {code:'4',name:'الإيرادات',group:'إيرادات',level:0,obD:0,obC:0,movD:0,movC:0},
 {code:'4100',name:'إيرادات المبيعات',group:'إيرادات',level:1,parent:'4',obD:0,obC:0,movD:0,movC:285000},
 {code:'5',name:'المصروفات',group:'مصروفات',level:0,obD:0,obC:0,movD:0,movC:0},
 {code:'5100',name:'تكلفة المبيعات',group:'مصروفات',level:1,parent:'5',obD:0,obC:0,movD:110000,movC:0},
 {code:'5200',name:'مصروفات التشغيل',group:'مصروفات',level:1,parent:'5',obD:0,obC:0,movD:35000,movC:0},
];
const money=(v:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(v);
const fmt=(v:number)=>v?money(v):'—';
export default function TrialBalancePage(){
 const [from,setFrom]=useState('2026-12-01'),[to,setTo]=useState('2026-12-10');
 const [restaurant,setRestaurant]=useState('كل المطاعم'),[branch,setBranch]=useState('كل الفروع');
 const [level,setLevel]=useState('كل المستويات'),[kind,setKind]=useState('كل الحسابات');
 const [query,setQuery]=useState(''),[collapsed,setCollapsed]=useState<string[]>([]);
 const rows=useMemo(()=>seed.filter(r=>(kind==='كل الحسابات'||r.group===kind)&&(level==='كل المستويات'||(level==='رئيسي'&&r.level===0)||(level==='فرعي'&&r.level>0))&&(r.name+' '+r.code).includes(query.trim())),[kind,level,query]);
 const visible=rows.filter(r=>{let p=r.parent;while(p){if(collapsed.includes(p))return false;p=seed.find(x=>x.code===p)?.parent;}return true;});
 const totals=useMemo(()=>seed.reduce((a,r)=>({obD:a.obD+r.obD,obC:a.obC+r.obC,movD:a.movD+r.movD,movC:a.movC+r.movC}),{obD:0,obC:0,movD:0,movC:0}),[]);
 const close=(d:number,c:number)=>({debit:Math.max(d-c,0),credit:Math.max(c-d,0)});
 const opening=close(totals.obD,totals.obC), movement=close(totals.movD,totals.movC);
 const closing=close(totals.obD+totals.movD,totals.obC+totals.movC);
 const balanced=closing.debit===closing.credit;
 return <div className="trial-page">
  <div className="trial-intro"><div><span className="journal-overline">الحسابات والمالية / التقارير المحاسبية</span><h2>ميزان المراجعة</h2><p>مراجعة أرصدة الحسابات وحركة الفترة والتأكد من توازن إجمالي المدين والدائن.</p></div><div className="trial-actions"><button className="btn btn-secondary" onClick={()=>window.print()}><Printer size={15}/> طباعة</button><button className="btn btn-primary" onClick={()=>{const lines=['كود الحساب,اسم الحساب,رصيد أول المدة مدين,رصيد أول المدة دائن,حركة مدين,حركة دائن,رصيد آخر المدة مدين,رصيد آخر المدة دائن',...seed.map(r=>{const c=close(r.obD+r.movD,r.obC+r.movC);return [r.code,r.name,r.obD,r.obC,r.movD,r.movC,c.debit,c.credit].join(',')})];const blob=new Blob(['\\uFEFF'+lines.join('\\n')],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ganzo-trial-balance-demo.csv';a.click();URL.revokeObjectURL(url);}}><Download size={15}/> تصدير Excel/CSV</button></div></div>
  <div className="trial-demo-note"><AlertCircle size={16}/><span><strong>بيانات تجريبية للواجهة فقط</strong> — الأرصدة لا تمثل قيودًا فعلية أو نتائج محاسبية معتمدة.</span></div>
  <section className="trial-filters panel"><div className="trial-filter-title"><div><h3>إعدادات التقرير</h3><p>حدد النطاق والفترة لعرض الميزان</p></div><SlidersHorizontal size={17}/></div><div className="trial-filter-grid">
   <label>من تاريخ<div className="trial-date"><CalendarDays size={14}/><input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></div></label>
   <label>إلى تاريخ<div className="trial-date"><CalendarDays size={14}/><input type="date" value={to} onChange={e=>setTo(e.target.value)}/></div></label>
   <label>المطعم<select value={restaurant} onChange={e=>setRestaurant(e.target.value)}><option>كل المطاعم</option><option>مطعم تجريبي 01</option><option>مطعم تجريبي 02</option></select></label>
   <label>الفرع<select value={branch} onChange={e=>setBranch(e.target.value)}><option>كل الفروع</option><option>الفرع الرئيسي</option><option>فرع المعادي</option><option>فرع التجمع</option></select></label>
   <label>مستوى الحساب<select value={level} onChange={e=>setLevel(e.target.value)}><option>كل المستويات</option><option>رئيسي</option><option>فرعي</option></select></label>
   <label>نوع الحساب<select value={kind} onChange={e=>setKind(e.target.value)}><option>كل الحسابات</option>{['أصول','التزامات','حقوق ملكية','إيرادات','مصروفات'].map(x=><option key={x}>{x}</option>)}</select></label>
  </div><div className="trial-filter-foot"><span>الفترة: {from} — {to} <i/> {restaurant} <i/> {branch}</span><button className="btn btn-light" onClick={()=>{setFrom('2026-12-01');setTo('2026-12-10');setRestaurant('كل المطاعم');setBranch('كل الفروع');setLevel('كل المستويات');setKind('كل الحسابات');setQuery('');}}>إعادة ضبط الفلاتر</button></div></section>
  <div className="trial-stats">
   <div className="trial-stat"><span>إجمالي رصيد أول المدة</span><strong>{money(opening.debit)} <small>ج.م</small></strong><small>مدين / دائن بعد المقاصة</small></div>
   <div className="trial-stat"><span>إجمالي حركة الفترة</span><strong>{money(movement.debit+movement.credit)} <small>ج.م</small></strong><small>صافي الحركة المدينة والدائنة</small></div>
   <div className="trial-stat"><span>إجمالي رصيد آخر المدة</span><strong>{money(closing.debit+closing.credit)} <small>ج.م</small></strong><small>بعد إضافة حركة الفترة</small></div>
   <div className={'trial-stat '+(balanced?'trial-stat-good':'trial-stat-warn')}><span>حالة الميزان</span><strong>{balanced?'متوازن':'غير متوازن'}</strong><small>{balanced?'إجمالي المدين يساوي الدائن':'يرجى مراجعة الفرق'}</small></div>
  </div>
  <section className="panel trial-table-panel"><div className="trial-table-head"><div><h3>تفاصيل ميزان المراجعة</h3><p>عرض أرصدة الحسابات حسب دليل الحسابات</p></div><div className="trial-table-tools"><label className="journal-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث بكود أو اسم الحساب..."/></label><button className="journal-filter-btn" onClick={()=>setCollapsed(collapsed.length?[]:seed.filter(r=>r.level===0).map(r=>r.code))}>{collapsed.length?'توسيع الكل':'طي المجموعات'}</button></div></div>
   <div className="trial-table-wrap"><table className="trial-table"><thead><tr><th rowSpan={2}>الحساب</th><th colSpan={2}>رصيد أول المدة</th><th colSpan={2}>حركة الفترة</th><th colSpan={2}>رصيد آخر المدة</th></tr><tr><th>مدين</th><th>دائن</th><th>مدين</th><th>دائن</th><th>مدين</th><th>دائن</th></tr></thead><tbody>
   {visible.map(r=>{const c=close(r.obD+r.movD,r.obC+r.movC);const has=seed.some(x=>x.parent===r.code);return <tr key={r.code}><td><div className="trial-account" style={{paddingRight:r.level*20}}>{has?<button className="tree-toggle" onClick={()=>setCollapsed(old=>old.includes(r.code)?old.filter(x=>x!==r.code):[...old,r.code])}>{collapsed.includes(r.code)?<ChevronLeft size={13}/>:<ChevronDown size={13}/>}</button>:<span className="tree-spacer"/>}<span className="trial-code">{r.code}</span><strong>{r.name}</strong></div></td><td>{fmt(r.obD)}</td><td>{fmt(r.obC)}</td><td>{fmt(r.movD)}</td><td>{fmt(r.movC)}</td><td>{fmt(c.debit)}</td><td>{fmt(c.credit)}</td></tr>})}
   </tbody><tfoot><tr><th>الإجمالي</th><th>{fmt(totals.obD)}</th><th>{fmt(totals.obC)}</th><th>{fmt(totals.movD)}</th><th>{fmt(totals.movC)}</th><th>{fmt(closing.debit)}</th><th>{fmt(closing.credit)}</th></tr></tfoot></table>{visible.length===0&&<div className="journal-empty">لا توجد حسابات مطابقة.</div>}</div>
   <div className="trial-table-footer"><span>عرض {visible.length} من {seed.length} حساب</span><span className={balanced?'trial-balanced':'trial-unbalanced'}>{balanced?<CheckCircle2 size={14}/>:<AlertCircle size={14}/>} {balanced?'الميزان متوازن':'الميزان يحتاج مراجعة'}</span></div>
  </section>
 </div>;
}
