const stageWeights = {
  Idea: 10,
  MVP: 22,
  Beta: 18,
  Live: 14,
}

function keywordHits(text, keywords) {
  const lower = text.toLowerCase()
  return keywords.filter((keyword) => lower.includes(keyword)).length
}

export function scoreTrendFit(form) {
  const combined = [form.oneLiner, form.audience, form.problem, form.differentiator].join(' ')
  const builderHits = keywordHits(combined, ['launch', 'builder', 'indie', 'agent', 'product hunt', 'hn', 'reddit'])
  const automationHits = keywordHits(combined, ['workflow', 'automate', 'template', 'brief', 'copy'])

  const total = Math.min(
    100,
    28 + stageWeights[form.stage] + builderHits * 6 + automationHits * 5,
  )

  const reasons = [
    `${form.stage} stage is suitable for a fast public launch`,
    `${builderHits} builder-community signals matched`,
    `${automationHits} automation / workflow signals matched`,
  ]

  return { total, reasons }
}

export function buildTrendSummary(form, fit) {
  return `${form.productName} scores ${fit.total}/100 against the current AI-native launch tooling trend because it helps ${form.audience.toLowerCase()} package ${form.oneLiner.toLowerCase()} into concrete launch assets without adding another heavy workflow.`
}

export function buildLaunchAngles(form) {
  return [
    {
      title: 'Utility-first angle',
      description: `${form.productName} removes the repetitive launch busywork by turning one product description into sharper positioning and channel-specific copy.`,
    },
    {
      title: 'Agent-friendly angle',
      description: `It fits the current agent workflow wave because teams can use the generated brief as a clean handoff for humans or coding agents.`,
    },
    {
      title: 'Speed angle',
      description: `Best for ${form.stage.toLowerCase()} teams that need a launch plan in minutes instead of building a full marketing stack.`,
    },
  ]
}

export function buildChecklist(form) {
  return [
    `Clarify the strongest proof point for ${form.productName}.`,
    `Prepare one screenshot or demo GIF that shows ${form.problem.toLowerCase()}.`,
    `Post the Product Hunt tagline using the differentiator: ${form.differentiator}`,
    `Write an HN intro focused on the pain point: ${form.problem}`,
    `Share a founder-style Reddit post for ${form.audience.toLowerCase()}.`,
    'Collect feedback in the first 24 hours and tighten the one-liner.',
  ]
}

export function buildChannelMessages(form) {
  return [
    {
      channel: 'Product Hunt',
      style: 'Short / polished',
      copy: `${form.productName} is ${form.oneLiner} Built for ${form.audience.toLowerCase()}, it helps you go from messy launch notes to a cleaner public pitch fast.`,
    },
    {
      channel: 'Hacker News',
      style: 'Direct / maker story',
      copy: `Built ${form.productName} after seeing how often ${form.problem.toLowerCase()} The tool creates a practical launch brief from a single product description, which made our ${form.stage.toLowerCase()} launch process much less chaotic.`,
    },
    {
      channel: 'Reddit',
      style: 'Conversational / feedback-seeking',
      copy: `I kept rewriting the same launch copy for every channel, so I made ${form.productName}. It turns one product summary into launch angles, checklists, and channel-ready copy. Curious what this sub would want added next.`,
    },
  ]
}
