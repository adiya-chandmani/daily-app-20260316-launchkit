import { describe, expect, it } from 'vitest'
import {
  buildChannelMessages,
  buildChecklist,
  buildLaunchAngles,
  scoreTrendFit,
} from './launchKit'

const sample = {
  productName: 'LaunchKit Radar',
  oneLiner: 'A launch workflow tool for indie builders shipping with AI agents',
  audience: 'Indie hackers and solo founders',
  problem: 'Builders keep rewriting the same launch messaging',
  differentiator: 'Generates launch briefs and copy quickly',
  stage: 'MVP',
}

describe('launchKit helpers', () => {
  it('scores trend fit with a bounded total', () => {
    const result = scoreTrendFit(sample)
    expect(result.total).toBeGreaterThan(0)
    expect(result.total).toBeLessThanOrEqual(100)
    expect(result.reasons).toHaveLength(3)
  })

  it('creates three launch angles', () => {
    expect(buildLaunchAngles(sample)).toHaveLength(3)
  })

  it('creates a concrete checklist and channel messages', () => {
    expect(buildChecklist(sample)[0]).toContain('LaunchKit Radar')
    expect(buildChannelMessages(sample)).toHaveLength(3)
  })
})
