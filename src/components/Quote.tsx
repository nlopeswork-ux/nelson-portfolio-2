import { useLanguage } from '../i18n/LanguageContext'

// One quote treatment per context, never a bar and never a box.
// Default and `small`: a large blue glyph above the text (`small` inside tinted containers such as testing rounds).
// `card` (quotes inside listing cards): plain text in typographic quotation marks, one step below the card summary.
// EN uses “…”, PT uses «…» (European Portuguese). The marks are in the markup, so screen readers and copy/paste get them.
export default function Quote({ text, by, small = false, card = false }: { text: string; by?: string | null; small?: boolean; card?: boolean }) {
  const { lang } = useLanguage()
  const clean = text.trim().replace(/^["\u201C\u201D\u00AB\u00BB]+|["\u201C\u201D\u00AB\u00BB]+$/g, '')
  const who = by ? by.trim().replace(/^[\u2014\u2013-]\s*/, '') : ''
  const [open, close] = lang === 'pt' ? ['\u00AB', '\u00BB'] : ['\u201C', '\u201D']
  return (
    <figure className={`quote${small ? ' quote--sm' : ''}${card ? ' quote--card' : ''}`}>
      <blockquote>{card ? `${open}${clean}${close}` : clean}</blockquote>
      {who && <figcaption>{`\u2014 ${who}`}</figcaption>}
    </figure>
  )
}
