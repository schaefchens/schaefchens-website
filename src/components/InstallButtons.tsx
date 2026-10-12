import { APACHE_2_URL, POLYFORM_NC_URL, type Entry, type Licence } from '../content/catalogue'
import { useApp } from '../lib/state'

/** The install row on a detail page: the web app, plus Google Play where it
 *  exists. A project is installed from neither, so it gets no row at all. */
export function InstallButtons({ entry }: { entry: Entry }) {
  const { t } = useApp()
  if (!entry.web && !entry.play) return null

  return (
    <div className="installs">
      {entry.web && (
        <a className="install install--primary" href={entry.web} target="_blank" rel="noreferrer noopener">
          <span className="install__icon" aria-hidden="true">
            ✦
          </span>
          <span className="install__text">
            <span className="install__small">{t.instWeb[1]}</span>
            <span className="install__label">{t.instWeb[0]}</span>
          </span>
        </a>
      )}

      {entry.play && (
        <a className="install" href={entry.play} target="_blank" rel="noreferrer noopener">
          <span className="install__icon" aria-hidden="true">
            ◉
          </span>
          <span className="install__text">
            <span className="install__small">{t.instAndroid[1]}</span>
            <span className="install__label">{t.instAndroid[0]}</span>
          </span>
        </a>
      )}
    </div>
  )
}

/** Source link and licence line beneath the install row. */
export function SourceLine({ entry }: { entry: Entry }) {
  const { t } = useApp()
  // Only a published licence leads anywhere — "all rights reserved" has no
  // document to point at.
  const published: Partial<Record<Licence, [href: string, label: string]>> = {
    'polyform-nc': [POLYFORM_NC_URL, t.licencePolyform],
    'apache-2.0': [APACHE_2_URL, t.licenceApache],
  }
  const licence = published[entry.licence]

  return (
    <div className="srcline">
      {entry.github && (
        <a className="srcline__btn" href={entry.github} target="_blank" rel="noreferrer noopener">
          <span aria-hidden="true" style={{ fontFamily: 'Newsreader, serif', fontSize: 17 }}>
            ⌥
          </span>
          {t.sourceCta}
        </a>
      )}
      {licence ? (
        <a className="srcline__lic" href={licence[0]} target="_blank" rel="noreferrer noopener">
          {licence[1]}
        </a>
      ) : (
        <span>{t.licenceProprietary}</span>
      )}
    </div>
  )
}
