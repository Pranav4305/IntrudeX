import Link from 'next/link';

export default function GlassCard({ title, description, icon: Icon, link, colorMode = 'cyan' }) {
  return (
    <Link href={link || '#'} className="glass-panel glass-card-comp">
      <div className="icon-wrapper" style={{ 
        background: colorMode === 'cyan' ? 'rgba(191, 255, 0, 0.1)' : 'rgba(166, 230, 0, 0.1)',
      }}>
        {Icon && <Icon color={colorMode === 'cyan' ? 'var(--accent-cyan)' : 'var(--accent-purple)'} size={28} />}
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-footer text-gradient" style={{marginTop: 'auto', fontWeight: 'bold', fontSize: '0.9rem'}}>
        Learn More &rarr;
      </div>
    </Link>
  );
}
