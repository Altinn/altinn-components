import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,on as i,qt as a}from"./iframe-DOKdghws.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Surveys and consent/SkyraSurvey`}),`
`,(0,c.jsx)(t.h1,{id:`skyra-surveys`,children:`Skyra surveys`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`SkyraSurvey`}),` loads the Skyra survey SDK once the user has consented, and not before. It renders nothing.`]}),`
`,(0,c.jsx)(t.p,{children:`Skyra serves its script unversioned and updates it continuously, so it cannot be pinned with Subresource
Integrity. The component instead points at a dated copy we host ourselves and passes the matching hash, so the
browser refuses to execute the script if the bytes differ from the ones that were reviewed.`}),`
`,(0,c.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,c.jsx)(t.p,{children:`Render it once, near the root of the app, somewhere that stays mounted across navigation so a changed answer is
picked up on every page.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { SkyraSurvey, useConsent } from "@altinn/altinn-components";

const { consent } = useConsent();

<SkyraSurvey consent={consent.statistics} />;
`})}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`consent`}),` is the only required prop. Wire it to the statistics category of your cookie banner and let it
follow changes, the component handles both a fresh click and a returning user who consented earlier.
`,(0,c.jsx)(t.code,{children:`useConsent`}),` is the ready-made source for it, but any boolean works if your application already tracks
consent itself.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Do not load Skyra any other way. A `,(0,c.jsx)(t.code,{children:`<script>`}),` tag or `,(0,c.jsx)(t.code,{children:`window.SKYRA_CONFIG`}),` in the page or in a tag manager loads
the SDK regardless of consent, and leaves the component nothing to gate.`]}),`
`,(0,c.jsx)(t.p,{children:`Nothing is requested before consent, not even the script.`}),`
`,(0,c.jsx)(t.h2,{id:`route-changes-for-spa-only`,children:`Route changes (for SPA only)`}),`
`,(0,c.jsx)(t.p,{children:`Survey targeting is evaluated per URL, so single-page apps must tell Skyra when the route changed. The hook
takes whatever value changes on navigation, so it works with any router. Before consent, and after a
withdrawal, it does nothing.`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { useSkyraReload } from "@altinn/altinn-components";

useSkyraReload(useLocation().pathname); // React Router
useSkyraReload(usePathname()); // Next App Router
useSkyraReload(router.asPath); // Next Pages Router
`})}),`
`,(0,c.jsx)(t.h2,{id:`debugging`,children:`Debugging`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<SkyraSurvey consent={hasConsent} debug />
`})}),`
`,(0,c.jsx)(t.p,{children:`Enables Skyra's own debug logging and prints its diagnostic dump once. Logging from the SDK's own
initialisation is not captured. Note: the flag can only be set after the script has loaded, so nothing is logged
before consent.`}),`
`,(0,c.jsx)(t.h2,{id:`why-nothing-shows-up`,children:`Why nothing shows up`}),`
`,(0,c.jsxs)(t.p,{children:[`By far the most common cause is targeting. Skyra matches the hostname of a show rule by `,(0,c.jsx)(t.strong,{children:`exact equality`}),`,
with a leading `,(0,c.jsx)(t.code,{children:`www.`}),` as the only alias. `,(0,c.jsx)(t.code,{children:`localhost`}),` does not match `,(0,c.jsx)(t.code,{children:`app.localhost`}),`, and `,(0,c.jsx)(t.code,{children:`altinn.no`}),` does not
match any subdomain of it. Every hostname you want surveys on needs its own show rule in Skyra, including the
one you develop against.`]}),`
`,(0,c.jsxs)(t.p,{children:[`After that, check in order: that a survey is published and live, that `,(0,c.jsx)(t.code,{children:`consent`}),` is actually `,(0,c.jsx)(t.code,{children:`true`}),`, since
without it there is no script at all, and that the survey's own retake and retrigger timers have not already
been satisfied for this visitor.`]}),`
`,(0,c.jsx)(t.h2,{id:`cookies-to-register-in-your-cookie-banner`,children:`Cookies to register in your cookie banner`}),`
`,(0,c.jsx)(t.p,{children:`All three are first-party and functional.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`skyra.state`})}),` — visitor id and the status of each survey, so a survey that has been answered or
dismissed is not shown again. Lasts 365 days.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`skyra.<survey-slug>`})}),` — answers in progress while a survey is being filled out, so it can be started on
one page and finished on another. Session, and cleared when the survey is completed or closed.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:(0,c.jsx)(t.code,{children:`skyra._test`})}),` — verifies that cookies work at all. Momentary, deleted immediately after the check.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),n(),t()})))()}l();export{s as default};