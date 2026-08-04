import Reveal from './Reveal'
import SplitText from './SplitText'

export default function SectionHeading({ index, eyebrow, title, intro }) {
  return (
    <div className="mb-14 max-w-2xl">
      <Reveal className="eyebrow mb-5">
        {index && <span className="text-accent-soft">{index}</span>}
        <span className="h-px w-8 bg-line" />
        {eyebrow}
      </Reveal>
      <h2 className="display text-3xl sm:text-4xl md:text-5xl text-ink">
        <SplitText text={title} />
      </h2>
      {intro && (
        <Reveal i={2} as="p" className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg">
          {intro}
        </Reveal>
      )}
    </div>
  )
}
