import Reveal from './ui/Reveal'
import ScrollRevealText from './ui/ScrollRevealText'

export default function Statement() {
  return (
    <section className="relative z-10 py-28 sm:py-40">
      <div className="container-px">
        <Reveal className="eyebrow mb-10">
          <span className="h-px w-8 bg-line" /> Approach
        </Reveal>
        <ScrollRevealText
          text="I don’t just write code — I take hard problems all the way to shipped, working products. Vector engines, autonomous agents, security platforms — built from first principles, deployed, and used in the real world."
          className="display max-w-4xl text-2xl leading-[1.25] text-ink sm:text-4xl md:text-[2.7rem]"
        />
      </div>
    </section>
  )
}
