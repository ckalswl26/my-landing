import { useEffect, useState } from 'react'
import content from './content.js'
import './App.css'

function SectionHeading({ eyebrow, title, description, centered = false }) {
  return (
    <div className={`section-heading${centered ? ' section-heading-centered' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#hero" aria-label={content.brand}>
          <span className="brand-mark" aria-hidden="true">ㅇ</span>
          {content.brand}
        </a>
        <nav className="main-nav" aria-label={content.navigationLabel}>
          {content.navigation.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </nav>
        <button
          className="theme-toggle"
          type="button"
          aria-label={theme === 'dark' ? content.theme.switchToLight : content.theme.switchToDark}
          aria-pressed={theme === 'dark'}
          onClick={() => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')}
        >
          <span className="theme-toggle-icon" aria-hidden="true">
            {theme === 'dark' ? '☀' : '☾'}
          </span>
          <span className="theme-toggle-label">
            {theme === 'dark' ? content.theme.light : content.theme.dark}
          </span>
        </button>
        <a className="header-cta" href="#waitlist">{content.headerCta}</a>
      </header>

      <main>
        <section className="hero-section" id="hero">
          <div className="hero-copy">
            <p className="eyebrow">{content.hero.eyebrow}</p>
            <h1>{content.hero.title}</h1>
            <p className="hero-description">{content.hero.description}</p>
            <a className="button button-primary" href="#waitlist">
              {content.hero.cta}<span aria-hidden="true">↗</span>
            </a>
            <p className="hero-note">{content.hero.note}</p>
          </div>
          <div className="hero-art" role="img" aria-label={content.hero.visualLabel}>
            <div className="art-orbit art-orbit-one" />
            <div className="art-orbit art-orbit-two" />
            <div className="art-sun" />
            <div className="art-card">
              <div className="art-card-top">
                <span className="art-dot" />
                <span className="art-line" />
                <span className="art-menu">···</span>
              </div>
              <div className="art-card-title">{content.hero.visualCaption}</div>
              <div className="art-timeline">
                {content.hero.visualSteps.map((step, index) => (
                  <div className="art-timeline-item" key={step}>
                    <span className={`art-step-dot${index === 0 ? ' art-step-active' : ''}`}>
                      {index === 0 ? '✓' : ''}
                    </span>
                    <span>{step}</span>
                    {index < content.hero.visualSteps.length - 1 && <span className="art-step-line" />}
                  </div>
                ))}
              </div>
            </div>
            <div className="art-leaf art-leaf-one" />
            <div className="art-leaf art-leaf-two" />
            <span className="art-spark art-spark-one">✳</span>
            <span className="art-spark art-spark-two">✦</span>
          </div>
        </section>

        <section className="section problem-section" id={content.problem.id}>
          <SectionHeading
            eyebrow={content.problem.eyebrow}
            title={content.problem.title}
            description={content.problem.description}
            centered
          />
          <div className="problem-grid">
            {content.problem.cards.map((item, index) => (
              <article className="problem-card" key={item}>
                <span className="card-index">0{index + 1}</span>
                <span className={`problem-icon problem-icon-${index + 1}`} aria-hidden="true">
                  {['…', '?', '♡'][index]}
                </span>
                <p>{item}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section approach-section" id={content.approach.id}>
          <SectionHeading
            eyebrow={content.approach.eyebrow}
            title={content.approach.title}
            description={content.approach.description}
            centered
          />
          <div className="steps-grid">
            {content.approach.steps.map((step, index) => (
              <article className="step-card" key={step.title}>
                <span className="step-number">0{index + 1}</span>
                <div className="step-illustration" aria-hidden="true">
                  <span className={`step-symbol step-symbol-${index + 1}`}>
                    {['◷', '▤', '↗'][index]}
                  </span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                {index < content.approach.steps.length - 1 && (
                  <span className="step-connector" aria-hidden="true">→</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="section faq-section" id={content.faq.id}>
          <SectionHeading
            eyebrow={content.faq.eyebrow}
            title={content.faq.title}
            centered
          />
          <div className="faq-list">
            {content.faq.questions.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section benefits-section">
          <SectionHeading
            eyebrow={content.benefits.eyebrow}
            title={content.benefits.title}
            description={content.benefits.description}
            centered
          />
          <div className="benefit-grid">
            {content.benefits.cards.map((card, index) => (
              <article className="benefit-card" key={card.title}>
                <span className={`benefit-mark benefit-mark-${index + 1}`} aria-hidden="true">
                  {['✓', '＋', '♡'][index]}
                </span>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section audience-section" id={content.audience.id}>
          <div className="audience-copy">
            <SectionHeading
              eyebrow={content.audience.eyebrow}
              title={content.audience.title}
              description={content.audience.description}
            />
            <div className="audience-stamp" aria-hidden="true">
              <span>가족 곁에</span>
              <strong>이음</strong>
            </div>
          </div>
          <div className="flow-card">
            <h3>{content.audience.flowTitle}</h3>
            <ol>
              {content.audience.steps.map((step, index) => (
                <li key={step}>
                  <span className="flow-number">0{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="waitlist-section" id={content.waitlist.id}>
          <div className="waitlist-decoration" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="waitlist-description">{content.waitlist.description}</p>
          <button className="button button-disabled" type="button" disabled>
            {content.waitlist.cta}<span aria-hidden="true">↗</span>
          </button>
          <p className="waitlist-notice">{content.waitlist.notice}</p>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#hero">
          <span className="brand-mark" aria-hidden="true">ㅇ</span>
          {content.brand}
        </a>
        <p>{content.footer}</p>
      </footer>
    </>
  )
}

export default App
