import { useMemo, useState } from 'react';
import { AlertTriangle, BookOpen, ChefHat, Clock3, Download, Eye, Factory, Layers3, Package, Plus, Search, Sparkles, X } from 'lucide-react';

type Ingredient = { name: string; quantity: number; unit: string; unitCost: number; kind?: 'خامة' | 'وصفة فرعية' | 'تغليف' };
type Recipe = {
  id: string; name: string; category: string; status: 'نشطة' | 'مسودة' | 'موقوفة';
  ingredients: Ingredient[]; prepLoss: number; cookLoss: number; yieldQty: number;
  yieldUnit: string; portionSize: number; portionUnit: string; packaging: number;
  sellingPrice: number; instructions: string; updated: string;
};
type Batch = { id: string; recipeId: string; recipeName: string; quantity: number; output: number; branch: string; date: string; status: string };

const seedRecipes: Recipe[] = [
  { id:'RCP-0018', name:'برجر كلاسيك', category:'وجبات رئيسية', status:'نشطة', ingredients:[
    {name:'لحم برجر',quantity:0.15,unit:'كجم',unitCost:320},{name:'خبز برجر',quantity:1,unit:'قطعة',unitCost:8},{name:'جبنة شيدر',quantity:0.02,unit:'كجم',unitCost:280},{name:'صوص خاص',quantity:0.025,unit:'لتر',unitCost:120},{name:'خس وطماطم',quantity:0.04,unit:'كجم',unitCost:35}
  ],prepLoss:2,cookLoss:8,yieldQty:1,yieldUnit:'وجبة',portionSize:1,portionUnit:'وجبة',packaging:4,sellingPrice:145,instructions:'تجهيز الخبز وتحميصه، تسوية قطعة اللحم، إضافة الجبنة ثم تجميع الساندوتش مع الخضار والصوص.',updated:'10 ديسمبر 2026'},
  { id:'RCP-0017', name:'باستا ألفريدو', category:'وجبات رئيسية', status:'نشطة', ingredients:[
    {name:'مكرونة بينا',quantity:0.18,unit:'كجم',unitCost:75},{name:'كريمة طهي',quantity:0.12,unit:'لتر',unitCost:155},{name:'صدور فراخ',quantity:0.12,unit:'كجم',unitCost:185},{name:'موتزاريلا',quantity:0.025,unit:'كجم',unitCost:210},{name:'زبدة',quantity:0.015,unit:'كجم',unitCost:240}
  ],prepLoss:1,cookLoss:5,yieldQty:1,yieldUnit:'طبق',portionSize:1,portionUnit:'طبق',packaging:3,sellingPrice:175,instructions:'سلق المكرونة، تسوية الفراخ، تحضير صوص الكريمة وإضافة الجبن ثم التقليب والتقديم.',updated:'09 ديسمبر 2026'},
  { id:'RCP-0016', name:'آيس لاتيه', category:'مشروبات', status:'نشطة', ingredients:[
    {name:'بن اسبريسو',quantity:0.018,unit:'كجم',unitCost:390},{name:'لبن',quantity:0.22,unit:'لتر',unitCost:42},{name:'ثلج',quantity:0.12,unit:'كجم',unitCost:4},{name:'كوب 12 أونز',quantity:1,unit:'قطعة',unitCost:3.5}
  ],prepLoss:0,cookLoss:0,yieldQty:1,yieldUnit:'كوب',portionSize:1,portionUnit:'كوب',packaging:0,sellingPrice:85,instructions:'استخلاص جرعة الإسبريسو، إضافة اللبن والثلج في الكوب والتقليب.',updated:'08 ديسمبر 2026'},
  { id:'RCP-0015', name:'صوص الرانش', category:'صوصات', status:'مسودة', ingredients:[
    {name:'مايونيز',quantity:0.5,unit:'كجم',unitCost:110},{name:'زبادي',quantity:0.25,unit:'كجم',unitCost:55},{name:'أعشاب وتوابل',quantity:0.03,unit:'كجم',unitCost:180}
  ],prepLoss:1,cookLoss:0,yieldQty:0.75,yieldUnit:'كجم',portionSize:0.03,portionUnit:'كجم',packaging:0,sellingPrice:0,instructions:'خلط المكونات حتى الوصول لقوام متجانس، ثم الحفظ في عبوة محكمة.',updated:'07 ديسمبر 2026'}
];

const money = (n:number) => new Intl.NumberFormat('ar-EG',{maximumFractionDigits:2}).format(n) + ' ج.م';
const costOf = (r:Recipe) => r.ingredients.reduce((sum,i)=>sum+i.quantity*i.unitCost,0);
const portionCost = (r:Recipe) => {
  const netYield = r.yieldQty * (1-r.prepLoss/100) * (1-r.cookLoss/100);
  const portions = netYield / Math.max(r.portionSize,0.0001);
  return (costOf(r) + r.packaging) / Math.max(portions,0.0001);
};

export default function RecipesPage() {
  const [recipes,setRecipes] = useState<Recipe[]>(seedRecipes);
  const [batches,setBatches] = useState<Batch[]>([
    {id:'MFG-0042',recipeId:'RCP-0015',recipeName:'صوص الرانش',quantity:3,output:2.22,branch:'الفرع الرئيسي',date:'10 ديسمبر 2026',status:'مكتمل'},
    {id:'MFG-0041',recipeId:'RCP-0016',recipeName:'آيس لاتيه',quantity:24,output:24,branch:'فرع المعادي',date:'09 ديسمبر 2026',status:'مكتمل'}
  ]);
  const [tab,setTab] = useState<'recipes'|'production'>('recipes');
  const [search,setSearch] = useState('');
  const [category,setCategory] = useState('كل الفئات');
  const [status,setStatus] = useState('كل الحالات');
  const [selected,setSelected] = useState<Recipe|null>(null);
  const [modal,setModal] = useState<'recipe'|'batch'|null>(null);
  const [draft,setDraft] = useState({name:'',category:'وجبات رئيسية',yieldQty:'1',yieldUnit:'وجبة',portionSize:'1',portionUnit:'وجبة',prepLoss:'0',cookLoss:'0',packaging:'0',sellingPrice:'0',instructions:''});
  const [ingredients,setIngredients] = useState<Ingredient[]>([{name:'',quantity:1,unit:'كجم',unitCost:0}]);
  const [batchDraft,setBatchDraft] = useState({recipeId:'RCP-0018',quantity:'1',branch:'الفرع الرئيسي'});
  const [toast,setToast] = useState('');

  const filtered = useMemo(()=>recipes.filter(r=>
    (r.name.toLowerCase().includes(search.toLowerCase()) || r.id.toLowerCase().includes(search.toLowerCase())) &&
    (category==='كل الفئات'||r.category===category) && (status==='كل الحالات'||r.status===status)
  ),[recipes,search,category,status]);
  const activeRecipes = recipes.filter(r=>r.status==='نشطة').length;
  const averageCost = recipes.length ? recipes.reduce((sum,r)=>sum+portionCost(r),0)/recipes.length : 0;
  const categories = ['كل الفئات',...Array.from(new Set(recipes.map(r=>r.category)))];
  const selectedBatchRecipe = recipes.find(r=>r.id===batchDraft.recipeId) ?? recipes[0];

  const closeModal = () => {setModal(null);setDraft({name:'',category:'وجبات رئيسية',yieldQty:'1',yieldUnit:'وجبة',portionSize:'1',portionUnit:'وجبة',prepLoss:'0',cookLoss:'0',packaging:'0',sellingPrice:'0',instructions:''});setIngredients([{name:'',quantity:1,unit:'كجم',unitCost:0}]);};
  const saveRecipe = () => {
    if(!draft.name.trim() || !ingredients.some(i=>i.name.trim())) return;
    const next:Recipe={id:`RCP-${String(19+recipes.length-4).padStart(4,'0')}`,name:draft.name.trim(),category:draft.category,status:'مسودة',ingredients:ingredients.filter(i=>i.name.trim()),prepLoss:Number(draft.prepLoss)||0,cookLoss:Number(draft.cookLoss)||0,yieldQty:Number(draft.yieldQty)||1,yieldUnit:draft.yieldUnit,portionSize:Number(draft.portionSize)||1,portionUnit:draft.portionUnit,packaging:Number(draft.packaging)||0,sellingPrice:Number(draft.sellingPrice)||0,instructions:draft.instructions,updated:'10 ديسمبر 2026'};
    setRecipes(current=>[next,...current]);closeModal();setToast('تمت إضافة الوصفة كمسودة محلية');
  };
  const addBatch = () => {
    if(!selectedBatchRecipe) return;
    const qty=Math.max(1,Number(batchDraft.quantity)||1);
    const next:Batch={id:`MFG-${String(43+batches.length-2).padStart(4,'0')}`,recipeId:selectedBatchRecipe.id,recipeName:selectedBatchRecipe.name,quantity:qty,output:qty*selectedBatchRecipe.yieldQty*(1-selectedBatchRecipe.prepLoss/100)*(1-selectedBatchRecipe.cookLoss/100),branch:batchDraft.branch,date:'10 ديسمبر 2026',status:'مسودة'};
    setBatches(current=>[next,...current]);setModal(null);setTab('production');setToast('تم تسجيل أمر تصنيع تجريبي محلي');
  };
  const exportRecipes = () => {
    const rows=[['كود الوصفة','اسم المنتج','الفئة','الحالة','تكلفة الوصفة','تكلفة الحصة','سعر البيع'],...filtered.map(r=>[r.id,r.name,r.category,r.status,costOf(r).toFixed(2),portionCost(r).toFixed(2),r.sellingPrice.toFixed(2)])];
    const csv='\uFEFF'+rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const link=document.createElement('a');link.href=url;link.download='ganzo-recipes.csv';link.click();URL.revokeObjectURL(url);
  };

  return <div className="recipes-page">
    <div className="recipes-intro">
      <div><div className="eyebrow">إدارة التشغيل والتكلفة</div><h2>الوصفات والتصنيع</h2><p>إدارة مكونات المنتجات، حساب تكلفة الحصة، ومتابعة أوامر التحضير والتصنيع.</p></div>
      <div className="recipes-actions">
        {tab==='recipes' ? <><button className="btn btn-light" onClick={exportRecipes}><Download size={15}/> تصدير الوصفات</button><button className="btn btn-primary" onClick={()=>setModal('recipe')}><Plus size={16}/> وصفة جديدة</button></> : <button className="btn btn-primary" onClick={()=>setModal('batch')}><Plus size={16}/> أمر تصنيع جديد</button>}
      </div>
    </div>
    <div className="recipes-demo-note"><Sparkles size={16}/><div><strong>واجهة تجريبية</strong><span> التغييرات وأوامر التصنيع محفوظة محليًا داخل الصفحة فقط، ولا يتم صرف خامات أو ترحيل قيود فعلية.</span></div></div>
    <div className="recipes-kpis">
      <div className="recipes-kpi"><span>إجمالي الوصفات</span><strong>{recipes.length}</strong><small><BookOpen size={13}/> كل الوصفات المسجلة</small></div>
      <div className="recipes-kpi"><span>الوصفات النشطة</span><strong>{activeRecipes}</strong><small>متاحة للاستخدام في التشغيل</small></div>
      <div className="recipes-kpi"><span>متوسط تكلفة الحصة</span><strong>{money(averageCost)}</strong><small>متوسط توضيحي للوصفات</small></div>
      <div className="recipes-kpi"><span>أوامر التصنيع</span><strong>{batches.length}</strong><small><Factory size={13}/> سجلات التصنيع التجريبية</small></div>
    </div>
    <div className="recipes-panel">
      <div className="recipes-tabs">
        <button className={tab==='recipes'?'selected':''} onClick={()=>setTab('recipes')}><BookOpen size={15}/> دليل الوصفات <span>{recipes.length}</span></button>
        <button className={tab==='production'?'selected':''} onClick={()=>setTab('production')}><Factory size={15}/> أوامر التصنيع <span>{batches.length}</span></button>
      </div>
      {tab==='recipes' ? <>
        <div className="recipes-panel-head"><div><h3>دليل الوصفات</h3><p>الوصفات وتفاصيل تكلفتها حسب المكونات والناتج.</p></div><div className="recipes-search"><Search size={15}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="ابحث باسم المنتج أو الكود..."/></div></div>
        <div className="recipes-filters">
          <label>الفئة<select value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          <label>الحالة<select value={status} onChange={e=>setStatus(e.target.value)}>{['كل الحالات','نشطة','مسودة','موقوفة'].map(s=><option key={s}>{s}</option>)}</select></label>
          <button className="recipes-clear" onClick={()=>{setSearch('');setCategory('كل الفئات');setStatus('كل الحالات');}}>إعادة ضبط</button>
        </div>
        <div className="recipes-table-wrap"><table className="recipes-table"><thead><tr><th>المنتج</th><th>الفئة</th><th>المكونات</th><th>الناتج</th><th>تكلفة الوصفة</th><th>تكلفة الحصة</th><th>سعر البيع</th><th>الحالة</th><th/></tr></thead><tbody>
          {filtered.map(r=><tr key={r.id}><td><div className="recipes-product"><span><ChefHat size={16}/></span><div><strong>{r.name}</strong><small>{r.id}</small></div></div></td><td>{r.category}</td><td>{r.ingredients.length} مكون</td><td>{r.yieldQty} {r.yieldUnit}</td><td className="recipes-number">{money(costOf(r))}</td><td className="recipes-number">{money(portionCost(r))}</td><td className="recipes-number">{r.sellingPrice?money(r.sellingPrice):'—'}</td><td><span className={`recipes-status ${r.status==='نشطة'?'active':r.status==='مسودة'?'draft':'paused'}`}>{r.status}</span></td><td><button className="recipes-view" onClick={()=>setSelected(r)} aria-label="عرض الوصفة"><Eye size={16}/></button></td></tr>)}
          {filtered.length===0&&<tr><td colSpan={9} className="recipes-empty">لا توجد وصفات مطابقة للفلاتر الحالية.</td></tr>}
        </tbody></table></div>
        <div className="recipes-foot"><span>عرض {filtered.length} من {recipes.length} وصفة</span><span>التكلفة محسوبة من أسعار الخامات التجريبية المدخلة في الوصفة.</span></div>
      </> : <>
        <div className="recipes-panel-head"><div><h3>أوامر التصنيع والتحضير</h3><p>متابعة الكميات المخططة والناتج المتوقع وموقع التنفيذ.</p></div></div>
        <div className="recipes-table-wrap"><table className="recipes-table batches-table"><thead><tr><th>رقم الأمر</th><th>الوصفة</th><th>كمية التشغيل</th><th>الناتج المتوقع</th><th>الفرع</th><th>التاريخ</th><th>الحالة</th></tr></thead><tbody>
          {batches.map(b=><tr key={b.id}><td className="recipes-code">{b.id}</td><td><strong className="recipes-batch-name">{b.recipeName}</strong><small className="recipes-subline">{b.recipeId}</small></td><td>{b.quantity}</td><td>{b.output.toFixed(2)}</td><td>{b.branch}</td><td>{b.date}</td><td><span className={`recipes-status ${b.status==='مكتمل'?'active':'draft'}`}>{b.status}</span></td></tr>)}
          {batches.length===0&&<tr><td colSpan={7} className="recipes-empty">لا توجد أوامر تصنيع مسجلة.</td></tr>}
        </tbody></table></div>
        <div className="recipes-foot"><span>إجمالي الأوامر: {batches.length}</span><span>أوامر التصنيع لا تخصم المخزون في هذه النسخة التجريبية.</span></div>
      </>}
    </div>

    {selected&&<div className="recipes-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setSelected(null);}}><div className="recipes-modal recipes-detail" role="dialog" aria-modal="true">
      <div className="recipes-modal-head"><div><small>{selected.id} · {selected.category}</small><h3>{selected.name}</h3></div><button className="recipes-close" onClick={()=>setSelected(null)}><X size={18}/></button></div>
      <div className="recipes-detail-stats"><div><span>تكلفة الوصفة</span><strong>{money(costOf(selected))}</strong></div><div><span>تكلفة الحصة</span><strong>{money(portionCost(selected))}</strong></div><div><span>سعر البيع</span><strong>{selected.sellingPrice?money(selected.sellingPrice):'غير محدد'}</strong></div></div>
      <div className="recipes-section-title"><Layers3 size={15}/> مكونات الوصفة</div>
      <div className="recipes-ingredient-table"><div className="head"><span>المكون</span><span>الكمية</span><span>تكلفة الوحدة</span><span>الإجمالي</span></div>{selected.ingredients.map((i,index)=><div className="line" key={index}><strong>{i.name}</strong><span>{i.quantity} {i.unit}</span><span>{money(i.unitCost)}</span><b>{money(i.quantity*i.unitCost)}</b></div>)}</div>
      <div className="recipes-detail-grid"><span>فاقد التحضير</span><strong>{selected.prepLoss}%</strong><span>فاقد الطبخ</span><strong>{selected.cookLoss}%</strong><span>الناتج النهائي</span><strong>{selected.yieldQty} {selected.yieldUnit}</strong><span>حجم الحصة</span><strong>{selected.portionSize} {selected.portionUnit}</strong><span>التغليف</span><strong>{money(selected.packaging)}</strong></div>
      <div className="recipes-instructions"><strong>طريقة التحضير</strong><p>{selected.instructions||'لم تتم إضافة طريقة تحضير بعد.'}</p></div>
    </div></div>}

    {modal&&<div className="recipes-overlay" onMouseDown={e=>{if(e.target===e.currentTarget)closeModal();}}><div className="recipes-modal" role="dialog" aria-modal="true">
      <div className="recipes-modal-head"><div><small>{modal==='recipe'?'إضافة وصفة جديدة':'تسجيل تشغيل جديد'}</small><h3>{modal==='recipe'?'بيانات الوصفة ومكوناتها':'أمر تصنيع / تحضير'}</h3></div><button className="recipes-close" onClick={closeModal}><X size={18}/></button></div>
      {modal==='recipe'?<>
        <div className="recipes-form-grid">
          <label className="wide">اسم المنتج<input value={draft.name} onChange={e=>setDraft({...draft,name:e.target.value})} placeholder="مثال: بيتزا مارجريتا"/></label>
          <label>الفئة<select value={draft.category} onChange={e=>setDraft({...draft,category:e.target.value})}>{['وجبات رئيسية','مقبلات','مشروبات','صوصات','حلويات','نصف مصنع'].map(x=><option key={x}>{x}</option>)}</select></label>
          <label>الناتج النهائي<input type="number" min="0.01" step="0.01" value={draft.yieldQty} onChange={e=>setDraft({...draft,yieldQty:e.target.value})}/></label>
          <label>وحدة الناتج<input value={draft.yieldUnit} onChange={e=>setDraft({...draft,yieldUnit:e.target.value})}/></label>
          <label>حجم الحصة<input type="number" min="0.01" step="0.01" value={draft.portionSize} onChange={e=>setDraft({...draft,portionSize:e.target.value})}/></label>
          <label>وحدة الحصة<input value={draft.portionUnit} onChange={e=>setDraft({...draft,portionUnit:e.target.value})}/></label>
          <label>فاقد التحضير %<input type="number" min="0" max="99" value={draft.prepLoss} onChange={e=>setDraft({...draft,prepLoss:e.target.value})}/></label>
          <label>فاقد الطبخ %<input type="number" min="0" max="99" value={draft.cookLoss} onChange={e=>setDraft({...draft,cookLoss:e.target.value})}/></label>
          <label>تكلفة التغليف<input type="number" min="0" value={draft.packaging} onChange={e=>setDraft({...draft,packaging:e.target.value})}/></label>
          <label>سعر البيع<input type="number" min="0" value={draft.sellingPrice} onChange={e=>setDraft({...draft,sellingPrice:e.target.value})}/></label>
        </div>
        <div className="recipes-section-title"><Layers3 size={15}/> المكونات والخامات</div>
        <div className="recipes-edit-ingredients">{ingredients.map((i,index)=><div className="recipes-edit-line" key={index}>
          <input placeholder="اسم المكون" value={i.name} onChange={e=>setIngredients(old=>old.map((v,n)=>n===index?{...v,name:e.target.value}:v))}/>
          <input type="number" min="0" step="0.001" placeholder="الكمية" value={i.quantity} onChange={e=>setIngredients(old=>old.map((v,n)=>n===index?{...v,quantity:Number(e.target.value)}:v))}/>
          <input placeholder="الوحدة" value={i.unit} onChange={e=>setIngredients(old=>old.map((v,n)=>n===index?{...v,unit:e.target.value}:v))}/>
          <input type="number" min="0" step="0.01" placeholder="تكلفة الوحدة" value={i.unitCost} onChange={e=>setIngredients(old=>old.map((v,n)=>n===index?{...v,unitCost:Number(e.target.value)}:v))}/>
          <button onClick={()=>setIngredients(old=>old.length>1?old.filter((_,n)=>n!==index):old)} aria-label="حذف المكون"><X size={14}/></button>
        </div>)}</div>
        <button className="recipes-add-line" onClick={()=>setIngredients(old=>[...old,{name:'',quantity:1,unit:'كجم',unitCost:0}])}><Plus size={14}/> إضافة مكون</button>
        <label className="recipes-instructions-field">طريقة التحضير<textarea value={draft.instructions} onChange={e=>setDraft({...draft,instructions:e.target.value})} rows={3} placeholder="اكتب خطوات التحضير، الفاقد، ومعايير الجودة..."/></label>
        <div className="recipes-modal-foot"><span>ستُحفظ الوصفة كمسودة محلية.</span><button className="btn btn-primary" onClick={saveRecipe}>حفظ الوصفة</button></div>
      </>:<>
        <div className="recipes-form-grid">
          <label className="wide">الوصفة<select value={batchDraft.recipeId} onChange={e=>setBatchDraft({...batchDraft,recipeId:e.target.value})}>{recipes.map(r=><option key={r.id} value={r.id}>{r.name} · {r.id}</option>)}</select></label>
          <label>عدد مرات التشغيل<input type="number" min="1" value={batchDraft.quantity} onChange={e=>setBatchDraft({...batchDraft,quantity:e.target.value})}/></label>
          <label>الفرع<select value={batchDraft.branch} onChange={e=>setBatchDraft({...batchDraft,branch:e.target.value})}>{['الفرع الرئيسي','فرع المعادي','فرع التجمع'].map(x=><option key={x}>{x}</option>)}</select></label>
        </div>
        {selectedBatchRecipe&&<div className="recipes-batch-preview"><div><span>الناتج المتوقع</span><strong>{(Math.max(1,Number(batchDraft.quantity)||1)*selectedBatchRecipe.yieldQty*(1-selectedBatchRecipe.prepLoss/100)*(1-selectedBatchRecipe.cookLoss/100)).toFixed(2)} {selectedBatchRecipe.yieldUnit}</strong></div><div><span>تكلفة التشغيل التقديرية</span><strong>{money(costOf(selectedBatchRecipe)*Math.max(1,Number(batchDraft.quantity)||1))}</strong></div></div>}
        <div className="recipes-warning"><AlertTriangle size={15}/> تسجيل الأمر تجريبي فقط؛ لا يتم خصم المكونات من المخزون أو إنشاء قيود محاسبية.</div>
        <div className="recipes-modal-foot"><span>سيُسجل الأمر بحالة مسودة.</span><button className="btn btn-primary" onClick={addBatch}>تسجيل أمر التصنيع</button></div>
      </>}
    </div></div>}
    {toast&&<div className="recipes-toast" role="status">{toast}<button onClick={()=>setToast('')}><X size={13}/></button></div>}
  </div>;
}
