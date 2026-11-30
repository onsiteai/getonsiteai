import { Story } from '@/components/Phone'
import { SubPage } from '@/components/Site'

export default function HowItWorks() {
  return (
    <SubPage label="How it works" title="From walkthrough to paid invoice." lede="Five steps, one app. Here is a real bathroom job, start to finish." location="how_page">
      <section className="block wrap" aria-label="Steps">
        <Story />
      </section>
    </SubPage>
  )
}
