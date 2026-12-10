import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BarChart3, CalendarDays, Download, Filter, Flame, Info, Package, Search, TrendingDown, TrendingUp, Utensils, Wallet } from 'lucide-react';

type CostItem = {name:string;category:string;theoretical:number;actual:number;unit:string;unitCost:number;opening:number;purchases:number;closing:number;waste:number};
type MenuItem = {name:string;category:string;sold:number;revenue:number;recipeCost:number};
const costItems:CostItem[]=[
 {name:'صدور فراخ',category:'طعام',theoretical:84,actual:96,unit:'كجم',unitCost:185,opening:42,purchases:110,closing:56,waste:4},
 {name:'لحم برجر',category:'طعام',theoretical:62,actual:66,unit:'كجم',unitCost:320,opening:28,purchases:82,closing:43,waste:2},
 {name:'مكرونة بينا',category:'طعام',theoretical:48,actual:46,unit:'كجم',unitCost:75,opening:35,purchases:65,closing:54,waste:1},
 {name:'جبنة موتزاريلا',category:'طعام',theoretical:31,actual:36,unit:'كجم',unitCost:210,opening:19,purchases:48,closing:30,waste:2},
 {name:'بن اسبريسو',category:'مشروبات',theoretical:24,actual:27,unit:'كجم',unitCost:390,opening:13,purchases:35,closing:21,waste:0.5},
 {name:'لبن',category:'مشروبات',theoretical:180,actual:194,unit:'لتر',unitCost:42,opening:65,purchases:260,closing:131,waste:8},
 {name:'شراب فانيليا',category:'مشروبات',theoretical:12,actual:11,unit:'لتر',unitCost:145,opening:7,purchases:16,closing:12,waste:0.2}
];
const menuItems:MenuItem[]=[
 {name:'برجر كلاسيك',category:'وجبات رئيسية',sold:428,revenue:62060,recipeCost:72},
 {name:'باستا ألفريدو',category:'وجبات رئيسية',sold:316,revenue:55300,recipeCost:91},
 {name:'آيس لاتيه',category:'مشروبات',sold:590,revenue:50150,recipeCost:29},
 {name:'تشيز كيك',category:'حلويات',sold:142,revenue:22720,recipeCost:78},
 {name:'بيتزا خضار',category:'وجبات رئيسية',sold:98,revenue:14210,recipeCost:96},
 {name:'موهيتو',category:'مشروبات',sold:385,revenue:32725,recipeCost:24},
 {name:'صوص رانش إضافي',category:'إضافات',sold:212,revenue:6360,recipeCost:13}
];
const wasteRows=[
 {name:'لبن',reason:'انتهاء صلاحية',qty:'8 لتر',cost:336,branch:'الفرع الرئيسي'},
 {name:'صدور فراخ',reason:'فاقد تحضير',qty:'4 كجم',cost:740,branch:'فرع المعادي'},
 {name:'موتزاريلا',reason:'مرتجع عميل',qty:'2 كجم',cost:420,branch:'الفرع الرئيسي'},
 {name:'بن اسبريسو',reason:'استهلاك موظفين',qty:'0.5 كجم',cost:195,branch:'فرع التجمع'}
];
const money=(n:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(n)+' ج.م';
const num=(n:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:1}).format(n);
const pct=(n:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:1}).format(n)+'%';

export default function CostProfitabilityPage(){
 const [period,setPeriod]=useState('هذا الشهر');
 const [category,setCategory]=useState('الكل');
 const [branch,setBranch]=useState('كل الفروع');
 const [tab,setTab]=useState<'variance'|'menu'|'waste'>('variance');
 const [query,setQuery]=useState('');
 const [showInfo,setShowInfo]=useState(false);
 const [sort,setSort]=useState('variance');
 const filteredItems=useMemo(()=>costItems.filter(x=>(category==='الكل'||x.category===category)&&x.name.includes(query)),[category,query]);
 const theoretical=filteredItems.reduce((s,x)=>s+x.theoretical*x.unitCost,0);
 const actual=filteredItems.reduce((s,x)=>s+x.actual*x.unitCost,0);
 const variance=actual-theoretical;
 const waste=filteredItems.reduce((s,x)=>s+x.waste*x.unitCost,0);
 const filteredMenu=useMemo(()=>menuItems.filter(x=>x.name.includes(query)),[query]);
 const menuSorted=[...filteredMenu].sort((a,b)=>sort==='sold'?b.sold-a.sold:sort==='margin'?((b.revenue-b.recipeCost*b.sold)-(a.revenue-a.recipeCost*a.sold)):b.revenue-a.revenue);
 const totalRevenue=menuItems.reduce((s,x)=>s+x.revenue,0);
 const totalTheoretical=costItems.reduce((s,x)=>s+x.theoretical*x.unitCost,0);
 const totalActual=costItems.reduce((s,x)=>s+x.actual*x.unitCost,0);
 const costRate=totalActual/totalRevenue*100;
 const maxTrend=100;
 const trend=[{m:'يوليو',food:32,bev:17},{m:'أغسطس',food:34,bev:18},{m:'سبتمبر',food:33,bev:16},{m:'أكتوبر',food:36,bev:19},{m:'نوفمبر',food:35,bev:18},{m:'ديسمبر',food:38,bev:20}];
 const exportCsv=()=>{
  const rows=[['الصنف','الفئة','الاستهلاك النظري','الاستهلاك الفعلي','الفرق','قيمة الفرق'],...filteredItems.map(x=>[x.name,x.category,x.theoretical,x.actual,(x.actual-x.theoretical).toFixed(2),((x.actual-x.theoretical)*x.unitCost).toFixed(2)])];
  const csv='\uFEFF'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='ganzo-cost-variance.csv';a.click();URL.revokeObjectURL(url);
 };
 return <div className="cost-page">
  <div className="cost-intro"><div><div className="eyebrow">التحليل المالي والتشغيلي</div><h2>التكلفة والربحية</h2><p>راقب تكلفة التشغيل، فروق الاستهلاك، الهالك، وربحية أصناف المنيو.</p></div><div className="cost-actions"><button className="btn btn-light" onClick={()=>setShowInfo(!showInfo)}><Info size={15}/> طريقة الحساب</button><button className="btn btn-primary" onClick={exportCsv}><Download size={15}/> تصدير الفروق</button></div></div>
  <div className="cost-demo"><AlertTriangle size={16}/><span><strong>بيانات توضيحية:</strong> الأرقام المعروضة تجريبية وغير مرتبطة بعد بفواتير المبيعات أو المشتريات أو الوصفات أو حركات المخزون الفعلية.</span></div>
  {showInfo&&<div className="cost-info"><strong>منهجية الحساب في هذه الشاشة</strong><p>الاستهلاك النظري = الكمية المباعة × مكونات الوصفة. الاستهلاك الفعلي = رصيد أول المدة + المشتريات − رصيد آخر المدة. فرق التكلفة = (الفعلي − النظري) × تكلفة الوحدة. الأرقام الحالية أمثلة توضيحية لتصميم تجربة التحليل وليست نتائج محاسبية معتمدة.</p></div>}
  <div className="cost-toolbar"><div className="cost-periods">{['اليوم','هذا الأسبوع','هذا الشهر','آخر 30 يوم'].map(p=><button key={p} className={period===p?'active':''} onClick={()=>setPeriod(p)}>{p}</button>)}</div><div className="cost-selects"><label><span>الفرع</span><select value={branch} onChange={e=>setBranch(e.target.value)}>{['كل الفروع','الفرع الرئيسي','فرع المعادي','فرع التجمع'].map(x=><option key={x}>{x}</option>)}</select></label><label><span>الفئة</span><select value={category} onChange={e=>setCategory(e.target.value)}>{['الكل','طعام','مشروبات'].map(x=><option key={x}>{x}</option>)}</select></label></div></div>
  <div className="cost-kpis">
   <div className="cost-kpi"><div className="cost-kpi-top"><span>التكلفة الفعلية</span><span className="cost-icon red"><Wallet size={17}/></span></div><strong>{money(totalActual)}</strong><small>قيمة استهلاك الخامات الفعلي</small></div>
   <div className="cost-kpi"><div className="cost-kpi-top"><span>التكلفة النظرية</span><span className="cost-icon blue"><Package size={17}/></span></div><strong>{money(totalTheoretical)}</strong><small>حسب الكميات المباعة والوصفات</small></div>
   <div className="cost-kpi"><div className="cost-kpi-top"><span>فرق التكلفة</span><span className="cost-icon amber"><Activity size={17}/></span></div><strong className="cost-negative">{money(totalActual-totalTheoretical)}</strong><small><ArrowUpRight size={12}/> استهلاك فعلي أعلى من النظري</small></div>
   <div className="cost-kpi"><div className="cost-kpi-top"><span>تكلفة الخامات / المبيعات</span><span className="cost-icon mint"><Utensils size={17}/></span></div><strong>{pct(costRate)}</strong><small>مؤشر توضيحي لتكلفة المواد</small></div>
  </div>
  <div className="cost-overview-grid">
   <section className="cost-card cost-chart-card"><div className="cost-card-head"><div><h3>اتجاه تكلفة الطعام والمشروبات</h3><p>كنسبة من صافي المبيعات · آخر 6 شهور</p></div><BarChart3 size={18}/></div><div className="cost-legend"><span><i className="food-dot"/> تكلفة الطعام</span><span><i className="bev-dot"/> تكلفة المشروبات</span></div><div className="cost-trend">{trend.map(t=><div className="cost-trend-col" key={t.m}><div className="cost-bars"><div className="cost-bar food" style={{height:(t.food/maxTrend*100)+'%'}} title={'طعام '+t.food+'%'}></div><div className="cost-bar bev" style={{height:(t.bev/maxTrend*100)+'%'}} title={'مشروبات '+t.bev+'%'}></div></div><span>{t.m}</span></div>)}</div></section>
   <section className="cost-card cost-split-card"><div className="cost-card-head"><div><h3>مكونات التكلفة</h3><p>توزيع توضيحي للتكلفة التشغيلية</p></div><Wallet size={18}/></div><div className="cost-split-row"><div><span>تكلفة الطعام</span><strong>{money(118400)}</strong></div><b>58%</b></div><div className="cost-progress"><i style={{width:'58%'}}/></div><div className="cost-split-row"><div><span>تكلفة المشروبات</span><strong>{money(42600)}</strong></div><b>21%</b></div><div className="cost-progress bev"><i style={{width:'21%'}}/></div><div className="cost-split-row"><div><span>تكلفة العمالة</span><strong>{money(31800)}</strong></div><b>16%</b></div><div className="cost-progress labor"><i style={{width:'16%'}}/></div><div className="cost-split-row"><div><span>تكلفة التغليف والهالك</span><strong>{money(10200)}</strong></div><b>5%</b></div><div className="cost-progress waste"><i style={{width:'5%'}}/></div><div className="cost-total"><span>التكلفة الأساسية (Prime Cost)</span><strong>{money(192800)}</strong></div></section>
  </div>
  <section className="cost-card cost-analysis">
   <div className="cost-tabs">{[{id:'variance',label:'الفعلي مقابل النظري',icon:Activity},{id:'menu',label:'تحليل ربحية المنيو',icon:TrendingUp},{id:'waste',label:'تحليل الهالك',icon:Flame}].map(t=>{const Icon=t.icon;return <button key={t.id} className={tab===t.id?'active':''} onClick={()=>setTab(t.id as typeof tab)}><Icon size={15}/>{t.label}</button>})}</div>
   <div className="cost-table-head"><div><h3>{tab==='variance'?'فروق الاستهلاك حسب الصنف':tab==='menu'?'أداء وربحية أصناف المنيو':'سجل الهالك وأسبابه'}</h3><p>{tab==='variance'?'قارن استهلاك المخزون الفعلي بالاستهلاك الناتج عن الوصفات والمبيعات.':tab==='menu'?'قارن حجم المبيعات وهامش المساهمة لتحديد الأصناف الأعلى أداءً.':'تابع تكلفة الهالك وأسبابه والفروع المسؤولة عنه.'}</p></div><div className="cost-table-tools"><div className="cost-search"><Search size={14}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ابحث عن صنف..."/></div>{tab==='menu'&&<select value={sort} onChange={e=>setSort(e.target.value)}><option value="variance">الأعلى إيرادًا</option><option value="sold">الأكثر مبيعًا</option><option value="margin">أعلى مساهمة</option></select>}</div></div>
   {tab==='variance'?<div className="cost-table-wrap"><table className="cost-table"><thead><tr><th>الصنف</th><th>الفئة</th><th>الرصيد أول المدة</th><th>المشتريات</th><th>الرصيد آخر المدة</th><th>النظري</th><th>الفعلي</th><th>فرق الكمية</th><th>فرق التكلفة</th></tr></thead><tbody>{filteredItems.map(x=>{const q=x.actual-x.theoretical;const v=q*x.unitCost;return <tr key={x.name}><td><strong>{x.name}</strong></td><td>{x.category}</td><td>{num(x.opening)} {x.unit}</td><td>{num(x.purchases)} {x.unit}</td><td>{num(x.closing)} {x.unit}</td><td>{num(x.theoretical)} {x.unit}</td><td>{num(x.actual)} {x.unit}</td><td><span className={q>0?'variance-bad':q<0?'variance-good':'variance-neutral'}>{q>0?'+':''}{num(q)} {x.unit}</span></td><td><strong className={v>0?'cost-negative':'cost-positive'}>{v>0?'+':''}{money(v)}</strong></td></tr>})}{filteredItems.length===0&&<tr><td colSpan={9} className="cost-empty">لا توجد أصناف مطابقة.</td></tr>}</tbody></table></div>:tab==='menu'?<div className="cost-table-wrap"><table className="cost-table"><thead><tr><th>الصنف</th><th>الفئة</th><th>الكمية المباعة</th><th>الإيراد</th><th>تكلفة الحصة</th><th>إجمالي تكلفة المبيعات</th><th>هامش المساهمة</th><th>نسبة التكلفة</th><th>التصنيف</th></tr></thead><tbody>{menuSorted.map(x=>{const total=x.recipeCost*x.sold;const margin=x.revenue-total;const rate=total/x.revenue*100;const label=x.sold>=250&&rate<40?'نجم':x.sold>=250?'حصان عمل':rate<40?'لغز':'ضعيف';return <tr key={x.name}><td><strong>{x.name}</strong></td><td>{x.category}</td><td>{num(x.sold)}</td><td>{money(x.revenue)}</td><td>{money(x.recipeCost)}</td><td>{money(total)}</td><td className="cost-positive">{money(margin)}</td><td>{pct(rate)}</td><td><span className={'menu-tag '+(label==='نجم'?'star':label==='حصان عمل'?'plow':label==='لغز'?'puzzle':'dog')}>{label}</span></td></tr>})}</tbody></table></div>:<div className="cost-table-wrap"><table className="cost-table"><thead><tr><th>الصنف</th><th>سبب الهالك</th><th>الكمية</th><th>تكلفة الهالك</th><th>الفرع</th><th>نسبة من التكلفة</th></tr></thead><tbody>{wasteRows.filter(x=>x.name.includes(query)||x.reason.includes(query)).map(x=><tr key={x.name}><td><strong>{x.name}</strong></td><td>{x.reason}</td><td>{x.qty}</td><td className="cost-negative">{money(x.cost)}</td><td>{x.branch}</td><td>{pct(x.cost/totalActual*100)}</td></tr>)}</tbody></table></div>}
   <div className="cost-table-foot"><span>النتائج المعروضة: {tab==='variance'?filteredItems.length:tab==='menu'?menuSorted.length:wasteRows.filter(x=>x.name.includes(query)||x.reason.includes(query)).length}</span><span>البيانات للعرض والتجربة فقط.</span></div>
  </section>
  <div className="cost-alert"><AlertTriangle size={17}/><div><strong>تنبيه تحليلي</strong><p>ارتفاع الاستهلاك الفعلي عن النظري قد ينتج عن فاقد التحضير أو زيادة الحصة أو أخطاء الوحدات أو صرف غير مسجل. يلزم مراجعة الجرد والوصفات قبل اعتماد أي تسوية.</p></div></div>
 </div>;
}
