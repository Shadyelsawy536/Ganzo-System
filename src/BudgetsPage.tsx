import { useMemo, useState } from 'react';
import { AlertTriangle, ArrowDownRight, ArrowUpLeft, CalendarDays, Check, Download, Plus, Search, Target, TrendingDown, TrendingUp, Wallet, X } from 'lucide-react';

type Budget = { id:string; name:string; category:string; branch:string; period:string; planned:number; actual:number; owner:string; note:string; status:'معتمد'|'مسودة' };
const seed:Budget[] = [
 {id:'BUD-2026-041',name:'المواد الغذائية',category:'مشتريات ومخزون',branch:'الفرع الرئيسي',period:'ديسمبر 2026',planned:85000,actual:79250,owner:'مدير التشغيل',note:'يشمل اللحوم والخضروات والمكونات الأساسية.',status:'معتمد'},
 {id:'BUD-2026-042',name:'الرواتب والأجور',category:'الموارد البشرية',branch:'كل الفروع',period:'ديسمبر 2026',planned:62000,actual:64800,owner:'الموارد البشرية',note:'الرواتب والبدلات والحوافز.',status:'معتمد'},
 {id:'BUD-2026-043',name:'الإيجارات والمرافق',category:'مصروفات تشغيلية',branch:'فرع المعادي',period:'ديسمبر 2026',planned:24000,actual:21800,owner:'الإدارة المالية',note:'الإيجار والكهرباء والمياه والغاز.',status:'معتمد'},
 {id:'BUD-2026-044',name:'التسويق والإعلانات',category:'تسويق',branch:'كل الفروع',period:'ديسمبر 2026',planned:15000,actual:9200,owner:'التسويق',note:'الحملات الرقمية والعروض.',status:'معتمد'},
 {id:'BUD-2026-045',name:'الصيانة والتشغيل',category:'مصروفات تشغيلية',branch:'فرع التجمع',period:'ديسمبر 2026',planned:9000,actual:11200,owner:'مدير الفرع',note:'الصيانة الدورية والإصلاحات.',status:'معتمد'},
 {id:'BUD-2026-046',name:'الأدوات والمستلزمات',category:'مشتريات ومخزون',branch:'فرع المعادي',period:'ديسمبر 2026',planned:7000,actual:4850,owner:'مدير الفرع',note:'مستلزمات النظافة والتعبئة.',status:'مسودة'},
 {id:'BUD-2026-047',name:'المرافق والاتصالات',category:'مصروفات تشغيلية',branch:'الفرع الرئيسي',period:'ديسمبر 2026',planned:11000,actual:10400,owner:'الإدارة المالية',note:'فواتير المرافق والاتصالات.',status:'معتمد'},
 {id:'BUD-2026-048',name:'التدريب والتطوير',category:'الموارد البشرية',branch:'فرع التجمع',period:'ديسمبر 2026',planned:5000,actual:1200,owner:'الموارد البشرية',note:'تدريب وتأهيل فريق العمل.',status:'مسودة'}
];
const money=(n:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(n)+' ج.م';
const branches=['كل الفروع','الفرع الرئيسي','فرع المعادي','فرع التجمع'];
const categories=['مشتريات ومخزون','مصروفات تشغيلية','الموارد البشرية','تسويق','إدارة عامة','صيانة'];
const pct=(actual:number,planned:number)=>planned?actual/planned*100:0;
export default function BudgetsPage(){
 const [rows,setRows]=useState(seed);
 const [query,setQuery]=useState('');
 const [branch,setBranch]=useState('كل الفروع');
 const [period,setPeriod]=useState('ديسمبر 2026');
 const [category,setCategory]=useState('كل التصنيفات');
 const [tab,setTab]=useState<'overview'|'details'>('overview');
 const [modal,setModal]=useState(false);
 const [selected,setSelected]=useState<Budget|null>(null);
 const [form,setForm]=useState({name:'',category:categories[0],branch:branches[1],period:'ديسمبر 2026',planned:'0',owner:'',note:''});
 const filtered=useMemo(()=>rows.filter(r=>(branch==='كل الفروع'||r.branch==='كل الفروع'||r.branch===branch)&&(period==='كل الفترات'||r.period===period)&&(category==='كل التصنيفات'||r.category===category)&&(r.name+' '+r.id+' '+r.owner).toLowerCase().includes(query.trim().toLowerCase())),[rows,branch,period,category,query]);
 const totals=filtered.reduce((a,r)=>({planned:a.planned+r.planned,actual:a.actual+r.actual}),{planned:0,actual:0});
 const remaining=totals.planned-totals.actual,over=filtered.filter(r=>r.actual>r.planned).length,within=filtered.filter(r=>r.actual<=r.planned).length;
 const add=()=>{if(!form.name.trim()||Number(form.planned)<=0)return;const item:Budget={...form,id:'BUD-2026-'+String(49+rows.length).padStart(3,'0'),planned:Number(form.planned),actual:0,status:'مسودة'};setRows(old=>[item,...old]);setSelected(item);setModal(false);setForm({...form,name:'',planned:'0',owner:'',note:''});};
 const approve=(id:string)=>setRows(old=>old.map(r=>r.id===id?{...r,status:'معتمد'}:r));
 const exportCsv=()=>{const data=[['الكود','البند','التصنيف','الفرع','الفترة','المخطط','الفعلي','الانحراف','نسبة الاستخدام','الحالة'],...filtered.map(r=>[r.id,r.name,r.category,r.branch,r.period,r.planned,r.actual,r.actual-r.planned,Math.round(pct(r.actual,r.planned))+'%',r.status])];const csv='\uFEFF'+data.map(row=>row.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='ganzo-budgets-demo.csv';a.click();URL.revokeObjectURL(url);};
 return <div className="bg-page">
  <div className="bg-intro"><div><span className="journal-overline">التخطيط المالي / الرقابة على الأداء</span><h2>الموازنات ومقارنة الفعلي بالمخطط</h2><p>خطط مصروفاتك وإيراداتك، وتابع الانحرافات حسب البند والمطعم والفرع.</p></div><div className="bg-actions"><button className="btn btn-secondary" onClick={exportCsv}><Download size={15}/> تصدير التقرير</button><button className="btn btn-primary" onClick={()=>setModal(true)}><Plus size={16}/> إنشاء بند موازنة</button></div></div>
  <div className="bg-demo"><AlertTriangle size={16}/><span><strong>بيانات تجريبية محلية</strong> الأرقام للمحاكاة وعرض الواجهة فقط. لا يتم إنشاء قيود أو تعديل المصروفات والمشتريات الفعلية.</span></div>
  <div className="bg-filters">
   <label>الفترة<select value={period} onChange={e=>setPeriod(e.target.value)}><option>ديسمبر 2026</option><option>نوفمبر 2026</option><option>أكتوبر 2026</option><option>كل الفترات</option></select></label>
   <label>الفرع<select value={branch} onChange={e=>setBranch(e.target.value)}>{branches.map(x=><option key={x}>{x}</option>)}</select></label>
   <label>التصنيف<select value={category} onChange={e=>setCategory(e.target.value)}><option>كل التصنيفات</option>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
   <div className="bg-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن بند أو كود الموازنة..."/></div>
  </div>
  <div className="bg-kpis">
   <div><span><Target size={15}/> إجمالي الموازنة</span><strong>{money(totals.planned)}</strong><small>القيمة المخططة للفترة المحددة</small></div>
   <div><span><Wallet size={15}/> إجمالي الفعلي</span><strong>{money(totals.actual)}</strong><small>المصروف الفعلي في النموذج</small></div>
   <div className={remaining<0?'over':''}><span>{remaining<0?<TrendingUp size={15}/>:<TrendingDown size={15}/>} {remaining<0?'تجاوز الموازنة':'المتبقي من الموازنة'}</span><strong>{money(Math.abs(remaining))}</strong><small>{remaining<0?'قيمة التجاوز عن المخطط':'المبلغ المتاح حتى الآن'}</small></div>
   <div><span><AlertTriangle size={15}/> بنود متجاوزة</span><strong>{over}</strong><small>{within} بند داخل الحدود المخططة</small></div>
  </div>
  <div className="bg-tabs"><button className={tab==='overview'?'active':''} onClick={()=>setTab('overview')}><Target size={15}/> ملخص الموازنة</button><button className={tab==='details'?'active':''} onClick={()=>setTab('details')}><CalendarDays size={15}/> تفاصيل البنود</button></div>
  {tab==='overview'?<div className="bg-overview-grid">
   <section className="panel bg-panel"><div className="bg-panel-head"><div><h3>استهلاك الموازنة</h3><p>مقارنة إجمالي الفعلي بإجمالي المخطط</p></div><strong>{Math.round(pct(totals.actual,totals.planned))}%</strong></div><div className="bg-progress"><i style={{width:`${Math.min(100,pct(totals.actual,totals.planned))}%`}}/></div><div className="bg-progress-legend"><span>الفعلي <b>{money(totals.actual)}</b></span><span>المخطط <b>{money(totals.planned)}</b></span></div><div className="bg-callout">{remaining<0?'تم تجاوز إجمالي الموازنة المحددة. راجع البنود ذات الانحراف السلبي.':'أنت داخل إجمالي الموازنة المحددة. راقب البنود التي تقترب من الحد المخطط.'}</div></section>
   <section className="panel bg-panel"><div className="bg-panel-head"><div><h3>حالة البنود</h3><p>توزيع البنود حسب الالتزام بالموازنة</p></div></div><div className="bg-status-row"><div><span className="bg-status-dot good"/> داخل المخطط<strong>{within}</strong></div><div><span className="bg-status-dot bad"/> متجاوز<strong>{over}</strong></div><div><span className="bg-status-dot draft"/> مسودة<strong>{filtered.filter(r=>r.status==='مسودة').length}</strong></div></div><div className="bg-insight"><AlertTriangle size={16}/><span>تجاوز الرواتب والصيانة للمخطط في بعض الفروع يستحق المراجعة قبل اعتماد الفترة.</span></div></section>
   <section className="panel bg-panel bg-wide"><div className="bg-panel-head"><div><h3>أعلى الانحرافات</h3><p>البنود التي تجاوزت القيمة المخططة</p></div><button className="btn btn-light" onClick={()=>setTab('details')}>عرض كل البنود</button></div><div className="bg-variance-list">{filtered.filter(r=>r.actual>r.planned).sort((a,b)=>(b.actual-b.planned)-(a.actual-a.planned)).map(r=><div key={r.id}><span><strong>{r.name}</strong><small>{r.branch} · {r.category}</small></span><b>{money(r.actual-r.planned)}</b><em>{Math.round(pct(r.actual,r.planned))}%</em></div>)}{!filtered.some(r=>r.actual>r.planned)&&<div className="bg-empty">لا توجد بنود متجاوزة ضمن الفلاتر الحالية.</div>}</div></section>
  </div>:<section className="panel bg-table-panel">
   <div className="bg-table-head"><div><h3>تفاصيل بنود الموازنة</h3><p>{filtered.length} بند ضمن نطاق العرض الحالي</p></div><span className="bg-count">{filtered.length} بند</span></div>
   <div className="bg-table-wrap"><table className="bg-table"><thead><tr><th>البند</th><th>التصنيف / الفرع</th><th>المخطط</th><th>الفعلي</th><th>الانحراف</th><th>الاستخدام</th><th>الحالة</th><th/></tr></thead><tbody>
   {filtered.map(r=>{const variance=r.actual-r.planned,ratio=pct(r.actual,r.planned);return <tr key={r.id}><td><button className="bg-name" onClick={()=>setSelected(r)}><strong>{r.name}</strong><small>{r.id} · {r.period}</small></button></td><td><strong>{r.category}</strong><small className="bg-sub">{r.branch}</small></td><td>{money(r.planned)}</td><td>{money(r.actual)}</td><td className={variance>0?'bg-negative':'bg-positive'}>{variance>0?'+':''}{money(variance)}</td><td><div className="bg-cell-progress"><i className={ratio>100?'danger':''} style={{width:`${Math.min(100,ratio)}%`}}/></div><small className="bg-sub">{Math.round(ratio)}%</small></td><td><span className={r.status==='معتمد'?'bg-approved':'bg-draft'}>{r.status}</span></td><td><button className="bg-icon-btn" onClick={()=>setSelected(r)} aria-label="التفاصيل">↗</button></td></tr>;})}
   {!filtered.length&&<tr><td colSpan={8} className="bg-empty">لا توجد بنود مطابقة للفلاتر.</td></tr>}
   </tbody></table></div>
  </section>}
  <div className="bg-footnote">ملاحظة: مقارنة الفعلي بالمخطط في هذه النسخة توضيحية، ولا يتم سحب المصروفات أو المشتريات تلقائيًا من الوحدات الأخرى.</div>
  {modal&&<div className="bg-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false);}}><div className="bg-modal"><div className="bg-modal-head"><div><span className="journal-overline">إعداد التخطيط</span><h3>إنشاء بند موازنة جديد</h3></div><button onClick={()=>setModal(false)} aria-label="إغلاق"><X size={17}/></button></div><div className="bg-form">
   <label className="wide">اسم البند<input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="مثال: مصروفات الكهرباء"/></label>
   <label>التصنيف<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
   <label>الفرع<select value={form.branch} onChange={e=>setForm({...form,branch:e.target.value})}>{branches.slice(1).map(x=><option key={x}>{x}</option>)}</select></label>
   <label>الفترة<select value={form.period} onChange={e=>setForm({...form,period:e.target.value})}><option>ديسمبر 2026</option><option>يناير 2027</option><option>فبراير 2027</option></select></label>
   <label>القيمة المخططة<input type="number" min="1" value={form.planned} onChange={e=>setForm({...form,planned:e.target.value})}/></label>
   <label>المسؤول عن البند<input value={form.owner} onChange={e=>setForm({...form,owner:e.target.value})} placeholder="اسم المسؤول أو الإدارة"/></label>
   <label className="wide">ملاحظات<textarea rows={3} value={form.note} onChange={e=>setForm({...form,note:e.target.value})} placeholder="تفاصيل أو افتراضات التخطيط..."/></label>
  </div><div className="bg-modal-actions"><button className="btn btn-secondary" onClick={()=>setModal(false)}>إلغاء</button><button className="btn btn-primary" onClick={add}><Plus size={15}/> حفظ كمسودة</button></div></div></div>}
  {selected&&<div className="bg-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null);}}><div className="bg-modal"><div className="bg-modal-head"><div><span className="journal-overline">{selected.id}</span><h3>{selected.name}</h3></div><button onClick={()=>setSelected(null)} aria-label="إغلاق"><X size={17}/></button></div><div className="bg-detail-grid"><div><small>التصنيف</small><strong>{selected.category}</strong></div><div><small>الفرع</small><strong>{selected.branch}</strong></div><div><small>الفترة</small><strong>{selected.period}</strong></div><div><small>المخطط</small><strong>{money(selected.planned)}</strong></div><div><small>الفعلي</small><strong>{money(selected.actual)}</strong></div><div><small>الانحراف</small><strong className={selected.actual>selected.planned?'bg-negative':'bg-positive'}>{money(selected.actual-selected.planned)}</strong></div></div><div className="bg-detail-note"><strong>المسؤول:</strong> {selected.owner||'غير محدد'}<p>{selected.note||'لا توجد ملاحظات.'}</p></div><div className="bg-modal-actions">{selected.status==='مسودة'&&<button className="btn btn-primary" onClick={()=>{approve(selected.id);setSelected({...selected,status:'معتمد'});}}><Check size={15}/> اعتماد البند</button>}<button className="btn btn-secondary" onClick={()=>setSelected(null)}>إغلاق</button></div></div></div>}
 </div>;
}
