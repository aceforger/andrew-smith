import { site } from '../data/site'

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32 bg-parchment overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_400px] gap-16 md:gap-24 items-start">
        
        {/* Left: Biography */}
        <div className="reveal">
          <h2 className="text-4xl md:text-5xl mb-10">A Life Well Built</h2>
          
          <div className="space-y-6 text-lg text-ink-light leading-relaxed">
            <p>
              <strong className="text-ink font-display tracking-wide">Andrew L. Smith</strong> graduated from high school in 1950 and joined the US Navy in 1951. Following his service, he began studying architecture at the Georgia Institute of Technology, receiving his BArch in 1960.
            </p>
            <p>
              During his college years, he served as the pastor of a small rural church just north of Atlanta called Dunwoody Baptist. His four years as a pastor were successful, leading the congregation through important and far-reaching decisions.
            </p>
            <p>
              Contrary to the expectations of the day, he did not feel a call to professional ministry. He began his architecture career in 1961. In the ensuing fifty-one years, he has designed many types of buildings across more than twenty states, and now serves as an associate principal at Self Tucker Architects in Memphis, Tennessee.
            </p>
            <p>
              He has been married to Mary Jo Mynatt for fifty-nine years. They have been members of Second Baptist Church in Memphis for forty-five years, where he has served in many ways. They share a daughter, two sons, and three grandchildren.
            </p>
          </div>
        </div>

        {/* Right: Sidebar Stats */}
        <div className="reveal bg-parchment-dark p-8 border border-border shadow-sm sticky top-32">
          <h3 className="font-display text-2xl mb-6 border-b border-border pb-4">At a Glance</h3>
          <ul className="space-y-6">
            <li>
              <span className="block text-xs uppercase tracking-widest text-rust font-bold mb-1">Education</span>
              <span className="text-ink">BArch, Georgia Institute of Technology (1960)</span>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-widest text-rust font-bold mb-1">Career</span>
              <span className="text-ink">Associate Principal, Self Tucker Architects</span>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-widest text-rust font-bold mb-1">Ministry</span>
              <span className="text-ink">Former Pastor, Dunwoody Baptist Church</span>
            </li>
            <li>
              <span className="block text-xs uppercase tracking-widest text-rust font-bold mb-1">Faith & Family</span>
              <span className="text-ink">Married 59 years · 3 children · 3 grandchildren</span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  )
}