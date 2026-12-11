export default function SectionHeader({
  badge,
  title,
  subtitle,
  badgeVariant = 'indigo',
  align = 'center',
  headingId,
}) {
  const badgeClass =
    badgeVariant === 'teal'
      ? 'section-badge section-badge--teal'
      : badgeVariant === 'purple'
        ? 'section-badge section-badge--purple'
        : 'section-badge';

  const headerClass =
    align === 'left' ? 'section-header section-header--left' : 'section-header';

  return (
    <div className={headerClass}>
      {badge && <span className={badgeClass}>{badge}</span>}
      <h2 id={headingId} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
}
