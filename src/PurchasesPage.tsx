import { useMemo, useState } from 'react';
import { CalendarDays, Download, Eye, Plus, Printer, Search, ShoppingCart, TrendingDown, X } from 'lucide-react';

type Purchase = {
 id:string; supplier:string; invoiceDate:string; dueDate:string; branch:string;
 payment:string; total:number; paid:number; status:'مسددة'|'جزئية'|'آجلة';
};
const initial:Purchase[]=[
 {id:'PUR-0182',supplier:'شركة النور للخضروات',invoiceDate:'2026-12-10',dueDate:'2026-12-10',branch:'فرع المعادي',payment:'كاش',total:2340,paid:2340,status:'مسددة'},
 {id:'PUR-0181',supplier:'مؤسسة الأهرام للمواد الغذائية',invoiceDate:'2026-12-09',dueDate:'2026-12-20',branch:'الفرع الرئيسي',payment:'آجل',total:7850,paid:3000,status:'جزئية'},
 {id:'PUR-0180',supplier:'مزارع الوادي',invoiceDate:'2026-12-08',dueDate:'2026-12-15',branch:'فرع التجمع',payment:'تحويل بنكي',total:4620,paid:0,status:'آجلة'},
 {id:'PUR-0179',supplier:'شركة الأمان للتغليف',invoiceDate:'2026-12-07',dueDate:'2026-12-07',branch:'فرع المعادي',payment:'فيزا',total:3180,paid:3180,status:'مسددة'},
 {id:'PUR-0178',supplier:'مخازن المدينة',invoiceDate:'2026-12-06',dueDate:'2026-12-18',branch:'الفرع الرئيسي',payment:'آجل',total:9200,paid:4500,status:'جزئية'},
 {id:'PUR-0177',supplier:'شركة الصفوة للحوم',invoiceDate:'2026-12-05',dueDate:'2026-12-05',branch:'فرع التجمع',payment:'كاش',total:6100,paid:6100,status:'مسددة'},
];
const money=(n:number)=>new Intl.NumberFormat('ar-EG',{maximumFractionDigits:0}).format(n)+' ج.م';
const statusOf=(total:number,paid:number):Purchase['status']=>paid>=total?'مسددة':paid>0?'جزئية':'آجلة';
const tabs=['الكل','مسددة','جزئية','آجلة'];
export default function PurchasesPage(){
 const [items,setItems]=useState(initial),[tab,setTab]=useState('الكل'),[query,setQuery]=useState('');
 const [branch,setBranch]=useState('كل الفروع'),[payment,setPayment]=useState('كل طرق الدفع'),[statusFilter,setStatusFilter]=useState('كل الحالات');
 const [from,setFrom]=useState('2026-12-01'),[to,setTo]=useState('2026-12-10');
 const [modal,setModal]=useState(false),[detail,setDetail]=useState<Purchase|null>(null);
 const [supplier,setSupplier]=useState(''),[invoiceDate,setInvoiceDate]=useState('2026-12-10'),[dueDate,setDueDate]=useState('2026-12-10');
 const [newBranch,setNewBranch]=useState('الفرع الرئيسي'),[newPayment,setNewPayment]=useState('كاش'),[amount,setAmount]=useState(''),[paid,setPaid]=useState('0');
 const filtered=useMemo(()=>items.filter(x=>(tab==='الكل'||x.status===tab)&&(statusFilter==='كل الحالات'||x.status===statusFilter)&&(branch==='كل الفروع'||x.branch===branch)&&(payment==='كل طرق الدفع'||x.payment===payment)&&(x.invoiceDate>=from&&x.invoiceDate<=to)&&((x.id+' '+x.supplier+' '+x.branch).toLowerCase().includes(query.trim().toLowerCase()))),[items,tab,statusFilter,branch,payment,from,to,query]);
 const total=items.reduce((n,x)=>n+x.total,0), paidTotal=items.reduce((n,x)=>n+x.paid,0), remaining=total-paidTotal;
 const add=()=>{
  const value=Number(amount),paidValue=Number(paid);
  if(!supplier.trim()||!Number.isFinite(value)||value<=0||!Number.isFinite(paidValue)||paidValue<0||paidValue>value||!invoiceDate||!dueDate)return;
  const row:Purchase={id:'PUR-'+String(183+items.length-initial.length).padStart(4,'0'),supplier:supplier.trim(),invoiceDate,dueDate,branch:newBranch,payment:newPayment,total:value,paid:paidValue,status:statusOf(value,paidValue)};
  setItems(old=>[row,...old]);setTab('الكل');setStatusFilter('كل الحالات');setQuery('');setModal(false);
  setSupplier('');setAmount('');setPaid('0');
 };
 const exportCsv=()=>{
  const lines=['رقم الفاتورة,المورد,تاريخ الفاتورة,تاريخ الاستحقاق,الفرع,طريقة الدفع,الإجمالي,المدفوع,المتبقي,الحالة',...filtered.map(x=>[x.id,x.supplier,x.invoiceDate,x.dueDate,x.branch,x.payment,x.total,x.paid,x.total-x.paid,x.status].map(v=>String(v).includes(',')?'"'+String(v).replace(/"/g,'""')+'"':v).join(','))];
  const blob=new Blob(['\uFEFF'+lines.join('\n')],{type:'text/csv;charset=utf-8;'}),url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download='ganzo-purchases-demo.csv';a.click();URL.revokeObjectURL(url);
 };
 return <div className="purchase-page">
  <div className="purchase-intro"><div><span className="journal-overline">التشغيل / إدارة المشتريات</span><h2>إدارة المشتريات</h2><p>تابع فواتير الموردين والمدفوعات والمبالغ المستحقة لكل فرع.</p></div><div className="purchase-actions"><button className="btn btn-secondary" onClick={exportCsv}><Download size={15}/> تصدير التقرير</button><button className="btn btn-primary" onClick={()=>setModal(true)}><Plus size={16}/> تسجيل فاتورة شراء</button></div></div>
  <div className="purchase-demo-note"><ShoppingCart size={16}/><span><strong>وضع العرض التجريبي</strong> الفواتير محفوظة محليًا داخل الواجهة فقط، ولا تؤثر على المخزون أو اليومية أو الحسابات.</span></div>
  <div className="purchase-kpis">
   <div className="purchase-kpi"><span>إجمالي المشتريات</span><strong>{money(total)}</strong><small>إجمالي قيمة الفواتير المعروضة</small></div>
   <div className="purchase-kpi"><span>عدد فواتير الشراء</span><strong>{items.length}</strong><small>كل الفواتير التجريبية</small></div>
   <div className="purchase-kpi"><span>إجمالي المدفوع</span><strong>{money(paidTotal)}</strong><small>المدفوع للموردين</small></div>
   <div className="purchase-kpi"><span>المبالغ المستحقة</span><strong>{money(remaining)}</strong><small><TrendingDown size={12}/> المتبقي على الفواتير</small></div>
  </div>
  <section className="panel purchase-list-panel">
   <div className="purchase-list-head"><div><h3>فواتير المشتريات</h3><p>ابحث عن فاتورة أو مورد، وراجع حالة السداد والاستحقاق.</p></div><div className="purchase-search"><Search size={15}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="رقم الفاتورة أو اسم المورد..."/></div></div>
   <div className="purchase-tabs">{tabs.map(s=><button key={s} className={tab===s?'selected':''} onClick={()=>setTab(s)}>{s}<span>{s==='الكل'?items.length:items.filter(x=>x.status===s).length}</span></button>)}</div>
   <div className="purchase-filters">
    <label><span>من تاريخ</span><div><CalendarDays size={13}/><input type="date" value={from} onChange={e=>setFrom(e.target.value)}/></div></label>
    <label><span>إلى تاريخ</span><div><CalendarDays size={13}/><input type="date" value={to} onChange={e=>setTo(e.target.value)}/></div></label>
    <label><span>الفرع</span><select value={branch} onChange={e=>setBranch(e.target.value)}><option>كل الفروع</option><option>الفرع الرئيسي</option><option>فرع المعادي</option><option>فرع التجمع</option></select></label>
    <label><span>طريقة الدفع</span><select value={payment} onChange={e=>setPayment(e.target.value)}><option>كل طرق الدفع</option><option>كاش</option><option>فيزا</option><option>تحويل بنكي</option><option>آجل</option></select></label>
    <label><span>حالة السداد</span><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>كل الحالات</option><option>مسددة</option><option>جزئية</option><option>آجلة</option></select></label>
    <button className="purchase-reset" onClick={()=>{setTab('الكل');setStatusFilter('كل الحالات');setQuery('');setBranch('كل الفروع');setPayment('كل طرق الدفع');setFrom('2026-12-01');setTo('2026-12-10');}}>مسح الفلاتر</button>
   </div>
   <div className="purchase-table-wrap"><table className="purchase-table"><thead><tr><th>رقم الفاتورة</th><th>المورد</th><th>تاريخ الفاتورة</th><th>تاريخ الاستحقاق</th><th>الفرع</th><th>طريقة الدفع</th><th>الإجمالي</th><th>المدفوع</th><th>المتبقي</th><th>الحالة</th><th/></tr></thead><tbody>
    {filtered.map(x=><tr key={x.id}><td><strong className="purchase-id">{x.id}</strong></td><td><strong className="purchase-supplier">{x.supplier}</strong></td><td>{x.invoiceDate}</td><td>{x.dueDate}</td><td>{x.branch}</td><td><span className="purchase-method">{x.payment}</span></td><td><strong className="purchase-amount">{money(x.total)}</strong></td><td>{money(x.paid)}</td><td><strong className="purchase-balance">{money(x.total-x.paid)}</strong></td><td><span className={'purchase-status '+(x.status==='مسددة'?'done':x.status==='جزئية'?'partial':'due')}>{x.status}</span></td><td><button className="purchase-view" aria-label="عرض الفاتورة" onClick={()=>setDetail(x)}><Eye size={16}/></button></td></tr>)}
   </tbody></table>{filtered.length===0&&<div className="journal-empty">لا توجد فواتير مطابقة للفلاتر الحالية.</div>}</div>
   <div className="purchase-list-foot"><span>عرض {filtered.length} من {items.length} فاتورة</span><span>المتبقي في النتائج: <strong>{money(filtered.reduce((n,x)=>n+x.total-x.paid,0))}</strong></span></div>
  </section>
  {modal&&<div className="modal-backdrop" onClick={()=>setModal(false)}><div className="journal-modal purchase-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><h3>تسجيل فاتورة شراء</h3><p>أدخل بيانات الفاتورة والمبلغ المسدد لإنشاء سجل تجريبي.</p></div><button className="icon-btn" onClick={()=>setModal(false)}><X size={18}/></button></div>
   <div className="journal-form-grid">
    <label className="form-wide">اسم المورد<input value={supplier} onChange={e=>setSupplier(e.target.value)} placeholder="اسم المورد أو الشركة"/></label>
    <label>رقم/تاريخ الفاتورة<input type="date" value={invoiceDate} onChange={e=>setInvoiceDate(e.target.value)}/></label>
    <label>تاريخ الاستحقاق<input type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)}/></label>
    <label>الفرع<select value={newBranch} onChange={e=>setNewBranch(e.target.value)}><option>الفرع الرئيسي</option><option>فرع المعادي</option><option>فرع التجمع</option></select></label>
    <label>طريقة الدفع<select value={newPayment} onChange={e=>setNewPayment(e.target.value)}><option>كاش</option><option>فيزا</option><option>تحويل بنكي</option><option>آجل</option></select></label>
    <label>إجمالي الفاتورة (ج.م)<input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="0"/></label>
    <label>المبلغ المدفوع (ج.م)<input type="number" min="0" value={paid} onChange={e=>setPaid(e.target.value)} placeholder="0"/></label>
   </div>
   <div className="purchase-live-balance"><span>المتبقي على الفاتورة</span><strong>{money(Math.max(0,(Number(amount)||0)-(Number(paid)||0)))}</strong><small>{Number(amount)>0&&Number(paid)>=Number(amount)?'مسددة بالكامل':Number(paid)>0?'سداد جزئي':'مبلغ مستحق'}</small></div>
   <div className="purchase-modal-warning">سيتم حفظ الفاتورة محليًا للتجربة فقط، ولن يتم إنشاء حركة مخزون أو قيد محاسبي.</div>
   <div className="journal-modal-actions"><button className="btn btn-secondary" onClick={()=>setModal(false)}>إلغاء</button><button className="btn btn-primary" disabled={!supplier.trim()||!amount||Number(amount)<=0||!paid.trim()||Number(paid)<0||Number(paid)>Number(amount)||!invoiceDate||!dueDate} onClick={add}>حفظ الفاتورة</button></div>
  </div></div>}
  {detail&&<div className="modal-backdrop" onClick={()=>setDetail(null)}><div className="journal-modal purchase-detail-modal" onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><h3>تفاصيل الفاتورة {detail.id}</h3><p>ملخص فاتورة المورد وحالة السداد</p></div><button className="icon-btn" onClick={()=>setDetail(null)}><X size={18}/></button></div>
   <div className="purchase-detail-grid"><span>المورد</span><strong>{detail.supplier}</strong><span>تاريخ الفاتورة</span><strong>{detail.invoiceDate}</strong><span>تاريخ الاستحقاق</span><strong>{detail.dueDate}</strong><span>الفرع</span><strong>{detail.branch}</strong><span>طريقة الدفع</span><strong>{detail.payment}</strong><span>حالة السداد</span><strong>{detail.status}</strong></div>
   <div className="purchase-detail-totals"><div><span>إجمالي الفاتورة</span><strong>{money(detail.total)}</strong></div><div><span>المدفوع</span><strong>{money(detail.paid)}</strong></div><div><span>المتبقي</span><strong>{money(detail.total-detail.paid)}</strong></div></div>
   <div className="purchase-modal-warning">بيانات توضيحية فقط — لا يوجد تأثير على المخزون أو الحسابات.</div>
   <div className="journal-modal-actions"><button className="btn btn-secondary" onClick={()=>setDetail(null)}>إغلاق</button><button className="btn btn-primary" onClick={()=>window.print()}><Printer size={15}/> طباعة الملخص</button></div>
  </div></div>}
 </div>;
}
