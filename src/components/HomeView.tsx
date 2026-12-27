import { useState } from 'react'
import { link } from '@/lib/styles'
import ContactList from './ContactList'
import Discussion from './Discussion'
import Portrait from './Portrait'

type HomeViewProps = {
  title: string
}

export default function HomeView({ title }: HomeViewProps) {
  const [more, setMore] = useState(false)

  return (
    <>
      <div className="mt-5 mb-9 sm:mt-6">
        <Portrait />
      </div>
      <h1 id="profile" className="scroll-mt-6 text-[32px] leading-tight font-bold">
        {title}
      </h1>
      <p className="mt-4 leading-[1.6] text-muted">
        My passion is networking with people. I like to work on collaborative projects, meet new
        people, chat and share knowledge. I make money with programming, but I have other interests
        too. Anyways, on that website you can find some random notes you never asked for.{' '}
        <button
          type="button"
          aria-expanded={more}
          aria-controls="more-about"
          onClick={() => setMore(!more)}
          className={`cursor-pointer rounded-sm bg-soft ${link}`}
        >
          {more ? 'Less info ↑' : 'More useless info…'}
        </button>
      </p>
      <p id="more-about" hidden={!more} className="mt-3 text-muted">
        Outside of programming, I like riding bicycles, making small things for the web, and sharing
        what I learn along the way.
      </p>
      <ContactList />
      <Discussion />
    </>
  )
}
