/* ═══════════════════════════════════════════
   BAT Brasil — Máquinas ADM — JS Melhorado
   ═══════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════
   TRADUÇÕES
══════════════════════════════════════ */
const TR = {
  'pt-BR': {
    admin_panel:'Painel Adm.',page_title:'Gerenciamento de Máquinas',page_sub:'BAT Brasil · Sistema Administrativo',
    page_desc:'Monitore e gerencie todas as máquinas da planta industrial BAT Brasil',
    nav_main:'Principal',nav_dashboard:'Dashboard',nav_management:'Gerenciamento',
    nav_machines:'Máquinas',nav_users:'Usuários',nav_tickets:'Chamados',nav_account:'Conta',nav_profile:'Meu Perfil',nav_settings:'Configurações',
    user_name:'Admin BAT',user_role:'Administrador',
    btn_add:'Adicionar Máquina',stat_active:'Máquinas Ativas',stat_offline:'Máquinas Offline',stat_maint:'Manutenções Pendentes',
    stat_active_sub:'da frota operacional',stat_offline_sub:'Aguardando verificação técnica',stat_maint_sub:'Programadas para esta semana',
    search_ph:'Buscar por nome, setor ou ID...',filter_all:'Todos os status',filter_all_sectors:'Todos os setores',
    status_online:'Online',status_maint:'Em manutenção',status_offline:'Offline',
    table_title:'Inventário de Máquinas',
    col_id:'ID',col_name:'Nome',col_model:'Modelo',col_sector:'Setor',col_status:'Status',col_last_maint:'Última Manutenção',col_actions:'Ações',col_serial:'Nº de Série',
    showing:'Exibindo',of:'de',records:'registros',
    pag_prev:'Anterior',pag_next:'Próximo',
    modal_add:'Adicionar Máquina',modal_edit:'Editar Máquina',btn_cancel:'Cancelar',btn_save:'Salvar',
    ph_name:'Ex.: Máquina L-03',ph_model:'Ex.: MK-2000',
    toast_saved:'Máquina salva com sucesso!',toast_deleted:'Máquina removida!',
    confirm_del:'Deseja remover esta máquina?',confirm_del_sub:'Esta ação não pode ser desfeita.',confirm_del_btn:'Remover',
    view_title:'Detalhes da Máquina',
    tip_edit:'Editar',tip_view:'Visualizar',tip_del:'Excluir',
    libras_title:'Libras',libras_hint:'Intérprete ativo',
    libras_desc:'Esta é a página de Gerenciamento de Máquinas. Visualize, adicione, edite e remova máquinas do sistema.',
    theme_dark:'Escuro',theme_light:'Claro',
    field_required:'Campo obrigatório.',
    empty_title:'Nenhuma máquina encontrada',empty_desc:'Tente ajustar os filtros ou adicione uma nova máquina.',
  },
  'en': {
    admin_panel:'Admin Panel',page_title:'Machine Management',page_sub:'BAT Brasil · Administrative System',
    page_desc:'Monitor and manage all machines at the BAT Brasil industrial plant',
    nav_main:'Main',nav_dashboard:'Dashboard',nav_management:'Management',
    nav_machines:'Machines',nav_users:'Users',nav_tickets:'Tickets',nav_account:'Account',nav_profile:'My Profile',nav_settings:'Settings',
    user_name:'BAT Admin',user_role:'Administrator',
    btn_add:'Add Machine',stat_active:'Active Machines',stat_offline:'Offline Machines',stat_maint:'Pending Maintenance',
    stat_active_sub:'of operational fleet',stat_offline_sub:'Awaiting technical review',stat_maint_sub:'Scheduled for this week',
    search_ph:'Search by name, sector or ID...',filter_all:'All statuses',filter_all_sectors:'All sectors',
    status_online:'Online',status_maint:'Under maintenance',status_offline:'Offline',
    table_title:'Machine Inventory',
    col_id:'ID',col_name:'Name',col_model:'Model',col_sector:'Sector',col_status:'Status',col_last_maint:'Last Maintenance',col_actions:'Actions',col_serial:'Serial No.',
    showing:'Showing',of:'of',records:'records',
    pag_prev:'Previous',pag_next:'Next',
    modal_add:'Add Machine',modal_edit:'Edit Machine',btn_cancel:'Cancel',btn_save:'Save',
    ph_name:'e.g. Machine L-03',ph_model:'e.g. MK-2000',
    toast_saved:'Machine saved successfully!',toast_deleted:'Machine removed!',
    confirm_del:'Remove this machine?',confirm_del_sub:'This action cannot be undone.',confirm_del_btn:'Remove',
    view_title:'Machine Details',
    tip_edit:'Edit',tip_view:'View',tip_del:'Delete',
    libras_title:'Sign Language',libras_hint:'Interpreter active',
    libras_desc:'This is the Machine Management page. View, add, edit and remove machines.',
    theme_dark:'Dark',theme_light:'Light',
    field_required:'Required field.',
    empty_title:'No machines found',empty_desc:'Try adjusting the filters or add a new machine.',
  },
  'es': {
    admin_panel:'Panel Adm.',page_title:'Gestión de Máquinas',page_sub:'BAT Brasil · Sistema Administrativo',
    page_desc:'Monitoree y gestione todas las máquinas de la planta industrial BAT Brasil',
    nav_main:'Principal',nav_dashboard:'Dashboard',nav_management:'Gestión',
    nav_machines:'Máquinas',nav_users:'Usuarios',nav_tickets:'Tickets',nav_account:'Cuenta',nav_profile:'Mi Perfil',nav_settings:'Configuración',
    user_name:'Admin BAT',user_role:'Administrador',
    btn_add:'Agregar Máquina',stat_active:'Máquinas Activas',stat_offline:'Máquinas Offline',stat_maint:'Mantenimientos Pendientes',
    stat_active_sub:'de la flota operativa',stat_offline_sub:'Esperando revisión técnica',stat_maint_sub:'Programados para esta semana',
    search_ph:'Buscar por nombre, sector o ID...',filter_all:'Todos los estados',filter_all_sectors:'Todos los sectores',
    status_online:'En línea',status_maint:'En mantenimiento',status_offline:'Offline',
    table_title:'Inventario de Máquinas',
    col_id:'ID',col_name:'Nombre',col_model:'Modelo',col_sector:'Sector',col_status:'Estado',col_last_maint:'Último Mantenimiento',col_actions:'Acciones',col_serial:'N° Serie',
    showing:'Mostrando',of:'de',records:'registros',
    pag_prev:'Anterior',pag_next:'Siguiente',
    modal_add:'Agregar Máquina',modal_edit:'Editar Máquina',btn_cancel:'Cancelar',btn_save:'Guardar',
    ph_name:'Ej.: Máquina L-03',ph_model:'Ej.: MK-2000',
    toast_saved:'¡Máquina guardada con éxito!',toast_deleted:'¡Máquina eliminada!',
    confirm_del:'¿Eliminar esta máquina?',confirm_del_sub:'Esta acción no se puede deshacer.',confirm_del_btn:'Eliminar',
    view_title:'Detalles de la Máquina',
    tip_edit:'Editar',tip_view:'Ver',tip_del:'Eliminar',
    libras_title:'Lengua de Señas',libras_hint:'Intérprete activo',
    libras_desc:'Esta es la página de Gestión de Máquinas.',
    theme_dark:'Oscuro',theme_light:'Claro',
    field_required:'Campo requerido.',
    empty_title:'No se encontraron máquinas',empty_desc:'Ajuste los filtros o agregue una nueva máquina.',
  },
  'de': {
    admin_panel:'Admin-Panel',page_title:'Maschinenverwaltung',page_sub:'BAT Brasil · Verwaltungssystem',
    page_desc:'Überwachen Sie alle Maschinen im BAT Brasil Industriewerk',
    nav_main:'Hauptmenü',nav_dashboard:'Dashboard',nav_management:'Verwaltung',
    nav_machines:'Maschinen',nav_users:'Benutzer',nav_tickets:'Tickets',nav_account:'Konto',nav_profile:'Mein Profil',nav_settings:'Einstellungen',
    user_name:'BAT Admin',user_role:'Administrator',
    btn_add:'Maschine hinzufügen',stat_active:'Aktive Maschinen',stat_offline:'Offline-Maschinen',stat_maint:'Ausstehende Wartungen',
    stat_active_sub:'der Betriebsflotte',stat_offline_sub:'Warten auf technische Prüfung',stat_maint_sub:'Diese Woche geplant',
    search_ph:'Nach Name, Bereich oder ID suchen...',filter_all:'Alle Status',filter_all_sectors:'Alle Bereiche',
    status_online:'Online',status_maint:'In Wartung',status_offline:'Offline',
    table_title:'Maschinenbestand',
    col_id:'ID',col_name:'Name',col_model:'Modell',col_sector:'Bereich',col_status:'Status',col_last_maint:'Letzte Wartung',col_actions:'Aktionen',col_serial:'Seriennr.',
    showing:'Zeige',of:'von',records:'Einträgen',
    pag_prev:'Zurück',pag_next:'Weiter',
    modal_add:'Maschine hinzufügen',modal_edit:'Maschine bearbeiten',btn_cancel:'Abbrechen',btn_save:'Speichern',
    ph_name:'z.B. Maschine L-03',ph_model:'z.B. MK-2000',
    toast_saved:'Maschine erfolgreich gespeichert!',toast_deleted:'Maschine entfernt!',
    confirm_del:'Diese Maschine entfernen?',confirm_del_sub:'Diese Aktion kann nicht rückgängig gemacht werden.',confirm_del_btn:'Entfernen',
    view_title:'Maschinendetails',
    tip_edit:'Bearbeiten',tip_view:'Anzeigen',tip_del:'Löschen',
    libras_title:'Gebärdensprache',libras_hint:'Dolmetscher aktiv',
    libras_desc:'Dies ist die Maschinenverwaltungsseite.',
    theme_dark:'Dunkel',theme_light:'Hell',
    field_required:'Pflichtfeld.',
    empty_title:'Keine Maschinen gefunden',empty_desc:'Filter anpassen oder neue Maschine hinzufügen.',
  },
  'ru': {
    admin_panel:'Адм. панель',page_title:'Управление машинами',page_sub:'BAT Brasil · Административная система',
    page_desc:'Мониторинг и управление всеми машинами предприятия BAT Brasil',
    nav_main:'Главное',nav_dashboard:'Панель',nav_management:'Управление',
    nav_machines:'Машины',nav_users:'Пользователи',nav_tickets:'Заявки',nav_account:'Аккаунт',nav_profile:'Мой профиль',nav_settings:'Настройки',
    user_name:'Администратор',user_role:'Администратор',
    btn_add:'Добавить машину',stat_active:'Активные машины',stat_offline:'Машины офлайн',stat_maint:'Ожидающих ТО',
    stat_active_sub:'от рабочего парка',stat_offline_sub:'Ожидают технической проверки',stat_maint_sub:'Запланировано на эту неделю',
    search_ph:'Поиск по названию, отделу или ID...',filter_all:'Все статусы',filter_all_sectors:'Все отделы',
    status_online:'В сети',status_maint:'На обслуживании',status_offline:'Офлайн',
    table_title:'Инвентарь машин',
    col_id:'ID',col_name:'Название',col_model:'Модель',col_sector:'Отдел',col_status:'Статус',col_last_maint:'Последнее ТО',col_actions:'Действия',col_serial:'Серийный №',
    showing:'Показано',of:'из',records:'записей',
    pag_prev:'Назад',pag_next:'Далее',
    modal_add:'Добавить машину',modal_edit:'Редактировать машину',btn_cancel:'Отмена',btn_save:'Сохранить',
    ph_name:'Напр.: Машина L-03',ph_model:'Напр.: MK-2000',
    toast_saved:'Машина успешно сохранена!',toast_deleted:'Машина удалена!',
    confirm_del:'Удалить эту машину?',confirm_del_sub:'Это действие нельзя отменить.',confirm_del_btn:'Удалить',
    view_title:'Детали машины',
    tip_edit:'Редактировать',tip_view:'Просмотр',tip_del:'Удалить',
    libras_title:'Язык жестов',libras_hint:'Переводчик активен',
    libras_desc:'Это страница управления машинами.',
    theme_dark:'Тёмная',theme_light:'Светлая',
    field_required:'Обязательное поле.',
    empty_title:'Машины не найдены',empty_desc:'Измените фильтры или добавьте новую машину.',
  },
  'zh': {
    admin_panel:'管理面板',page_title:'机器管理',page_sub:'BAT Brasil · 管理系统',
    page_desc:'监控和管理BAT巴西工厂的所有机器',
    nav_main:'主菜单',nav_dashboard:'仪表板',nav_management:'管理',
    nav_machines:'机器',nav_users:'用户',nav_tickets:'工单',nav_account:'账户',nav_profile:'我的资料',nav_settings:'设置',
    user_name:'BAT管理员',user_role:'管理员',
    btn_add:'添加机器',stat_active:'活跃机器',stat_offline:'离线机器',stat_maint:'待维护',
    stat_active_sub:'运营车队占比',stat_offline_sub:'等待技术审查',stat_maint_sub:'本周计划维护',
    search_ph:'按名称、部门或ID搜索...',filter_all:'所有状态',filter_all_sectors:'所有部门',
    status_online:'在线',status_maint:'维护中',status_offline:'离线',
    table_title:'机器清单',
    col_id:'ID',col_name:'名称',col_model:'型号',col_sector:'部门',col_status:'状态',col_last_maint:'最后维护',col_actions:'操作',col_serial:'序列号',
    showing:'显示',of:'共',records:'条',
    pag_prev:'上一页',pag_next:'下一页',
    modal_add:'添加机器',modal_edit:'编辑机器',btn_cancel:'取消',btn_save:'保存',
    ph_name:'例如：机器 L-03',ph_model:'例如：MK-2000',
    toast_saved:'机器保存成功！',toast_deleted:'机器已删除！',
    confirm_del:'删除此机器？',confirm_del_sub:'此操作无法撤销。',confirm_del_btn:'删除',
    view_title:'机器详情',
    tip_edit:'编辑',tip_view:'查看',tip_del:'删除',
    libras_title:'手语无障碍',libras_hint:'翻译员已激活',
    libras_desc:'这是机器管理页面。',
    theme_dark:'深色',theme_light:'浅色',
    field_required:'必填字段。',
    empty_title:'未找到机器',empty_desc:'尝试调整筛选器或添加新机器。',
  },
};

const LANG_CODES = { 'pt-BR':'PT', 'en':'EN', 'es':'ES', 'de':'DE', 'ru':'RU', 'zh':'中文' };
let currentLang = 'pt-BR';

/* ══════════════════════════════════════
   DADOS
══════════════════════════════════════ */
let machines = [
  { id:'M-001', name:'Cigarre Line Alpha',    model:'MK-2000', sector:'Produção A',  status:'online',     last_maint:'12/04/2026', serial:'SN-00101' },
  { id:'M-002', name:'Embaladora Sigma',       model:'EP-500X', sector:'Embalagem',   status:'online',     last_maint:'28/03/2026', serial:'SN-00202' },
  { id:'M-003', name:'Esteira Logística 01',   model:'EL-100',  sector:'Logística',   status:'manutencao', last_maint:'05/05/2026', serial:'SN-00303' },
  { id:'M-004', name:'Filtro Primário Beta',   model:'FP-300',  sector:'Produção B',  status:'online',     last_maint:'20/02/2026', serial:'SN-00404' },
  { id:'M-005', name:'Prensa Hidráulica PH-7', model:'PH-750',  sector:'Manutenção',  status:'offline',    last_maint:'10/01/2026', serial:'SN-00505' },
  { id:'M-006', name:'Secador Industrial Delta',model:'SI-200', sector:'Produção A',  status:'online',     last_maint:'15/04/2026', serial:'SN-00606' },
  { id:'M-007', name:'Encaixotadora Rápida',   model:'ER-800',  sector:'Embalagem',   status:'online',     last_maint:'02/05/2026', serial:'SN-00707' },
  { id:'M-008', name:'Transportador Omega',    model:'TO-400',  sector:'Logística',   status:'manutencao', last_maint:'18/04/2026', serial:'SN-00808' },
  { id:'M-009', name:'Misturador Industrial',  model:'MI-600',  sector:'Produção B',  status:'online',     last_maint:'08/03/2026', serial:'SN-00909' },
  { id:'M-010', name:'Compressor Atlas',       model:'CA-150',  sector:'Manutenção',  status:'offline',    last_maint:'22/12/2025', serial:'SN-01010' },
  { id:'M-011', name:'Linha Blend Premium',    model:'LB-900',  sector:'Produção A',  status:'online',     last_maint:'30/04/2026', serial:'SN-01111' },
  { id:'M-012', name:'Rotuladora Flex',        model:'RF-350',  sector:'Embalagem',   status:'online',     last_maint:'14/04/2026', serial:'SN-01212' },
];

let editIdx = -1;
let currentPage = 1;
const PER_PAGE = 6;

/* ── Helper: tradução atual ── */
const t = () => TR[currentLang] || TR['pt-BR'];

/* ══════════════════════════════════════
   TEMA
══════════════════════════════════════ */
function initTheme() {
  const saved = localStorage.getItem('bat-theme') || 'light';
  document.documentElement.setAttribute('data-theme', saved);
  updateThemeUI(saved);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('bat-theme', next);
  updateThemeUI(next);
}

function updateThemeUI(theme) {
  const icon  = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  if (icon)  icon.className  = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  if (label) label.textContent = theme === 'dark' ? (t().theme_light || 'Claro') : (t().theme_dark || 'Escuro');
}

/* ══════════════════════════════════════
   IDIOMA
══════════════════════════════════════ */
function initLang() {
  const saved = localStorage.getItem('bat-lang') || 'pt-BR';
  currentLang = saved;
  const el = document.getElementById('lang-label');
  if (el) el.textContent = LANG_CODES[saved] || 'PT';
  applyTranslations();
}

function setLang(code) {
  currentLang = code;
  localStorage.setItem('bat-lang', code);
  const el = document.getElementById('lang-label');
  if (el) el.textContent = LANG_CODES[code] || code;
  document.querySelectorAll('.lang-opt').forEach((el, i) => {
    const codes = ['pt-BR','en','es','de','ru','zh'];
    el.classList.toggle('active', codes[i] === code);
  });
  closeLangMenu();
  applyTranslations();
  renderTable();
  updateThemeUI(document.documentElement.getAttribute('data-theme'));
}

function applyTranslations() {
  const d = t();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (d[key] !== undefined) el.textContent = d[key];
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const key = el.getAttribute('data-i18n-ph');
    if (d[key]) el.placeholder = d[key];
  });
}

function toggleLangMenu()  { document.getElementById('lang-menu').classList.toggle('open'); }
function closeLangMenu()   { document.getElementById('lang-menu').classList.remove('open'); }

document.addEventListener('click', e => {
  if (!e.target.closest('.lang-wrap')) closeLangMenu();
});

/* ══════════════════════════════════════
   SIDEBAR
══════════════════════════════════════ */
function toggleSidebar() {
  const open = document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('overlay').classList.toggle('active', open);
}
function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('overlay').classList.remove('active');
}

/* ══════════════════════════════════════
   LIBRAS
══════════════════════════════════════ */
function toggleLibras() { document.getElementById('libras-panel').classList.toggle('open'); }

/* ══════════════════════════════════════
   STATS — com animação de contagem
══════════════════════════════════════ */
function updateStats() {
  const online  = machines.filter(m => m.status === 'online').length;
  const offline = machines.filter(m => m.status === 'offline').length;
  const maint   = machines.filter(m => m.status === 'manutencao').length;
  animateVal('cnt-online',  online);
  animateVal('cnt-offline', offline);
  animateVal('cnt-maint',   maint);
  const badge = document.getElementById('sb-count');
  if (badge) badge.textContent = machines.length;
}

function animateVal(id, target) {
  const el = document.getElementById(id);
  if (!el) return;
  const from  = parseInt(el.textContent) || 0;
  const dur   = 650;
  const start = performance.now();
  const step  = now => {
    const p = Math.min((now - start) / dur, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(from + (target - from) * ease);
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ══════════════════════════════════════
   STATUS BADGE
══════════════════════════════════════ */
function statusBadge(status) {
  const d = t();
  const map = {
    online:     { cls: 'online',     label: d.status_online },
    manutencao: { cls: 'manutencao', label: d.status_maint  },
    offline:    { cls: 'offline',    label: d.status_offline },
  };
  const s = map[status] || { cls: status, label: status };
  return `<span class="status-badge ${s.cls}" role="status" aria-label="${s.label}">
    <span class="status-dot"></span>${s.label}
  </span>`;
}

/* ══════════════════════════════════════
   FILTROS
══════════════════════════════════════ */
function getFiltered() {
  const q  = (document.getElementById('search-input')?.value || '').toLowerCase().trim();
  const st = document.getElementById('filter-status')?.value || '';
  const se = document.getElementById('filter-sector')?.value || '';

  return machines.filter(m => {
    const matchQ  = !q || m.name.toLowerCase().includes(q) || m.sector.toLowerCase().includes(q) ||
                    m.id.toLowerCase().includes(q) || m.model.toLowerCase().includes(q);
    const matchSt = !st || m.status === st;
    const matchSe = !se || m.sector === se;
    return matchQ && matchSt && matchSe;
  });
}

/* ══════════════════════════════════════
   TABELA
══════════════════════════════════════ */
function renderTable() {
  const d        = t();
  const filtered = getFiltered();
  const total    = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));

  if (currentPage > totalPages) currentPage = 1;

  const start  = (currentPage - 1) * PER_PAGE;
  const pageItems = filtered.slice(start, start + PER_PAGE);
  const tbody  = document.getElementById('table-body');
  if (!tbody) return;

  if (pageItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7">
      <div class="empty-state">
        <i class="fa-solid fa-magnifying-glass"></i>
        <h4>${d.empty_title}</h4>
        <p>${d.empty_desc}</p>
      </div>
    </td></tr>`;
  } else {
    tbody.innerHTML = pageItems.map(m => {
      const ri = machines.indexOf(m);
      return `<tr>
        <td class="td-id">${escapeHtml(m.id)}</td>
        <td><div class="machine-name">${escapeHtml(m.name)}</div></td>
        <td><span class="machine-model">${escapeHtml(m.model)}</span></td>
        <td>${escapeHtml(m.sector)}</td>
        <td>${statusBadge(m.status)}</td>
        <td>${escapeHtml(m.last_maint)}</td>
        <td>
          <div class="action-btns" role="group" aria-label="${d.col_actions}">
            <button class="act-btn edit" onclick="openEditModal(${ri})" title="${d.tip_edit}" aria-label="${d.tip_edit} ${m.name}">
              <i class="fa-solid fa-pen" aria-hidden="true"></i>
            </button>
            <button class="act-btn view" onclick="viewMachine(${ri})" title="${d.tip_view}" aria-label="${d.tip_view} ${m.name}">
              <i class="fa-solid fa-eye" aria-hidden="true"></i>
            </button>
            <button class="act-btn del" onclick="deleteMachine(${ri})" title="${d.tip_del}" aria-label="${d.tip_del} ${m.name}">
              <i class="fa-solid fa-trash" aria-hidden="true"></i>
            </button>
          </div>
        </td>
      </tr>`;
    }).join('');
  }

  const from = Math.min(start + 1, total);
  const to   = Math.min(start + PER_PAGE, total);

  const info = document.getElementById('table-count-info');
  if (info) info.textContent = `${d.showing} ${from}–${to} ${d.of} ${total} ${d.records}`;

  const pagInfo = document.getElementById('pag-info');
  if (pagInfo) pagInfo.innerHTML = `${d.showing} <strong>${from}–${to}</strong> ${d.of} <strong>${total}</strong> ${d.records}`;

  renderPagination(totalPages);
}

/* ── Escape HTML para evitar XSS ── */
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g,  '&amp;')
    .replace(/</g,  '&lt;')
    .replace(/>/g,  '&gt;')
    .replace(/"/g,  '&quot;')
    .replace(/'/g,  '&#39;');
}

/* ══════════════════════════════════════
   PAGINAÇÃO
══════════════════════════════════════ */
function renderPagination(total) {
  const btns = document.getElementById('pag-btns');
  if (!btns) return;

  let html = `<button class="pag-btn" onclick="goPage(${currentPage - 1})" aria-label="Página anterior" ${currentPage <= 1 ? 'disabled' : ''}>
    <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
  </button>`;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || Math.abs(i - currentPage) <= 1) {
      html += `<button class="pag-btn ${i === currentPage ? 'active' : ''}" onclick="goPage(${i})" aria-label="Página ${i}" ${i === currentPage ? 'aria-current="page"' : ''}>${i}</button>`;
    } else if (Math.abs(i - currentPage) === 2) {
      html += `<button class="pag-btn" disabled aria-hidden="true">…</button>`;
    }
  }

  html += `<button class="pag-btn" onclick="goPage(${currentPage + 1})" aria-label="Próxima página" ${currentPage >= total ? 'disabled' : ''}>
    <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
  </button>`;

  btns.innerHTML = html;
}

function goPage(p) {
  const filtered = getFiltered();
  const total    = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  if (p < 1 || p > total) return;
  currentPage = p;
  renderTable();
}

/* ══════════════════════════════════════
   MODAL — ADICIONAR / EDITAR
══════════════════════════════════════ */
function openAddModal() {
  editIdx = -1;
  document.getElementById('modal-title').textContent = t().modal_add;
  ['f-name','f-model','f-serial'].forEach(id => {
    const el = document.getElementById(id);
    if (el) { el.value = ''; el.classList.remove('invalid'); }
  });
  document.getElementById('f-status').value = 'online';
  document.getElementById('f-date').value   = '';
  document.getElementById('f-sector').value = 'Produção A';
  openModal();
}

function openEditModal(idx) {
  editIdx = idx;
  const m = machines[idx];
  document.getElementById('modal-title').textContent = t().modal_edit;
  document.getElementById('f-name').value   = m.name;
  document.getElementById('f-model').value  = m.model;
  document.getElementById('f-sector').value = m.sector;
  document.getElementById('f-status').value = m.status;
  document.getElementById('f-serial').value = m.serial || '';
  document.getElementById('f-date').value   = m.last_maint
    ? m.last_maint.split('/').reverse().join('-')
    : '';
  document.querySelectorAll('#modal .form-grp input').forEach(el => el.classList.remove('invalid'));
  openModal();
}

function openModal() {
  const modal = document.getElementById('modal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  // Foco no primeiro campo
  setTimeout(() => document.getElementById('f-name')?.focus(), 80);
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// Fechar clicando no backdrop
document.getElementById('modal').addEventListener('click', e => {
  if (e.target === document.getElementById('modal')) closeModal();
});

// Fechar com ESC
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeConfirm();
    closeViewModal();
  }
});

function saveMachine() {
  const nameEl = document.getElementById('f-name');
  const name   = nameEl.value.trim();

  // Validação
  let valid = true;
  if (!name) {
    nameEl.classList.add('invalid');
    nameEl.focus();
    valid = false;
  } else {
    nameEl.classList.remove('invalid');
  }
  if (!valid) return;

  const raw   = document.getElementById('f-date').value;
  const fdate = raw ? raw.split('-').reverse().join('/') : '—';

  const m = {
    id:         editIdx >= 0 ? machines[editIdx].id : generateId(),
    name,
    model:      document.getElementById('f-model').value.trim() || '—',
    sector:     document.getElementById('f-sector').value,
    status:     document.getElementById('f-status').value,
    serial:     document.getElementById('f-serial').value.trim() || '—',
    last_maint: fdate,
  };

  if (editIdx >= 0) {
    machines[editIdx] = m;
  } else {
    machines.push(m);
  }

  closeModal();
  updateStats();
  renderTable();
  showToast(t().toast_saved, false);
}

function generateId() {
  const nums = machines.map(m => parseInt(m.id.replace('M-', '')) || 0);
  const next = Math.max(0, ...nums) + 1;
  return `M-${String(next).padStart(3, '0')}`;
}

/* ══════════════════════════════════════
   CONFIRM DIALOG (substitui o alert/confirm nativo)
══════════════════════════════════════ */
let _pendingDeleteIdx = -1;

function deleteMachine(idx) {
  _pendingDeleteIdx = idx;
  const m  = machines[idx];
  const d  = t();
  const bg = document.getElementById('confirm-bg');
  document.getElementById('confirm-title').textContent = d.confirm_del;
  document.getElementById('confirm-sub').textContent   = d.confirm_del_sub;
  document.getElementById('confirm-name').textContent  = m.name;
  document.getElementById('confirm-btn').textContent   = d.confirm_del_btn;
  bg.classList.add('open');
  bg.setAttribute('aria-hidden', 'false');
  document.getElementById('confirm-btn').focus();
}

function closeConfirm() {
  const bg = document.getElementById('confirm-bg');
  bg.classList.remove('open');
  bg.setAttribute('aria-hidden', 'true');
  _pendingDeleteIdx = -1;
}

function confirmDelete() {
  if (_pendingDeleteIdx < 0) return;
  machines.splice(_pendingDeleteIdx, 1);
  closeConfirm();
  updateStats();
  renderTable();
  showToast(t().toast_deleted, true);
}

/* ══════════════════════════════════════
   VIEW MODAL (substitui o alert nativo)
══════════════════════════════════════ */
function viewMachine(idx) {
  const m  = machines[idx];
  const d  = t();
  const bg = document.getElementById('view-bg');

  document.getElementById('view-machine-name').textContent  = m.name;
  document.getElementById('view-machine-id').textContent    = m.id;
  document.getElementById('vf-id').textContent              = m.id;
  document.getElementById('vf-name').textContent            = m.name;
  document.getElementById('vf-model').textContent           = m.model;
  document.getElementById('vf-sector').textContent          = m.sector;
  document.getElementById('vf-serial').textContent          = m.serial || '—';
  document.getElementById('vf-maint').textContent           = m.last_maint;
  document.getElementById('vf-status').innerHTML            = statusBadge(m.status);

  bg.classList.add('open');
  bg.setAttribute('aria-hidden', 'false');
}

function closeViewModal() {
  const bg = document.getElementById('view-bg');
  bg.classList.remove('open');
  bg.setAttribute('aria-hidden', 'true');
}

document.getElementById('view-bg')?.addEventListener('click', e => {
  if (e.target === document.getElementById('view-bg')) closeViewModal();
});

/* ══════════════════════════════════════
   TOAST
══════════════════════════════════════ */
let toastTimer = null;

function showToast(msg, isErr) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  toast.className = 'toast show' + (isErr ? ' err' : '');
  toast.setAttribute('role', 'alert');
  toast.setAttribute('aria-live', 'polite');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
}

/* ══════════════════════════════════════
   INICIALIZAÇÃO
══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initLang();
  updateStats();
  renderTable();
});
