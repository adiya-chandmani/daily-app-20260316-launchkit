import { useMemo, useState } from 'react'
import './App.css'
import {
  buildChannelMessages,
  buildChecklist,
  buildLaunchAngles,
  buildTrendSummary,
  scoreTrendFit,
} from './lib/launchKit'

const defaultForm = {
  productName: 'LaunchKit Radar',
  oneLiner: 'Turn a product idea into a launch brief for Product Hunt, HN, Reddit, and indie builder communities.',
  audience: 'Indie hackers shipping with AI agents',
  problem: 'Launches are fragmented across channels, and builders waste time rewriting positioning over and over.',
  differentiator: 'Creates channel-specific messaging, launch angles, and a focused execution checklist instantly.',
  stage: 'MVP',
}

function App() {
  const [form, setForm] = useState(defaultForm)

  const result = useMemo(() => {
    const fit = scoreTrendFit(form)
    return {
      fit,
      summary: buildTrendSummary(form, fit),
      angles: buildLaunchAngles(form),
      checklist: buildChecklist(form),
      messages: buildChannelMessages(form),
    }
  }, [form])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  return (
    <main className="page">
      <section className="hero card">
        <div>
          <span className="eyebrow">Daily App Builder · 2026-03-16 trend build</span>
          <h1>LaunchKit Radar</h1>
          <p className="lede">
            A tiny AI-native launch planner for the trend of builder tools that target
            Product Hunt, HN, Reddit, and agent-friendly launches.
          </p>
        </div>
        <div className="hero-meta">
          <div>
            <strong>Chosen trend</strong>
            <p>AI-native launch tooling for indie builders and agent workflows</p>
          </div>
          <div>
            <strong>Scope cuts</strong>
            <p>No external APIs, no account system, no publish automation</p>
          </div>
        </div>
      </section>

      <section className="grid">
        <div className="card form-card">
          <h2>Describe your product</h2>
          <div className="form-grid">
            <label>
              Product name
              <input name="productName" value={form.productName} onChange={handleChange} />
            </label>
            <label>
              Stage
              <select name="stage" value={form.stage} onChange={handleChange}>
                <option>Idea</option>
                <option>MVP</option>
                <option>Beta</option>
                <option>Live</option>
              </select>
            </label>
            <label className="span-2">
              One-liner
              <textarea name="oneLiner" rows="3" value={form.oneLiner} onChange={handleChange} />
            </label>
            <label>
              Audience
              <textarea name="audience" rows="3" value={form.audience} onChange={handleChange} />
            </label>
            <label>
              Problem
              <textarea name="problem" rows="3" value={form.problem} onChange={handleChange} />
            </label>
            <label className="span-2">
              Differentiator
              <textarea
                name="differentiator"
                rows="3"
                value={form.differentiator}
                onChange={handleChange}
              />
            </label>
          </div>
        </div>

        <div className="card score-card">
          <h2>Trend fit</h2>
          <div className="score-row">
            <div className="score-circle">{result.fit.total}</div>
            <div>
              <p className="muted">Out of 100</p>
              <ul>
                {result.fit.reasons.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="summary">{result.summary}</p>
        </div>
      </section>

      <section className="grid lower-grid">
        <div className="card">
          <h2>Launch angles</h2>
          <div className="stack">
            {result.angles.map((angle) => (
              <article key={angle.title} className="mini-card">
                <h3>{angle.title}</h3>
                <p>{angle.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="card">
          <h2>Execution checklist</h2>
          <ol className="checklist">
            {result.checklist.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </div>
      </section>

      <section className="card">
        <h2>Channel-ready copy</h2>
        <div className="message-grid">
          {result.messages.map((message) => (
            <article key={message.channel} className="mini-card">
              <div className="channel-head">
                <h3>{message.channel}</h3>
                <span>{message.style}</span>
              </div>
              <p>{message.copy}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
