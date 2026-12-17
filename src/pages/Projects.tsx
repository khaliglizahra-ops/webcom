import { useLocation } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Seo from '../components/Seo';
import AnimatedTitle from '../components/ui/AnimatedTitle';
import FinalCTA from '../components/sections/FinalCTA';
import { langFromPath } from '../i18n/lang';
import { ventures, venturesCopy } from '../data/ventures';
import classes from './Projects.module.css';

/** WebCom's own products (Dersio, Arşın), one large card each. */
export default function ProjectsPage() {
    const { pathname } = useLocation();
    const c = venturesCopy[langFromPath(pathname)];

    return (
        <main>
            <Seo title={c.metaTitle} description={c.metaDesc} />

            <section className={classes.page}>
                <div className="container">
                    <div className={classes.head}>
                        <span className="eyebrow onDark">{c.eyebrow}</span>
                        <h1 className={classes.title}>
                            <AnimatedTitle text={c.title} delay={80} step={40} />
                        </h1>
                        <p className={classes.sub} data-reveal="up" style={{ '--d': '450ms' } as React.CSSProperties}>
                            {c.sub}
                        </p>
                    </div>

                    <div className={classes.list}>
                        {ventures.map((v, i) => {
                            const item = c.items[v.id];
                            return (
                                <article key={v.id} className={classes.card} data-reveal="up" style={{ '--d': `${i * 90}ms` } as React.CSSProperties}>
                                    <div className={classes.shot} style={{ background: v.tint }}>
                                        <img src={v.image} alt={v.name} loading={i === 0 ? 'eager' : 'lazy'} width={1440} height={v.id === 'arsin' ? 810 : 900} />
                                    </div>
                                    <div className={classes.body}>
                                        <div className={classes.meta}>
                                            <span className={classes.num}>{String(i + 1).padStart(2, '0')}</span>
                                            <span className={`${classes.status} ${v.live ? classes.live : ''}`}>{item.status}</span>
                                        </div>
                                        <h2 className={classes.name}>{v.name}</h2>
                                        <p className={classes.type}>{item.type}</p>
                                        <p className={classes.desc}>{item.desc}</p>
                                        <ul className={classes.tags}>
                                            {item.tags.map(tag => <li key={tag}>{tag}</li>)}
                                        </ul>
                                        {v.url ? (
                                            <a className={classes.visit} href={v.url} target="_blank" rel="noopener">
                                                {c.visit} <ArrowUpRight size={18} />
                                            </a>
                                        ) : (
                                            <span className={`${classes.visit} ${classes.soon}`}>{c.soon}</span>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <FinalCTA spaced />
        </main>
    );
}
