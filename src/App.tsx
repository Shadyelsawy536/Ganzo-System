import { useMemo, useState } from 'react';
import JournalPage from './JournalPage';
import ChartAccountsPage from './ChartAccountsPage';
import TrialBalancePage from './TrialBalancePage';
import SalesPage from './SalesPage';
import PurchasesPage from './PurchasesPage';
import InventoryPage from './InventoryPage';
import RecipesPage from './RecipesPage';
import CostProfitabilityPage from './CostProfitabilityPage';
import SuppliersPage from './SuppliersPage';
import EmployeesPage from './EmployeesPage';
import ReportsPage from './ReportsPage';
import CashBankPage from './CashBankPage';
import CustomersPage from './CustomersPage';
import GeneralLedgerPage from './GeneralLedgerPage';
import FinancialStatementsPage from './FinancialStatementsPage';
import FixedAssetsPage from './FixedAssetsPage';
import BudgetsPage from './BudgetsPage';
import WastePage from './WastePage';
import SupplierPricePage from './SupplierPricePage';
import LaborCostPage from './LaborCostPage';
import UsersRolesPage from './UsersRolesPage';
import RestaurantBranchesPage from './RestaurantBranchesPage';
import AuditLogPage from './AuditLogPage';
import NotificationsPage from './NotificationsPage';
import DataToolsPage from './DataToolsPage';
import {
  Activity, ArrowDownLeft, ArrowLeft, ArrowUpLeft, Bell, BookOpen,
  Boxes, BriefcaseBusiness, Building2, CalendarDays, ChevronDown,
  ChevronLeft, ChevronRight, CircleHelp, ClipboardList, ClipboardCheck, BellRing, FileSpreadsheet, CreditCard,
  FileBarChart, FileText, Filter, Gauge, LayoutDashboard, LifeBuoy,
  Menu, MoreHorizontal, Package, Plus, Search, Settings2, ShoppingCart,
  Store, Target, Trash2, TrendingDown, TrendingUp, Users, Wallet, X, Scale, ChartNoAxesCombined, ShieldCheck
} from 'lucide-react';

type NavItem = { label: string; icon: typeof LayoutDashboard; group: string };
const navItems: NavItem[] = [
  { label: 'نظرة عامة', icon: LayoutDashboard, group: 'الرئيسية' },
  { label: 'اليومية', icon: BookOpen, group: 'الحسابات والمالية' },
  { label: 'دليل الحسابات', icon: ClipboardList, group: 'الحسابات والمالية' },
  { label: 'ميزان المراجعة', icon: FileBarChart, group: 'الحسابات والمالية' },
  { label: 'دفتر الأستاذ العام', icon: BookOpen, group: 'الحسابات والمالية' },
  { label: 'القوائم المالية', icon: FileBarChart, group: 'الحسابات والمالية' },
  { label: 'الأصول الثابتة', icon: Building2, group: 'الحسابات والمالية' },
  { label: 'الموازنات والتخطيط', icon: Target, group: 'الحسابات والمالية' },
  { label: 'الخزائن والبنوك', icon: Wallet, group: 'الحسابات والمالية' },
  { label: 'العملاء والمستحقات', icon: Users, group: 'الإدارة' },
  { label: 'المبيعات', icon: TrendingUp, group: 'التشغيل' },
  { label: 'المشتريات', icon: ShoppingCart, group: 'التشغيل' },
  { label: 'المخزون والجرد', icon: Boxes, group: 'التشغيل' },
  { label: 'الهالك والصلاحية', icon: Trash2, group: 'التشغيل' },
  { label: 'الوصفات والتصنيع', icon: Package, group: 'التشغيل' },
  { label: 'التكلفة والربحية', icon: Activity, group: 'التحليل والتقارير' },
  { label: 'الموردون', icon: BriefcaseBusiness, group: 'الإدارة' },
  { label: 'مقارنة أسعار الموردين', icon: Scale, group: 'التشغيل' },
  { label: 'تحليل تكلفة العمالة', icon: ChartNoAxesCombined, group: 'التحليل والتقارير' },
  { label: 'الموظفون والمرتبات', icon: Users, group: 'الإدارة' },
  { label: 'المستخدمون والصلاحيات', icon: ShieldCheck, group: 'الإدارة' },
  { label: 'إدارة المطاعم والفروع', icon: Building2, group: 'الإدارة' },
  { label: 'سجل المراجعة', icon: ClipboardCheck, group: 'الإدارة' },
  { label: 'الإشعارات والموافقات', icon: BellRing, group: 'الإدارة' },
  { label: 'استيراد وتصدير ونسخ احتياطي', icon: FileSpreadsheet, group: 'الإدارة' },
  { label: 'التقارير', icon: FileText, group: 'التحليل والتقارير' },
];

const money = (n: number) => new Intl.NumberFormat('ar-EG', { maximumFractionDigits: 0 }).format(n) + ' ج.م';

function App() {
  const [active, setActive] = useState('نظرة عامة');
  const [restaurant, setRestaurant] = useState('كل المطاعم');
  const [branch, setBranch] = useState('كل الفروع');
  const [restaurantOpen, setRestaurantOpen] = useState(false);
  const [branchOpen, setBranchOpen] = useState(false);
  const [mobileNav, setMobileNav] = useState(false);
  const [period, setPeriod] = useState('هذا الأسبوع');
  const [search, setSearch] = useState('');
  const [noticeOpen, setNoticeOpen] = useState(false);

  const filteredNav = useMemo(() => navItems.filter(n => n.label.includes(search.trim())), [search]);
  const groups = ['الرئيسية', 'الحسابات والمالية', 'التشغيل', 'التحليل والتقارير', 'الإدارة'];

  const selectNav = (label: string) => { setActive(label); setMobileNav(false); };

  return (
    <div className="app-shell">
      {mobileNav && <button className="mobile-scrim" aria-label="إغلاق القائمة" onClick={() => setMobileNav(false)} />}
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand-row">
          <div className="brand-mark">G<span>.</span></div>
          <div className="brand-copy"><strong>GANZO</strong><small>Restaurant OS</small></div>
          <button className="icon-btn sidebar-close" onClick={() => setMobileNav(false)} aria-label="إغلاق"><X size={18}/></button>
        </div>

        <div className="workspace-label">مساحة العمل</div>
        <div className="switcher-wrap">
          <button className={`workspace-switcher ${restaurantOpen ? 'switcher-active' : ''}`} onClick={() => {setRestaurantOpen(!restaurantOpen); setBranchOpen(false);}}>
            <span className="switcher-icon"><Building2 size={17}/></span>
            <span className="switcher-text"><small>المؤسسة الحالية</small><strong>{restaurant}</strong></span>
            <ChevronDown size={16} className="muted-icon"/>
          </button>
          {restaurantOpen && <div className="switcher-menu">
            {['كل المطاعم', 'مطعم تجريبي 01', 'مطعم تجريبي 02'].map(item => <button key={item} onClick={() => {setRestaurant(item);setRestaurantOpen(false);setBranch('كل الفروع');}}>{item}{restaurant === item && <span className="selected-dot"/>}</button>)}
            <div className="menu-foot">اختيار المطعم يغيّر نطاق البيانات المعروضة</div>
          </div>}
        </div>
        <div className="switcher-wrap branch-wrap">
          <button className="branch-switcher" onClick={() => {setBranchOpen(!branchOpen);setRestaurantOpen(false);}}>
            <Store size={15}/><span>{branch}</span><ChevronDown size={14}/>
          </button>
          {branchOpen && <div className="switcher-menu branch-menu">
            {['كل الفروع', 'الفرع الرئيسي', 'فرع المعادي', 'فرع التجمع'].map(item => <button key={item} onClick={() => {setBranch(item);setBranchOpen(false);}}>{item}{branch === item && <span className="selected-dot"/>}</button>)}
          </div>}
        </div>

        <div className="nav-search"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="ابحث في القائمة..." /><kbd>⌘ K</kbd></div>
        <nav className="main-nav">
          {groups.map(group => {
            const items = (search ? filteredNav : navItems).filter(n => n.group === group);
            if (!items.length) return null;
            return <div className="nav-group" key={group}>
              <div className="nav-group-title">{group}</div>
              {items.map(item => {
                const Icon = item.icon;
                return <button key={item.label} className={`nav-link ${active === item.label ? 'nav-link-active' : ''}`} onClick={() => selectNav(item.label)}>
                  <Icon size={17}/><span>{item.label}</span>{active === item.label && <span className="active-rail"/>}
                </button>;
              })}
            </div>;
          })}
          {search && filteredNav.length === 0 && <div className="empty-search">لا توجد نتائج مطابقة</div>}
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-link" onClick={() => selectNav('الإعدادات')}><Settings2 size={17}/><span>الإعدادات</span></button>
          <button className="nav-link" onClick={() => selectNav('المساعدة والدعم')}><LifeBuoy size={17}/><span>المساعدة والدعم</span></button>
          <div className="profile-card">
            <div className="avatar">م</div>
            <div className="profile-info"><strong>مدير النظام</strong><small>مدير المؤسسة</small></div>
            <MoreHorizontal size={19} className="profile-more"/>
          </div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-start">
            <button className="icon-btn mobile-menu" onClick={() => setMobileNav(true)} aria-label="فتح القائمة"><Menu size={20}/></button>
            <div className="breadcrumbs"><span>Ganzo</span><ChevronLeft size={14}/><strong>{active}</strong></div>
          </div>
          <div className="topbar-actions">
            <div className="global-search"><Search size={16}/><input placeholder="ابحث عن فاتورة، صنف، مورد..." /><span>⌘ K</span></div>
            <button className="icon-btn notification-btn" onClick={() => setNoticeOpen(!noticeOpen)} aria-label="الإشعارات"><Bell size={18}/><i/></button>
            {noticeOpen && <div className="notice-popover"><strong>الإشعارات</strong><p>لا توجد إشعارات جديدة.</p></div>}
            <div className="top-avatar">م</div>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <div className="eyebrow"><span className="live-dot"/> مساحة الإدارة <span className="eyebrow-sep">/</span> {restaurant} <span className="eyebrow-sep">/</span> {branch}</div>
              <h1>{active}</h1>
              <p>تابع أداء مطاعمك وحركة التشغيل والنتائج المالية من مكان واحد.</p>
            </div>
            <div className="heading-actions">
              <button className="btn btn-secondary"><CalendarDays size={16}/><span>10 ديسمبر 2026</span><ChevronDown size={14}/></button>
              {active !== 'المبيعات' && <button className="btn btn-primary" onClick={() => selectNav('اليومية')}><Plus size={17}/> قيد يومية جديد</button>}
            </div>
          </div>

          {active === 'اليومية' ? <JournalPage /> : active === 'دليل الحسابات' ? <ChartAccountsPage /> : active === 'ميزان المراجعة' ? <TrialBalancePage /> : active === 'دفتر الأستاذ العام' ? <GeneralLedgerPage /> : active === 'القوائم المالية' ? <FinancialStatementsPage /> : active === 'الأصول الثابتة' ? <FixedAssetsPage /> : active === 'الموازنات والتخطيط' ? <BudgetsPage /> : active === 'الخزائن والبنوك' ? <CashBankPage /> : active === 'العملاء والمستحقات' ? <CustomersPage /> : active === 'المبيعات' ? <SalesPage /> : active === 'المشتريات' ? <PurchasesPage /> : active === 'المخزون والجرد' ? <InventoryPage /> : active === 'الهالك والصلاحية' ? <WastePage /> : active === 'مقارنة أسعار الموردين' ? <SupplierPricePage /> : active === 'تحليل تكلفة العمالة' ? <LaborCostPage /> : active === 'الوصفات والتصنيع' ? <RecipesPage /> : active === 'التكلفة والربحية' ? <CostProfitabilityPage /> : active === 'الموردون' ? <SuppliersPage /> : active === 'الموظفون والمرتبات' ? <EmployeesPage /> : active === 'المستخدمون والصلاحيات' ? <UsersRolesPage /> : active === 'إدارة المطاعم والفروع' ? <RestaurantBranchesPage /> : active === 'سجل المراجعة' ? <AuditLogPage /> : active === 'الإشعارات والموافقات' ? <NotificationsPage /> : active === 'استيراد وتصدير ونسخ احتياطي' ? <DataToolsPage /> : active === 'التقارير' ? <ReportsPage /> : <>
          <div className="notice-banner">
            <div className="banner-icon"><Gauge size={18}/></div>
            <div><strong>نظرة عامة على أعمالك</strong><span>الأرقام والعمليات المعروضة حاليًا بيانات تجريبية لتصميم الواجهة.</span></div>
            <button onClick={() => selectNav('التقارير')}>عرض التقارير <ArrowLeft size={15}/></button>
          </div>

          <section className="section-block">
            <div className="section-head">
              <div><h2>ملخص الأداء</h2><p>مؤشرات سريعة عن النشاط المالي والتشغيلي</p></div>
              <div className="period-tabs">{['اليوم','هذا الأسبوع','هذا الشهر'].map(p => <button key={p} className={period === p ? 'period-active' : ''} onClick={() => setPeriod(p)}>{p}</button>)}</div>
            </div>
            <div className="kpi-grid">
              <Kpi title="إجمالي المبيعات" value={money(128450)} change="+12.8%" positive icon={Wallet} tone="mint" foot="مقارنة بالفترة السابقة"/>
              <Kpi title="صافي الربح" value={money(32480)} change="+8.2%" positive icon={TrendingUp} tone="blue" foot="بعد خصم المصروفات"/>
              <Kpi title="المشتريات" value={money(42600)} change="-3.4%" positive icon={ShoppingCart} tone="amber" foot="إجمالي فواتير الشراء"/>
              <Kpi title="المصروفات" value={money(18420)} change="+2.1%" positive={false} icon={CreditCard} tone="rose" foot="المصروفات المسجلة"/>
            </div>
          </section>

          <section className="dashboard-grid">
            <div className="panel sales-panel">
              <div className="panel-head">
                <div><h3>حركة المبيعات</h3><p>مقارنة الإيرادات خلال آخر 7 أيام</p></div>
                <button className="more-btn"><MoreHorizontal size={19}/></button>
              </div>
              <div className="chart-summary"><strong>{money(128450)}</strong><span className="trend-up"><TrendingUp size={14}/> 12.8%</span><small>إجمالي الفترة</small></div>
              <div className="chart">
                <div className="chart-y-labels"><span>40k</span><span>30k</span><span>20k</span><span>10k</span><span>0</span></div>
                <div className="chart-plot">
                  <div className="grid-lines"><i/><i/><i/><i/><i/></div>
                  <div className="bars">{[42,64,52,78,60,92,72].map((h,i)=><div className="bar-col" key={i}><div className={`bar ${i===5?'bar-highlight':''}`} style={{height:`${h}%`}}/><span>{['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][i]}</span></div>)}</div>
                </div>
              </div>
              <div className="chart-legend"><span><i className="legend-dot"/> المبيعات</span><span className="chart-caption">آخر تحديث: منذ دقائق</span></div>
            </div>

            <div className="panel breakdown-panel">
              <div className="panel-head"><div><h3>توزيع المصروفات</h3><p>حسب التصنيف خلال الفترة</p></div><button className="more-btn"><MoreHorizontal size={19}/></button></div>
              <div className="donut-wrap"><div className="donut"><div className="donut-center"><strong>18.4k</strong><small>إجمالي المصروفات</small></div></div></div>
              <div className="breakdown-list">
                <Breakdown color="var(--teal)" label="رواتب وأجور" value="42%" amount="7,736 ج.م"/>
                <Breakdown color="var(--blue)" label="إيجارات ومرافق" value="28%" amount="5,158 ج.م"/>
                <Breakdown color="var(--orange)" label="تشغيل وصيانة" value="18%" amount="3,316 ج.م"/>
                <Breakdown color="var(--purple)" label="أخرى" value="12%" amount="2,210 ج.م"/>
              </div>
            </div>
          </section>

          <section className="panel activity-panel">
            <div className="panel-head activity-head">
              <div><h3>آخر الحركات</h3><p>أحدث العمليات المسجلة عبر المطاعم والفروع</p></div>
              <button className="btn btn-light" onClick={() => selectNav('اليومية')}>عرض كل الحركات <ArrowLeft size={15}/></button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>العملية</th><th>المطعم / الفرع</th><th>التصنيف</th><th>التاريخ</th><th>المبلغ</th><th>الحالة</th><th/></tr></thead>
                <tbody>
                  <ActivityRow icon={ArrowDownLeft} title="مبيعات فترة صباحية" sub="قيد يومية #JE-0248" place="مطعم تجريبي 01" branch="الفرع الرئيسي" type="إيراد" date="10 ديسمبر، 02:30 م" amount="+ 8,450 ج.م" status="مرحل" positive/>
                  <ActivityRow icon={ShoppingCart} title="فاتورة مشتريات خضروات" sub="فاتورة #PUR-0182" place="مطعم تجريبي 02" branch="فرع المعادي" type="مشتريات" date="10 ديسمبر، 01:15 م" amount="− 2,340 ج.م" status="مراجعة" />
                  <ActivityRow icon={ArrowUpLeft} title="مصروف صيانة معدات" sub="سند صرف #EXP-0091" place="مطعم تجريبي 01" branch="فرع التجمع" type="مصروف" date="10 ديسمبر، 11:40 ص" amount="− 1,200 ج.م" status="مرحل"/>
                  <ActivityRow icon={Wallet} title="تحصيل من عميل" sub="سند قبض #REC-0065" place="مطعم تجريبي 02" branch="الفرع الرئيسي" type="تحصيل" date="09 ديسمبر، 08:20 م" amount="+ 3,600 ج.م" status="مرحل" positive/>
                </tbody>
              </table>
            </div>
            <div className="table-footer"><span>عرض 4 من 24 حركة</span><div><button aria-label="السابق"><ChevronRight size={16}/></button><button className="page-number">1</button><button>2</button><button>3</button><button aria-label="التالي"><ChevronLeft size={16}/></button></div></div>
          </section>

          <footer className="page-footer"><span>© 2026 Ganzo. جميع الحقوق محفوظة.</span><span><CircleHelp size={14}/> مركز المساعدة <span className="footer-dot">•</span> الإصدار التجريبي 0.1</span></footer>
          </>}

        </div>
      </main>
    </div>
  );
}

function Kpi({title,value,change,positive,icon:Icon,tone,foot}:{title:string;value:string;change:string;positive:boolean;icon:any;tone:string;foot:string}) {
  return <div className="kpi-card"><div className="kpi-top"><span>{title}</span><div className={`kpi-icon ${tone}`}><Icon size={18}/></div></div><div className="kpi-value">{value}</div><div className="kpi-bottom"><span className={positive?'change-positive':'change-negative'}>{positive?<TrendingUp size={13}/>:<TrendingDown size={13}/>} {change}</span><small>{foot}</small></div></div>;
}
function Breakdown({color,label,value,amount}:{color:string;label:string;value:string;amount:string}) {
  return <div className="breakdown-row"><span className="breakdown-name"><i style={{background:color}}/>{label}</span><strong>{amount}</strong><span className="breakdown-percent">{value}</span></div>;
}
function ActivityRow({icon:Icon,title,sub,place,branch,type,date,amount,status,positive}:{icon:any;title:string;sub:string;place:string;branch:string;type:string;date:string;amount:string;status:string;positive?:boolean}) {
  return <tr><td><div className="activity-title"><span className="activity-icon"><Icon size={16}/></span><span><strong>{title}</strong><small>{sub}</small></span></div></td><td><strong className="place-name">{place}</strong><small className="branch-name">{branch}</small></td><td><span className="type-pill">{type}</span></td><td className="date-cell">{date}</td><td className={positive?'amount-positive':'amount-negative'}>{amount}</td><td><span className={`status-pill ${status==='مرحل'?'status-done':'status-pending'}`}><i/>{status}</span></td><td><button className="row-more"><MoreHorizontal size={17}/></button></td></tr>;
}

export default App;