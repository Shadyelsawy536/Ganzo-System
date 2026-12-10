import { useMemo, useState } from 'react';
import { BarChart3, TrendingUp, TrendingDown, Wallet, ShoppingCart, Package, Download, Printer, CalendarDays, Filter, FileSpreadsheet, ArrowUpRight, ArrowDownRight, PieChart, Activity } from 'lucide-react';

type ReportRow={label:string;current:number;previous:number;kind:string};
const salesRows:ReportRow[]=[
 {label:'مبيعات المطعم',current:128450,previous:113820,kind:'إيراد'},
 {label:'مبيعات التوصيل',current:42600,previous:39100,kind:'إيراد'},
 {label:'مبيعات الصالة',current:57850,previous:51200,kind:'إيراد'},
 {label:'الخصومات',current:4800,previous:4200,kind:'خصم'},
 {label:'المرتجعات',current:1650,previous:1900,kind:'خصم'}
];
const purchaseRows:ReportRow[]=[
 {label:'مواد غذائية',current:28600,previous:25100,kind:'مشتريات'},
 {label:'مشروبات',current:8400,previous:9200,kind:'مشتريات'},
 {label:'تغليف ومستلزمات',current:5600,previous:4800,kind:'مشتريات'},
 {label:'مصاريف نقل',current:1250,previous:980,kind:'مصروف'}
];
const stockRows=[
 {label:'مواد غذائية',count:86,value:48200,low:7},
 {label:'مشروبات',count:34,value:18600,low:3},
 {label:'تغليف ومستلزمات',count:52,value:12300,low:5},
 {label:'مواد تشغيل',count:28,value:8400,low:2}
];
const trend=[{d:'الأسبوع 1',v:62},{d:'الأسبوع 2',v:78},{d:'الأسبوع 3',v:68},{d:'الأسبوع 4',v:92},{d:'الأسبوع 5',v:75},{d:'الأسبوع 6',v:100},{d:'الأسبوع 7',v:83}];
const money=(n:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(n)+' ج.م';
const pct=(a:number,b:number)=>b?((a-b)/b)*100:0;
export default function ReportsPage(){
 const [tab,setTab]=useState('ملخص شامل'),[period,setPeriod]=useState('هذا الشهر'),[branch,setBranch]=useState('كل الفروع'),[category,setCategory]=useState('الكل');
 const rows=tab==='المشتريات'?purchaseRows:salesRows;
 const totalSales=128450,totalPurchases=42600,totalExpenses=18420,net=32480;
 const filteredStock=useMemo(()=>stockRows.filter(x=>category==='الكل'||x.label===category),[category]);
 const exportReport=()=>{const data=tab==='المخزون'?filteredStock.map(x=>[x.label,x.count,x.value,x.low]):rows.map(x=>[x.label,x.current,x.previous,x.kind]);const headers=tab==='المخزون'?['التصنيف','عدد الأصناف','قيمة المخزون','أصناف تحت الحد']:['البند','الفترة الحالية','الفترة السابقة','النوع'];const csv=[headers,...data].map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');const blob=new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='ganzo-report-demo.csv';a.click();URL.revokeObjectURL(url);};
 const cards=[{title:'إجمالي المبيعات',value:totalSales,change:12.8,icon:TrendingUp,tone:'mint',note:'مقارنة بالفترة السابقة'},{title:'إجمالي المشتريات',value:totalPurchases,change:3.4,icon:ShoppingCart,tone:'amber',note:'مقارنة بالفترة السابقة'},{title:'المصروفات',value:totalExpenses,change:2.1,icon:Wallet,tone:'rose',note:'مقارنة بالفترة السابقة'},{title:'صافي الربح التقديري',value:net,change:8.2,icon:Activity,tone:'blue',note:'حسب البيانات التجريبية'}];
 return <div className="reports-page">
 <div className="reports-demo"><FileSpreadsheet size={16}/><span><strong>تقارير توضيحية ببيانات تجريبية</strong> النتائج لا تُستخرج بعد من شاشات التشغيل ولا تمثل أرقامًا فعلية.</span></div>
 <div className="reports-toolbar"><div className="reports-tabs">{['ملخص شامل','المبيعات','المشتريات','المخزون','الأداء المالي'].map(x=><button key={x} className={tab===x?'active':''} onClick={()=>setTab(x)}>{x}</button>)}</div><div className="reports-actions"><label><CalendarDays size={14}/><select value={period} onChange={e=>setPeriod(e.target.value)}>{['اليوم','هذا الأسبوع','هذا الشهر','آخر 3 شهور','هذا العام','فترة مخصصة'].map(x=><option key={x}>{x}</option>)}</select></label><label><Filter size={14}/><select value={branch} onChange={e=>setBranch(e.target.value)}>{['كل الفروع','الفرع الرئيسي','فرع المعادي','فرع التجمع'].map(x=><option key={x}>{x}</option>)}</select></label><button className="btn btn-secondary" onClick={exportReport}><Download size={14}/> تصدير</button><button className="btn btn-secondary" onClick={()=>window.print()}><Printer size={14}/> طباعة</button></div></div>
 {tab==='ملخص شامل'||tab==='الأداء المالي'?<>
 <div className="reports-kpis">{cards.map(c=><div className="reports-kpi" key={c.title}><div className="reports-kpi-top"><span>{c.title}</span><i className={c.tone}><c.icon size={17}/></i></div><strong>{money(c.value)}</strong><small className={c.change>=0?'up':'down'}>{c.change>=0?<TrendingUp size={12}/>:<TrendingDown size={12}/>} {c.change}% <em>{c.note}</em></small></div>)}</div>
 <div className="reports-grid"><section className="panel reports-chart-panel"><div className="panel-head"><div><h3>اتجاه الإيرادات</h3><p>مقارنة أداء المبيعات على مدار الفترة</p></div><span className="reports-chip">المبيعات</span></div><div className="reports-chart"><div className="reports-y"><span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span></div><div className="reports-bars">{trend.map((x,i)=><div className="reports-bar-col" key={x.d}><div className={'reports-bar '+(i===5?'highlight':'')} style={{height:x.v+'%'}}/><span>{x.d}</span></div>)}</div></div><div className="reports-legend"><i/> إجمالي المبيعات خلال الفترة</div></section>
 <section className="panel reports-insights"><div className="panel-head"><div><h3>مؤشرات الأداء</h3><p>ملخص النسب الرئيسية</p></div><PieChart size={18}/></div><div className="reports-ratio"><div><span>هامش الربح التقديري</span><strong>25.3%</strong></div><div className="ratio-track"><i style={{width:'25.3%'}}/></div></div><div className="reports-ratio"><div><span>تكلفة المشتريات إلى المبيعات</span><strong>33.2%</strong></div><div className="ratio-track"><i style={{width:'33.2%'}}/></div></div><div className="reports-ratio"><div><span>المصروفات إلى المبيعات</span><strong>14.3%</strong></div><div className="ratio-track"><i style={{width:'14.3%'}}/></div></div><div className="reports-insight-note"><BarChart3 size={15}/> الأرقام مؤشرات شكلية لحين ربط التقارير بمصادر البيانات الفعلية.</div></section></div>
 </>:null}
 {tab==='المبيعات'||tab==='المشتريات'?<section className="panel reports-data-panel"><div className="panel-head"><div><h3>تقرير {tab}</h3><p>تفصيل البنود ومقارنة الفترة الحالية بالفترة السابقة</p></div><span className="reports-chip">{period} · {branch}</span></div><div className="reports-table-wrap"><table className="reports-table"><thead><tr><th>البند</th><th>التصنيف</th><th>الفترة الحالية</th><th>الفترة السابقة</th><th>التغير</th><th>نسبة التغير</th></tr></thead><tbody>{rows.map(x=>{const delta=pct(x.current,x.previous);return <tr key={x.label}><td><strong>{x.label}</strong></td><td>{x.kind}</td><td>{money(x.current)}</td><td>{money(x.previous)}</td><td className={delta>=0?'up':'down'}>{delta>=0?'+':''}{money(x.current-x.previous)}</td><td><span className={'reports-change '+(delta>=0?'up':'down')}>{delta>=0?<ArrowUpRight size={13}/>:<ArrowDownRight size={13}/>} {Math.abs(delta).toFixed(1)}%</span></td></tr>})}</tbody></table></div><div className="reports-table-total"><span>إجمالي البنود المعروضة</span><strong>{money(rows.reduce((n,x)=>n+x.current,0))}</strong></div></section>:null}
 {tab==='المخزون'?<section className="panel reports-data-panel"><div className="panel-head"><div><h3>تقرير قيمة المخزون</h3><p>توزيع الأصناف وقيمتها ومؤشرات إعادة الطلب</p></div><label className="reports-category">التصنيف<select value={category} onChange={e=>setCategory(e.target.value)}>{['الكل',...stockRows.map(x=>x.label)].map(x=><option key={x}>{x}</option>)}</select></label></div><div className="reports-table-wrap"><table className="reports-table"><thead><tr><th>التصنيف</th><th>عدد الأصناف</th><th>قيمة المخزون</th><th>أصناف تحت حد الطلب</th><th>الحالة</th></tr></thead><tbody>{filteredStock.map(x=><tr key={x.label}><td><strong>{x.label}</strong></td><td>{x.count}</td><td>{money(x.value)}</td><td>{x.low}</td><td><span className={'reports-change '+(x.low?'down':'up')}>{x.low?'يحتاج مراجعة':'مستقر'}</span></td></tr>)}</tbody></table></div><div className="reports-table-total"><span>إجمالي قيمة المخزون</span><strong>{money(filteredStock.reduce((n,x)=>n+x.value,0))}</strong></div></section>:null}
 <div className="reports-footnote"><Activity size={14}/> ملاحظة: اختيار الفترة والفرع يوضح نطاق التقرير في الواجهة حاليًا، ولا يغيّر الحسابات التجريبية. يلزم ربط كل تقرير بمصدر بياناته وتعريف طريقة احتسابه قبل الاعتماد التشغيلي.</div>
 </div>;
}
