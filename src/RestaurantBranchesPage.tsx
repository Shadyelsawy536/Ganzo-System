import { useMemo, useState } from 'react';
import { Building2, Store, MapPin, Phone, Plus, Search, Settings2, CheckCircle2, CircleOff, ChevronLeft, ChevronDown, Clock3, Globe2, Layers3, X, Save, SlidersHorizontal } from 'lucide-react';

type Restaurant = { id:string; name:string; code:string; category:string; phone:string; email:string; status:'نشط'|'موقوف'; branches:number; currency:string; timezone:string };
type Branch = { id:string; restaurantId:string; name:string; code:string; city:string; address:string; phone:string; manager:string; status:'مفتوح'|'موقوف'; hours:string };
type Tab = 'overview'|'branches'|'settings';

const initialRestaurants:Restaurant[]=[
 {id:'r1',name:'مطعم تجريبي 01',code:'RST-001',category:'مطعم وكافيه',phone:'0100 123 4567',email:'hello@restaurant01.com',status:'نشط',branches:2,currency:'EGP',timezone:'Africa/Cairo'},
 {id:'r2',name:'مطعم تجريبي 02',code:'RST-002',category:'مطعم',phone:'0100 765 4321',email:'info@restaurant02.com',status:'نشط',branches:2,currency:'EGP',timezone:'Africa/Cairo'},
 {id:'r3',name:'كافيه تجريبي 03',code:'RST-003',category:'كافيه',phone:'0109 111 2233',email:'cafe@example.com',status:'موقوف',branches:1,currency:'EGP',timezone:'Africa/Cairo'}
];
const initialBranches:Branch[]=[
 {id:'b1',restaurantId:'r1',name:'الفرع الرئيسي',code:'BR-001',city:'القاهرة',address:'شارع التسعين، التجمع الخامس',phone:'0100 123 4567',manager:'أحمد محمد',status:'مفتوح',hours:'09:00 ص – 12:00 ص'},
 {id:'b2',restaurantId:'r1',name:'فرع المعادي',code:'BR-002',city:'القاهرة',address:'شارع 9، المعادي',phone:'0100 222 3344',manager:'محمد علي',status:'مفتوح',hours:'10:00 ص – 01:00 ص'},
 {id:'b3',restaurantId:'r2',name:'فرع مدينة نصر',code:'BR-003',city:'القاهرة',address:'عباس العقاد، مدينة نصر',phone:'0100 765 4321',manager:'محمود حسن',status:'مفتوح',hours:'10:00 ص – 12:00 ص'},
 {id:'b4',restaurantId:'r2',name:'فرع الشيخ زايد',code:'BR-004',city:'الجيزة',address:'الحي الأول، الشيخ زايد',phone:'0100 555 6677',manager:'سارة أحمد',status:'مفتوح',hours:'11:00 ص – 01:00 ص'},
 {id:'b5',restaurantId:'r3',name:'الفرع الرئيسي',code:'BR-005',city:'الإسكندرية',address:'سموحة، شارع فوزي معاذ',phone:'0109 111 2233',manager:'كريم سمير',status:'موقوف',hours:'08:00 ص – 11:00 م'}
];

export default function RestaurantBranchesPage(){
 const [restaurants,setRestaurants]=useState(initialRestaurants);
 const [branches,setBranches]=useState(initialBranches);
 const [selectedId,setSelectedId]=useState('r1');
 const [selectedBranch,setSelectedBranch]=useState('all');
 const [tab,setTab]=useState<Tab>('overview');
 const [search,setSearch]=useState('');
 const [modal,setModal]=useState<'restaurant'|'branch'|null>(null);
 const [name,setName]=useState(''); const [category,setCategory]=useState('مطعم'); const [phone,setPhone]=useState(''); const [city,setCity]=useState('القاهرة'); const [address,setAddress]=useState('');
 const [currency,setCurrency]=useState('EGP'); const [timezone,setTimezone]=useState('Africa/Cairo'); const [hours,setHours]=useState('09:00 ص – 12:00 ص'); const [saved,setSaved]=useState(false);
 const selected=restaurants.find(r=>r.id===selectedId)??restaurants[0];
 const visibleBranches=useMemo(()=>branches.filter(b=>b.restaurantId===selectedId && (selectedBranch==='all'||b.id===selectedBranch) && (b.name.includes(search)||b.code.toLowerCase().includes(search.toLowerCase())||b.city.includes(search))),[branches,selectedId,selectedBranch,search]);
 const activeBranches=branches.filter(b=>b.status==='مفتوح').length;
 const resetModal=()=>{setName('');setPhone('');setAddress('');setCity('القاهرة');setCategory('مطعم');setModal(null)};
 const saveRecord=()=>{
  if(!name.trim())return;
  if(modal==='restaurant'){
   const id='r'+(restaurants.length+1);
   setRestaurants(v=>[...v,{id,name:name.trim(),code:'RST-'+String(v.length+1).padStart(3,'0'),category,phone,email:'',status:'نشط',branches:0,currency,timezone}]);
   setSelectedId(id);setSelectedBranch('all');setTab('overview');
  }else if(modal==='branch'){
   const id='b'+(branches.length+1);
   setBranches(v=>[...v,{id,restaurantId:selectedId,name:name.trim(),code:'BR-'+String(v.length+1).padStart(3,'0'),city,address,phone,manager:'غير محدد',status:'مفتوح',hours}]);
   setRestaurants(v=>v.map(r=>r.id===selectedId?{...r,branches:r.branches+1}:r));
   setSelectedBranch(id);setTab('branches');
  }
  resetModal();
 };
 const toggleRestaurant=(id:string)=>setRestaurants(v=>v.map(r=>r.id===id?{...r,status:r.status==='نشط'?'موقوف':'نشط'}:r));
 const toggleBranch=(id:string)=>setBranches(v=>v.map(b=>b.id===id?{...b,status:b.status==='مفتوح'?'موقوف':'مفتوح'}:b));
 return <div className="rb-page">
  <div className="rb-intro"><div><span className="journal-overline">الإدارة / الهيكل التشغيلي</span><h2>إدارة المطاعم والفروع</h2><p>نظّم منشآتك وفروعك، وحدد الإعدادات العامة والاستثناءات التشغيلية لكل فرع.</p></div><div className="rb-actions"><button className="btn btn-secondary" onClick={()=>setModal('branch')}><Plus size={15}/> إضافة فرع</button><button className="btn btn-primary" onClick={()=>setModal('restaurant')}><Plus size={15}/> مطعم جديد</button></div></div>
  <div className="rb-demo"><Layers3 size={16}/><span><strong>بيانات تجريبية محلية</strong> الإضافات والتعديلات في هذه الشاشة لا تُحفظ على الخادم ولا تغيّر بيانات التشغيل الفعلية.</span></div>
  <div className="rb-kpis"><div><span>إجمالي المطاعم</span><strong>{restaurants.length}</strong><small>منشآت مسجلة بالعرض التجريبي</small></div><div><span>إجمالي الفروع</span><strong>{branches.length}</strong><small>مرتبطة بالمطاعم</small></div><div><span>الفروع المفتوحة</span><strong>{activeBranches}</strong><small>جاهزة للتشغيل</small></div><div><span>الفروع الموقوفة</span><strong>{branches.length-activeBranches}</strong><small>غير متاحة حاليًا</small></div></div>
  <div className="rb-layout">
   <aside className="panel rb-tree"><div className="rb-panel-head"><div><h3>هيكل المنشآت</h3><p>اختر مطعمًا لعرض بياناته وفروعه</p></div><Building2 size={17}/></div>
    <div className="rb-tree-search"><Search size={14}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث عن مطعم أو فرع..."/></div>
    {restaurants.map(r=><div className="rb-tree-group" key={r.id}><button className={'rb-restaurant '+(selectedId===r.id?'active':'')} onClick={()=>{setSelectedId(r.id);setSelectedBranch('all')}}><Building2 size={16}/><span><strong>{r.name}</strong><small>{r.code} · {r.category}</small></span><em className={r.status==='نشط'?'on':'off'}>{r.status}</em></button>
      {selectedId===r.id&&branches.filter(b=>b.restaurantId===r.id).map(b=><button key={b.id} className={'rb-tree-branch '+(selectedBranch===b.id?'active':'')} onClick={()=>{setSelectedBranch(b.id);setTab('branches')}}><Store size={14}/><span>{b.name}</span><i className={b.status==='مفتوح'?'on':'off'}/></button>)}
    </div>)}
    <div className="rb-tree-foot">المستويات: المنصة ← المطعم ← الفرع</div>
   </aside>
   <section className="rb-main">
    <div className="panel rb-detail">
     <div className="rb-detail-top"><div className="rb-avatar"><Building2 size={21}/></div><div className="rb-detail-name"><span className="journal-overline">{selected.code}</span><h3>{selected.name}</h3><p>{selected.category} · {selected.phone||'لا يوجد رقم هاتف'}</p></div><span className={'rb-status '+(selected.status==='نشط'?'on':'off')}>{selected.status}</span></div>
     <div className="rb-tabs"><button className={tab==='overview'?'active':''} onClick={()=>setTab('overview')}><Building2 size={14}/> نظرة عامة</button><button className={tab==='branches'?'active':''} onClick={()=>setTab('branches')}><Store size={14}/> الفروع ({branches.filter(b=>b.restaurantId===selectedId).length})</button><button className={tab==='settings'?'active':''} onClick={()=>setTab('settings')}><Settings2 size={14}/> الإعدادات</button></div>
     {tab==='overview'&&<div className="rb-overview"><div className="rb-info-grid"><div><small>رقم التواصل</small><strong>{selected.phone||'—'}</strong></div><div><small>البريد الإلكتروني</small><strong>{selected.email||'—'}</strong></div><div><small>نوع النشاط</small><strong>{selected.category}</strong></div><div><small>عدد الفروع</small><strong>{branches.filter(b=>b.restaurantId===selectedId).length} فروع</strong></div></div><div className="rb-section-title"><div><h4>الفروع التابعة</h4><p>الفروع التي تعمل تحت هذا المطعم</p></div><button className="btn btn-light" onClick={()=>setTab('branches')}>عرض الفروع <ChevronLeft size={14}/></button></div><div className="rb-branch-cards">{branches.filter(b=>b.restaurantId===selectedId).map(b=><button key={b.id} className="rb-branch-card" onClick={()=>{setSelectedBranch(b.id);setTab('branches')}}><span><Store size={16}/></span><strong>{b.name}</strong><small><MapPin size={12}/>{b.city}</small><em className={b.status==='مفتوح'?'on':'off'}>{b.status}</em></button>)}</div></div>}
     {tab==='branches'&&<div className="rb-branches"><div className="rb-section-title"><div><h4>فروع {selected.name}</h4><p>بيانات الاتصال والموقع وحالة التشغيل وساعات العمل</p></div><button className="btn btn-primary" onClick={()=>setModal('branch')}><Plus size={14}/> إضافة فرع</button></div>
      <div className="rb-branch-list">{visibleBranches.length?visibleBranches.map(b=><div className="rb-branch-row" key={b.id}><div className="rb-branch-icon"><Store size={17}/></div><div className="rb-branch-meta"><strong>{b.name}</strong><small>{b.code} · {b.manager}</small><span><MapPin size={12}/>{b.address||b.city}</span></div><div className="rb-branch-contact"><span><Phone size={12}/>{b.phone||'—'}</span><span><Clock3 size={12}/>{b.hours}</span></div><span className={'rb-status '+(b.status==='مفتوح'?'on':'off')}>{b.status}</span><button className="rb-toggle" onClick={()=>toggleBranch(b.id)}>{b.status==='مفتوح'?'إيقاف الفرع':'تفعيل الفرع'}</button></div>):<div className="rb-empty">لا توجد فروع مطابقة لبحثك.</div>}</div>
     </div>}
     {tab==='settings'&&<div className="rb-settings"><div className="rb-section-title"><div><h4>إعدادات المطعم</h4><p>القيم هنا هي الافتراضية التي ترثها الفروع ما لم يتم تخصيصها.</p></div><span className="rb-inherit">مستوى المطعم</span></div><div className="rb-settings-grid"><label>العملة الافتراضية<select value={currency} onChange={e=>setCurrency(e.target.value)}><option value="EGP">الجنيه المصري (EGP)</option><option value="SAR">الريال السعودي (SAR)</option><option value="AED">الدرهم الإماراتي (AED)</option><option value="USD">الدولار الأمريكي (USD)</option></select></label><label>المنطقة الزمنية<select value={timezone} onChange={e=>setTimezone(e.target.value)}><option value="Africa/Cairo">القاهرة (Africa/Cairo)</option><option value="Asia/Riyadh">الرياض (Asia/Riyadh)</option><option value="Asia/Dubai">دبي (Asia/Dubai)</option><option value="UTC">UTC</option></select></label><label>بداية يوم العمل<input defaultValue="04:00 ص"/></label><label>نظام ترقيم الفواتير<select defaultValue="per-branch"><option value="per-branch">مستقل لكل فرع</option><option value="shared">تسلسل موحد للمطعم</option></select></label></div><div className="rb-inheritance"><div><Globe2 size={16}/><span><strong>إعدادات المنصة</strong><small>اللغة، العملة الافتراضية، المنطقة الزمنية العامة</small></span><em>القيم الأساسية</em></div><ChevronDown size={15}/><div><Building2 size={16}/><span><strong>إعدادات المطعم</strong><small>تخصيص العملة والمنطقة الزمنية ونظام الترقيم</small></span><em>تتجاوز إعدادات المنصة</em></div><ChevronDown size={15}/><div><Store size={16}/><span><strong>تخصيصات الفرع</strong><small>ساعات العمل، بيانات الاتصال، وإعدادات محلية عند الحاجة</small></span><em>أعلى أولوية</em></div></div><div className="rb-save-row"><span>التغييرات المعروضة محلية لهذه الجلسة فقط.</span><button className="btn btn-primary" onClick={()=>{setSaved(true);setTimeout(()=>setSaved(false),2200)}}><Save size={14}/> {saved?'تم الحفظ محليًا':'حفظ الإعدادات'}</button></div></div>}
    </div>
   </section>
  </div>
  {modal&&<div className="rb-overlay" onClick={resetModal}><div className="rb-modal" onClick={e=>e.stopPropagation()}><div className="rb-modal-head"><div><span className="journal-overline">{modal==='restaurant'?'إضافة منشأة جديدة':'إضافة فرع جديد'}</span><h3>{modal==='restaurant'?'بيانات المطعم':'بيانات الفرع'}</h3></div><button onClick={resetModal}><X size={17}/></button></div><div className="rb-form"><label className="wide">{modal==='restaurant'?'اسم المطعم':'اسم الفرع'}<input value={name} onChange={e=>setName(e.target.value)} placeholder="اكتب الاسم هنا"/></label>{modal==='restaurant'?<><label>نوع النشاط<select value={category} onChange={e=>setCategory(e.target.value)}><option>مطعم</option><option>كافيه</option><option>مطعم وكافيه</option><option>مخبز</option><option>نشاط آخر</option></select></label><label>العملة<select value={currency} onChange={e=>setCurrency(e.target.value)}><option value="EGP">EGP</option><option value="SAR">SAR</option><option value="AED">AED</option><option value="USD">USD</option></select></label><label className="wide">رقم التواصل<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01xxxxxxxxx"/></label></>:<><label>المدينة<input value={city} onChange={e=>setCity(e.target.value)}/></label><label>رقم التواصل<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01xxxxxxxxx"/></label><label className="wide">العنوان<input value={address} onChange={e=>setAddress(e.target.value)} placeholder="عنوان الفرع بالتفصيل"/></label><label className="wide">ساعات العمل<input value={hours} onChange={e=>setHours(e.target.value)}/></label></>}</div><div className="rb-modal-actions"><button className="btn btn-secondary" onClick={resetModal}>إلغاء</button><button className="btn btn-primary" onClick={saveRecord} disabled={!name.trim()}><Plus size={14}/> إنشاء {modal==='restaurant'?'المطعم':'الفرع'}</button></div></div></div>}
 </div>;
}
