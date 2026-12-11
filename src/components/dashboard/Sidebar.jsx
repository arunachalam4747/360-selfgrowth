import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  BookOpenText,
  Bot,
  Brain,
  Briefcase,
  CalendarRange,
  CheckSquare,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flag,
  Headphones,
  HeartPulse,
  Home,
  LayoutDashboard,
  MessageSquareHeart,
  PlayCircle,
  Quote,
  Settings,
  ShieldCheck,
  Sparkles,
  Target,
  Timer,
  TrendingUp,
  User,
  Wind,
  X,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import './Sidebar.css';

export default function Sidebar({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const { t } = useLanguage();
  const [openGroups, setOpenGroups] = useState({
    main: true,
    learning: true,
    personalGrowth: true,
    resources: true,
    account: true,
  });

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const categories = [
    {
      key: 'main',
      title: t.d2.sidebar.categories.main,
      items: [
        { to: '/', label: t.d2.sidebar.items.home, icon: Home, end: true },
        { to: '/dashboard', label: t.d2.sidebar.items.dashboard, icon: LayoutDashboard, end: true },
        { to: '/dashboard/journey', label: t.d2.sidebar.items.journey, icon: TrendingUp },
      ],
    },
    {
      key: 'learning',
      title: t.d2.sidebar.categories.learning,
      items: [
        { to: '/dashboard/modules/mindMastery', label: t.d2.sidebar.items.mindMastery, icon: Brain },
        { to: '/dashboard/modules/disciplineHabits', label: t.d2.sidebar.items.disciplineHabits, icon: Target },
        { to: '/dashboard/modules/communicationSkills', label: t.d2.sidebar.items.communicationSkills, icon: MessageSquareHeart },
        { to: '/dashboard/modules/personalityDevelopment', label: t.d2.sidebar.items.personalityDevelopment, icon: Sparkles },
        { to: '/dashboard/modules/healthWellness', label: t.d2.sidebar.items.healthWellness, icon: HeartPulse },
        { to: '/dashboard/modules/badHabitsRecovery', label: t.d2.sidebar.items.badHabitsRecovery, icon: ShieldCheck },
        { to: '/dashboard/modules/careerSkillDev', label: t.d2.sidebar.items.careerSkillDev, icon: Briefcase },
      ],
    },
    {
      key: 'personalGrowth',
      title: t.d2.sidebar.categories.personalGrowth,
      items: [
        { to: '/dashboard/affirmations', label: t.d2.sidebar.items.affirmations, icon: Quote },
        { to: '/dashboard/habits', label: t.d2.sidebar.items.habits, icon: CheckSquare },
        { to: '/dashboard/goals', label: t.d2.sidebar.items.goals, icon: Flag },
        { to: '/dashboard/journal', label: t.d2.sidebar.items.journal, icon: BookOpenText },
        { to: '/dashboard/challenge', label: t.d2.sidebar.items.challenge, icon: CalendarRange },
        { to: '/dashboard/focus', label: t.d2.sidebar.items.focus, icon: Timer },
        { to: '/dashboard/relaxation', label: t.d2.sidebar.items.relaxation, icon: Wind },
      ],
    },
    {
      key: 'resources',
      title: t.d2.sidebar.categories.resources,
      items: [
        { to: '/dashboard/coming-soon/audio-lessons', label: t.d2.sidebar.items.audioLessons, icon: Headphones, soon: true },
        { to: '/dashboard/coming-soon/video-lessons', label: t.d2.sidebar.items.videoLessons, icon: PlayCircle, soon: true },
        { to: '/dashboard/coming-soon/ai-assistant', label: t.d2.sidebar.items.aiAssistant, icon: Bot, soon: true },
      ],
    },
    {
      key: 'account',
      title: t.d2.sidebar.categories.account,
      items: [
        { to: '/dashboard/profile', label: t.d2.sidebar.items.profile, icon: User },
        { to: '/dashboard/settings', label: t.d2.sidebar.items.settings, icon: Settings },
      ],
    },
  ];

  return (
    <>
      {mobileOpen && (
        <div
          className="dash-sidebar-backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={`dash-sidebar ${collapsed ? 'is-collapsed' : ''} ${
          mobileOpen ? 'is-mobile-open' : ''
        }`}
        aria-label={t.d2.a11y.sidebarNav}
      >
        <div className="dash-sidebar-header">
          <Link to="/" className="dash-brand-link" onClick={onCloseMobile}>
            <span className="brand-icon" aria-hidden="true">
              <Compass size={20} />
            </span>
            {!collapsed && (
              <span className="dash-brand-text">
                <strong>{t.brand.name}</strong>
              </span>
            )}
          </Link>

          <button
            type="button"
            className="dash-collapse-btn"
            onClick={onToggleCollapse}
            aria-label={
              collapsed ? t.d2.a11y.expandSidebar : t.d2.a11y.collapseSidebar
            }
            title={
              collapsed ? t.d2.a11y.expandSidebar : t.d2.a11y.collapseSidebar
            }
          >
            {collapsed ? (
              <ChevronRight size={18} aria-hidden="true" />
            ) : (
              <ChevronLeft size={18} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className="dash-mobile-close-btn"
            onClick={onCloseMobile}
            aria-label={t.d2.a11y.closeMobileSidebar}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <nav className="dash-sidebar-nav" aria-label={t.d2.a11y.sidebarNav}>
          {categories.map((cat) => {
            const isOpen = openGroups[cat.key];
            return (
              <div key={cat.key} className="dash-nav-group">
                {!collapsed && (
                  <button
                    type="button"
                    className="dash-nav-group-btn"
                    aria-expanded={isOpen}
                    aria-label={`${cat.title} — ${t.d2.a11y.toggleCategory}`}
                    onClick={() => toggleGroup(cat.key)}
                  >
                    <span>{cat.title}</span>
                    {isOpen ? (
                      <ChevronDown size={15} aria-hidden="true" />
                    ) : (
                      <ChevronRight size={15} aria-hidden="true" />
                    )}
                  </button>
                )}

                {(collapsed || isOpen) && (
                  <ul className="dash-nav-list">
                    {cat.items.map((item) => {
                      const Icon = item.icon;
                      return (
                        <li key={item.to}>
                          <NavLink
                            to={item.to}
                            end={item.end}
                            onClick={onCloseMobile}
                            title={collapsed ? item.label : undefined}
                            className={({ isActive }) =>
                              `dash-nav-link ${isActive ? 'is-active' : ''}`
                            }
                          >
                            <Icon size={18} className="dash-nav-icon" aria-hidden="true" />
                            {!collapsed && (
                              <>
                                <span className="dash-nav-label">{item.label}</span>
                                {item.soon && (
                                  <span className="dash-soon-badge">
                                    {t.d2.sidebar.soonTag}
                                  </span>
                                )}
                              </>
                            )}
                          </NavLink>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
