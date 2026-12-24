import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import PlanDayCard from '../../app/components/PlanDayCard.vue'
import ScienceSection from '../../app/components/ScienceSection.vue'
import type { PlanDay } from '../../app/types/travel'

describe('presentation components', () => {
  it('renders science section content with its selected tone', async () => {
    const component = await mountSuspended(ScienceSection, {
      props: { icon: '☾', title: 'Protect sleep', tone: 'blue' },
      slots: { default: '<p>Keep a steady sleep schedule.</p>' },
    })

    expect(component.get('section h2').text()).toBe('Protect sleep')
    expect(component.get('section > span').classes()).toContain('text-[#a9bce8]')
    expect(component.get('section p').text()).toBe('Keep a steady sleep schedule.')
  })

  it('renders a timeline day with local date, timezone, and optional caffeine guidance', async () => {
    const day: PlanDay = {
      date: '2027-06-11',
      timeZone: 'America/New_York',
      stage: 'arrival',
      label: { key: 'stages.arrival' },
      guidance: {
        sleep: { key: 'guidance.sleepOpportunity', params: { bedtime: '23:00', wakeTime: '07:00' } },
        wake: { key: 'guidance.wake', params: { wakeTime: '07:00' } },
        light: { key: 'guidance.lightDestination' },
        caffeine: { key: 'guidance.caffeine', params: { cutoff: '15:00' } },
        explanation: { key: 'guidance.tripDirectional' },
      },
    }
    const component = await mountSuspended(PlanDayCard, { props: { day } })

    expect(component.get('li time').text()).toBe('Friday, Jun 11')
    expect(component.text()).toContain('America/New York local time')
    expect(component.text()).toContain('avoid it from 15:00 onward')
  })

  it('omits caffeine guidance when the day has no caffeine recommendation', async () => {
    const day: PlanDay = {
      date: '2027-06-11',
      timeZone: 'UTC',
      stage: 'arrival',
      label: { key: 'stages.arrival' },
      guidance: {
        sleep: { key: 'guidance.sleepOpportunity', params: { bedtime: '23:00', wakeTime: '07:00' } },
        wake: { key: 'guidance.wake', params: { wakeTime: '07:00' } },
        light: { key: 'guidance.lightDestination' },
        explanation: { key: 'guidance.tripDirectional' },
      },
    }
    const component = await mountSuspended(PlanDayCard, { props: { day } })

    expect(component.text()).not.toContain('☕')
  })

})
