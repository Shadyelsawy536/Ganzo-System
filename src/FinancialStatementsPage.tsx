import { useMemo, useState } from 'react';
import { Download, Printer, FileText, TrendingUp, Wallet, Scale, Landmark, AlertCircle, ChevronDown } from 'lucide-react';

type StatementTab = 'income' | 'position' | 'cash' | 'equity';
const money = (n:number) => new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(Math.abs(n)) + ' ج.م';
const periods = ['هذا الشهر','الشهر السابق','الربع الحالي','من بداية السنة','فترة مخصصة'];
const income = [
 {section:'الإيرادات',rows:[['إيرادات المبيعات',428500],['خصومات ومردودات المبيعات',-8500]]},
 {section:'تكلفة المبيعات',rows:[['تكلفة المواد الخام',-132400],['تكلفة المشروبات',-28600],['تكلفة التعبئة والتغليف',-12400]]},
 {section:'المصروفات التشغيلية',rows:[['الرواتب والأجور',-68400],['الإيجارات',-22000],['المرافق',-8700],['التسويق والإعلانات',-6400],['الصيانة ومصروفات أخرى',-9800]]}
];
const position = [
 {section:'الأصول المتداولة',rows:[['الخزائن والبنوك',150000],['العملاء وأوراق القبض',38500],['المخزون',92600],['مصروفات مدفوعة مقدمًا',7500]]},
 {section:'الأصول غير المتداولة',rows:[['الأثاث والتجهيزات',180000],['المعدات والأجهزة',245000],['مجمع الإهلاك',-79500]]},
 {section:'الالتزامات المتداولة',rows:[['الموردون',-76500],['مصروفات مستحقة',-18400],['قروض قصيرة الأجل',-25000]]},
 {section:'حقوق الملكية',rows:[['رأس المال',-350000],['أرباح محتجزة',-164200]]}
];
const cashRows = [
 {section:'التدفقات النقدية من الأنشطة التشغيلية',rows:[['صافي الربح',131300],['تسويات وإهلاكات',12500],['التغير في العملاء',-8200],['التغير في المخزون',-15400],['التغير في الموردين',9600]]},
 {section:'التدفقات النقدية من الأنشطة الاستثمارية',rows:[['شراء معدات وتجهيزات',-32000],['بيع أصل',6500]]},
 {section:'التدفقات النقدية من الأنشطة التمويلية',rows:[['زيادة رأس المال',25000],['سداد تمويل',-12000]]}
];
const equityRows = [['حقوق الملكية أول الفترة',387900],['إضافات رأس المال',25000],['مسحوبات الملاك',-12000],['صافي ربح الفترة',131300],['توزيعات أرباح',-18000]];
const tabs:{id:StatementTab;label:string;sub:string;icon:any}[]=[
 {id:'income',label:'قائمة الدخل',sub:'الإيرادات والمصروفات والنتيجة',icon:TrendingUp},
 {id:'position',label:'الميزانية العمومية',sub:'الأصول والالتزامات والملكية',icon:Scale},
 {id:'cash',label:'التدفقات النقدية',sub:'التشغيل والاستثمار والتمويل',icon:Wallet},
 {id:'equity',label:'التغيرات في حقوق الملكية',sub:'حركة رأس المال والأرباح',icon:Landmark}
];
export default function FinancialStatementsPage(){
 const [tab,setTab]=useState<StatementTab>('income');
 const [period,setPeriod]=useState('هذا الشهر');
 const [basis,setBasis]=useState('الاستحقاق');
 const [branch,setBranch]=useState('كل الفروع');
 const [restaurant,setRestaurant]=useState('كل المطاعم');
 const [showNotes,setShowNotes]=useState(false);
 const active=tabs.find(t=>t.id===tab)!;
 const netIncome=useMemo(()=>income.reduce((s,g)=>s+g.rows.reduce((n,r)=>n+Number(r[1]),0),0),[]);
 const assets=position.slice(0,2).reduce((s,g)=>s+g.rows.reduce((n,r)=>n+Number(r[1]),0),0);
 const liabilities=position[2].rows.reduce((s,r)=>s-Number(r[1]),0);
 const equity=position[3].rows.reduce((s,r)=>s-Number(r[1]),0);
 const operating=cashRows[0].rows.reduce((s,r)=>s+Number(r[1]),0);
 const investing=cashRows[1].rows.reduce((s,r)=>s+Number(r[1]),0);
 const financing=cashRows[2].rows.reduce((s,r)=>s+Number(r[1]),0);
 const exportCsv=()=>{
  const groups=tab==='income'?income:tab==='position'?position:tab==='cash'?cashRows:[{section:'التغيرات في حقوق الملكية',rows:equityRows}];
  const rows=[['القسم','البند','المبلغ'],...groups.flatMap(g=>[['',g.section,''],...g.rows.map(r=>[g.section,r[0],r[1]])])];
  const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v??'').replace(/"/g,'""')+'"').join(',')).join('\n');
  const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='ganzo-financial-statement-demo.csv';a.click();URL.revokeObjectURL(url);
 };
 const print=()=>window.print();
 const renderGroups=(groups:{section:string;rows:(string|number)[][]}[])=>groups.map((g,i)=><div className="fs-group" key={g.section}><div className="fs-group-title">{g.section}</div>{g.rows.map((r,j)=><div className="fs-line" key={j}><span>{r[0]}</span><strong className={Number(r[1])<0?'fs-negative':''}>{Number(r[1])<0?'('+money(Number(r[1]))+')':money(Number(r[1]))}</strong></div>)}</div>);
 return <div className="fs-page">
  <div className="fs-intro"><div><span className="journal-overline">الحسابات والمالية / التقارير الختامية</span><h2>القوائم المالية</h2><p>عرض منظم للمركز المالي ونتائج الأعمال والتدفقات النقدية وحقوق الملكية.</p></div><div className="fs-actions"><button className="btn btn-secondary" onClick={print}><Printer size={15}/> طباعة القائمة</button><button className="btn btn-primary" onClick={exportCsv}><Download size={15}/> تصدير CSV</button></div></div>
  <div className="fs-demo"><AlertCircle size={16}/><span><strong>بيانات توضيحية محلية</strong> القوائم والأرقام المعروضة نماذج لتصميم الواجهة وليست قوائم معتمدة أو ناتجة عن ترحيل محاسبي فعلي.</span></div>
  <div className="fs-filters">
   <label>الفترة المالية<select value={period} onChange={e=>setPeriod(e.target.value)}>{periods.map(p=><option key={p}>{p}</option>)}</select></label>
   <label>المطعم<select value={restaurant} onChange={e=>setRestaurant(e.target.value)}>{['كل المطاعم','مطعم تجريبي 01','مطعم تجريبي 02'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>الفرع<select value={branch} onChange={e=>setBranch(e.target.value)}>{['كل الفروع','الفرع الرئيسي','فرع المعادي','فرع التجمع'].map(x=><option key={x}>{x}</option>)}</select></label>
   <label>أساس إعداد القائمة<select value={basis} onChange={e=>setBasis(e.target.value)}><option>الاستحقاق</option><option>النقدي</option></select></label>
  </div>
  <div className="fs-tabs">{tabs.map(t=>{const Icon=t.icon;return <button key={t.id} className={tab===t.id?'fs-tab-active':''} onClick={()=>setTab(t.id)}><Icon size={17}/><span><strong>{t.label}</strong><small>{t.sub}</small></span></button>})}</div>
  <div className="fs-report-head"><div><span className="journal-overline">GANZO · FINANCIAL REPORT</span><h3>{active.label}</h3><p>{restaurant} · {branch} · {period} · أساس {basis}</p></div><button className="fs-notes-toggle" onClick={()=>setShowNotes(!showNotes)}>إيضاحات القائمة <ChevronDown size={15}/></button></div>
  {showNotes&&<div className="fs-notes"><strong>ملاحظات إعداد القوائم</strong><p>يتم عرض الحسابات وفق تصنيفها المالي. يجب مراجعة أرصدة الأستاذ العام والتسويات والإقفالات قبل اعتماد أي قائمة. اختيار الفترة والفرع في هذه النسخة توضيحي ولا يغيّر الأرقام التجريبية.</p></div>}
  <div className="fs-summary">
   {tab==='income'?<><div><span>إجمالي الإيرادات</span><strong>{money(420000)}</strong></div><div><span>مجمل الربح</span><strong>{money(246600)}</strong></div><div><span>إجمالي المصروفات التشغيلية</span><strong>{money(115300)}</strong></div><div><span>صافي الربح</span><strong className="fs-positive">{money(netIncome)}</strong></div></>:
   tab==='position'?<><div><span>إجمالي الأصول</span><strong>{money(assets)}</strong></div><div><span>إجمالي الالتزامات</span><strong>{money(liabilities)}</strong></div><div><span>حقوق الملكية</span><strong>{money(equity)}</strong></div><div><span>فرق الموازنة</span><strong className="fs-positive">{money(Math.abs(assets-liabilities-equity))}</strong></div></>:
   tab==='cash'?<><div><span>صافي التشغيل</span><strong>{money(operating)}</strong></div><div><span>صافي الاستثمار</span><strong>{money(investing)}</strong></div><div><span>صافي التمويل</span><strong>{money(financing)}</strong></div><div><span>صافي التغير النقدي</span><strong className="fs-positive">{money(operating+investing+financing)}</strong></div></>:
   <><div><span>حقوق الملكية أول الفترة</span><strong>{money(387900)}</strong></div><div><span>إضافات رأس المال</span><strong>{money(25000)}</strong></div><div><span>صافي ربح الفترة</span><strong>{money(131300)}</strong></div><div><span>حقوق الملكية آخر الفترة</span><strong className="fs-positive">{money(equityRows.reduce((s,r)=>s+Number(r[1]),0))}</strong></div></>}
  </div>
  <section className="panel fs-statement">
   <div className="fs-statement-title"><div><h3>{active.label}</h3><p>القيم بالجنيه المصري · {period}</p></div><span>مسودة للعرض</span></div>
   {tab==='income'?<>{renderGroups(income)}<div className="fs-total"><span>صافي ربح الفترة</span><strong>{money(netIncome)}</strong></div></>:
    tab==='position'?<>{renderGroups(position)}<div className="fs-total"><span>إجمالي الالتزامات وحقوق الملكية</span><strong>{money(liabilities+equity)}</strong></div></>:
    tab==='cash'?<>{renderGroups(cashRows)}<div className="fs-total"><span>صافي التغير في النقدية</span><strong>{money(operating+investing+financing)}</strong></div></>:
    <>{equityRows.map((r,i)=><div className="fs-line" key={i}><span>{r[0]}</span><strong className={Number(r[1])<0?'fs-negative':''}>{Number(r[1])<0?'('+money(Number(r[1]))+')':money(Number(r[1]))}</strong></div>)}<div className="fs-total"><span>حقوق الملكية آخر الفترة</span><strong>{money(equityRows.reduce((s,r)=>s+Number(r[1]),0))}</strong></div></>}
   <div className="fs-footnote">تم إعداد هذه الشاشة لأغراض العرض التجريبي. لا تمثل اعتمادًا أو مراجعة قانونية أو محاسبية للقوائم.</div>
  </section>
 </div>;
}
