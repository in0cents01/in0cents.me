import type { ReactNode } from 'react'
import { link } from '@/lib/styles'
import Icon from './Icon'

type Contact = {
  title: string
  address: string
  href: string
  icon: ReactNode
}

// TODO: check links; Telegram label still says in0cents.me
const contacts: Contact[] = [
  {
    title: 'Telegram',
    address: 'in0cents.me',
    href: 'https://t.me/thatsothoun',
    icon: (
      <span className="text-telegram" aria-hidden="true">
        {'\uf1d8'}
      </span>
    ),
  },
  {
    title: 'Email',
    address: 'in0cent01',
    href: 'mailto:thatsothounctrl01@gmail.com',
    icon: (
      <svg
        aria-hidden="true"
        className="size-3.5"
        viewBox="0 0 16 16"
        fill="none"
        strokeWidth="2.6"
      >
        <path stroke="#4285f4" d="M2 13V5" />
        <path stroke="#34a853" d="M14 13V5" />
        <path stroke="#ea4335" d="m2 4 6 5 6-5" />
      </svg>
    ),
  },
  {
    title: 'GitHub',
    address: 'in0cent01',
    href: 'https://github.com/in0cents01',
    icon: <span aria-hidden="true">{'\uf09b'}</span>,
  },
]

export default function ContactList() {
  return (
    <section id="contacts" className="mt-7 scroll-mt-6">
      <h2 className="text-2xl leading-tight font-bold">Contacts</h2>
      <ul className="mt-3">
        {contacts.map((contact) => (
          <li key={contact.title}>
            <a
              href={contact.href}
              className={`inline-flex min-h-11 items-center gap-2 rounded md:min-h-[26px] ${link}`}
            >
              <span className="inline-flex w-3.5 justify-center text-ink">{contact.icon}</span>
              <span>
                <span className="text-muted">{contact.title}: </span>
                {contact.address}
                <Icon name="external" className="ml-0.5 inline size-2.5 align-baseline" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}
