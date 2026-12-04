/**
 * Owner-supplied one-page resumes. The PDFs live in public/resume/ and are
 * served unchanged; this module is the single source for their links.
 */
export type ResumeFile = {
  id: 'en' | 'fa'
  /** Document language, shown to an English reader. */
  language: 'English' | 'Persian'
  href: string
  hreflang: 'en' | 'fa'
}

export const resumes: ResumeFile[] = [
  {
    id: 'en',
    language: 'English',
    href: '/resume/danial-rashidi-resume-en.pdf',
    hreflang: 'en',
  },
  {
    id: 'fa',
    language: 'Persian',
    href: '/resume/danial-rashidi-resume-fa.pdf',
    hreflang: 'fa',
  },
]
