/* The shape of the UI copy. Both dictionaries are typed against this, so a key
 * added to one language and forgotten in the other fails `tsc`, rather than
 * rendering `undefined` to a visitor. */

export interface Section {
  h: string
  p: string
}

export interface Strings {
  /* home */
  kicker: string
  heroTitle: string
  heroSub: string
  chipFree: string
  chipPlatforms: string

  /* nav */
  navApps: string
  navGames: string
  navFaith: string
  navContact: string
  navBlog: string
  /** The blog is bilingual and lives at a different path per language, so its
   *  address belongs here rather than in a shared constant. */
  blogUrl: string

  /* grids */
  appsTitle: string
  appsNote: string
  gamesTitle: string
  gamesNote: string
  projectsTitle: string
  projectsNote: string
  soonLine: string
  soonName: string
  soonTagline: string
  soonBadge: string

  /* about */
  aboutKicker: string
  aboutTitle: string
  aboutBody: string
  aboutBody2: string
  aboutFacts: string[]

  /* licence */
  licKicker: string
  licTitle: string
  licBody: string
  /** Why a licence this strict — the reason behind the choice. */
  licWhy: string
  licCta: string
  licPoints: string[]
  /** Projects are under Apache 2.0, not PolyForm: a section of their own. */
  licProjectsTitle: string
  licProjectsBody: string
  /** Why projects get the more generous licence. */
  licProjectsWhy: string
  licProjectsCta: string
  sourceCta: string
  /** Short form, for the footer link. `licTitle` is the page's own heading. */
  licenceNav: string
  /** The licence names on a detail page's source line. */
  licencePolyform: string
  licenceApache: string
  licenceProprietary: string

  /* faith */
  faithKicker: string
  faithTitle: string
  faithBody: string
  faithCta: string
  blogCta: string
  faithLead: string
  faithSections: Section[]
  faithVerse: string

  /* detail */
  back: string
  about: string
  /** `about` and `supTitle` speak of an application; a project's page says
   *  "project", as the home page does. */
  aboutProject: string
  features: string
  info: string
  more: string
  screenshots: string
  instAndroid: [string, string]
  instWeb: [string, string]

  /* contact + support */
  contactTitle: string
  contactLead: string
  supKicker: string
  supTitle: string
  supTitleProject: string
  supBody: string
  supName: string
  supMail: string
  supMsg: string
  supSend: string
  supSending: string
  supSent: string
  supHint: string
  supFailed: string
  consent: string
  contactEmail: string
  contactSource: string
  contactReply: string
  contactReplyValue: string

  /* legal */
  imprint: string
  privacy: string
  legalBlocks: Section[]
  privacyBlocks: Section[]

  /* footer + misc */
  footTag: string
  notFound: string
  notFoundBack: string
}
