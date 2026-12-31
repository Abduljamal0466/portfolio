export const person = {
  name: 'Abdul Jamal PA',
  brand: 'Abdul Jamal',
  title: 'AI Engineer & Full-Stack Developer',
  location: 'Kerala, India',
  email: 'abduljamal0466@gmail.com',
  phone: '+91 8590142423',
  github: 'https://github.com/Abduljamal0466',
  linkedin: 'https://linkedin.com/in/abdul-jamal-pa',
  resume: undefined as string | undefined,
}

export const emailLink = (subject?: string) =>
  'mailto:' + person.email + (subject ? '?subject=' + encodeURIComponent(subject) : '')

export const phoneLink = 'tel:' + person.phone.replaceAll(' ', '')

export const nav = [
  ['Work', 'work'],
  ['Expertise', 'expertise'],
  ['Approach', 'approach'],
  ['About', 'about'],
] as const
