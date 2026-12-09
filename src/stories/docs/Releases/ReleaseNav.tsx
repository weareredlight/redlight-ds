import { ArrowLeftIcon, ArrowRightIcon } from 'lucide-react'

import type { ReactNode } from 'react'

import { cx } from 'src/utils'

import styles from './ReleaseNav.module.scss'
import { releaseHref, RELEASES } from './releases'

// The bottom of every release page: links to the previous and next releases, and to every release.
// The sidebar only has the latest and the major releases, so this is how the others are reached

const Arrow = ({ version, direction }: { version?: string, direction: 'previous' | 'next' }) => {
  const release = RELEASES.find(item => item.version === version)
  // Keeps the next release on the right when there's no previous one
  if (!release) return <span />

  const isPrevious = direction === 'previous'
  const icon: ReactNode = isPrevious ? <ArrowLeftIcon size={20} /> : <ArrowRightIcon size={20} />

  return (
    <a
      className={cx(styles.arrow, !isPrevious && styles.next)}
      href={releaseHref(release.version)}
      target='_top'
      rel={isPrevious ? 'prev' : 'next'}
    >
      {isPrevious && icon}
      <span className={styles.arrowText}>
        <span className={styles.arrowLabel}>
          {`${isPrevious ? 'Previous' : 'Next'} release · v${release.version}`}
        </span>
        <span className={styles.arrowTitle}>{release.title}</span>
      </span>
      {!isPrevious && icon}
    </a>
  )
}

const ReleaseNav = ({ current }: { current: string }) => {
  const index = RELEASES.findIndex(release => release.version === current)

  return (
    <nav className={cx('sb-unstyled', styles.nav)} aria-label='Releases'>
      <div className={styles.arrows}>
        <Arrow version={RELEASES[index + 1]?.version} direction='previous' />
        <Arrow version={RELEASES[index - 1]?.version} direction='next' />
      </div>

      <div className={styles.versions}>
        <span className={styles.versionsLabel}>All releases</span>
        {RELEASES.map(({ version, major }) => {
          const content = (
            <>
              {`v${version}`}
              {major && <span className={styles.major}>Major</span>}
            </>
          )
          return version === current ? (
            <span key={version} className={cx(styles.version, styles.current)} aria-current='page'>
              {content}
            </span>
          ) : (
            <a key={version} className={styles.version} href={releaseHref(version)} target='_top'>
              {content}
            </a>
          )
        })}
        <a
          className={styles.github}
          href='https://github.com/weareredlight/redlight-ds/releases'
          target='_blank'
          rel='noreferrer'
        >
          All versions on GitHub
        </a>
      </div>
    </nav>
  )
}

export default ReleaseNav
