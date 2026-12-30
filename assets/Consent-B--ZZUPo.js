import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,on as i,qt as a}from"./iframe-DOKdghws.js";function o(e){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Surveys and consent/Cookie consent`}),`
`,(0,c.jsx)(t.h1,{id:`cookie-consent`,children:`Cookie consent`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`useConsent`}),` reads and writes the shared Altinn consent cookie. It resolves the environment's cookie domain
itself, so an application never has to know about domains or the value format.`]}),`
`,(0,c.jsx)(t.p,{children:`Every instance shares one store, so a banner and the components gated by it stay in sync without a provider
above them, including where there is no common React root.`}),`
`,(0,c.jsx)(t.h2,{id:`usage`,children:`Usage`}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`import { SkyraSurvey, useConsent } from "@altinn/altinn-components";

const { consent, isAnswered, acceptAll, rejectAll } = useConsent();

return (
  <>
    <SkyraSurvey consent={consent.statistics} />
    {!isAnswered && <CookieBanner onAccept={acceptAll} onReject={rejectAll} />}
  </>
);
`})}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`consent.statistics`}),` — boolean, true only when granted. This is the one to gate on.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`status.statistics`}),` — `,(0,c.jsx)(t.code,{children:`granted`}),`, `,(0,c.jsx)(t.code,{children:`denied`}),` or `,(0,c.jsx)(t.code,{children:`unknown`}),`. `,(0,c.jsx)(t.code,{children:`unknown`}),` means the user has not answered.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`isAnswered`}),` — false until every category has an answer. Show the banner while it is false.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`setConsent({ statistics: true })`}),` — answers specific categories. `,(0,c.jsx)(t.code,{children:`acceptAll`}),` and `,(0,c.jsx)(t.code,{children:`rejectAll`}),` cover the rest.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.code,{children:`clear()`}),` — deletes the cookie, so nothing is answered and the banner comes back.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`A boolean cannot express all three states, which is why the banner is driven by `,(0,c.jsx)(t.code,{children:`isAnswered`}),` rather than by
`,(0,c.jsx)(t.code,{children:`consent`}),`. Anything unanswered, malformed or stale reads as `,(0,c.jsx)(t.code,{children:`unknown`}),`, so an ambiguous cookie asks again
instead of assuming an answer.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-banner`,children:`The banner`}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`CookieBanner`}),` is the question itself. It renders whenever it is mounted and never reads the cookie, so the
application decides when to show it — normally while `,(0,c.jsx)(t.code,{children:`isAnswered`}),` is false, as above.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`onAccept`}),` and `,(0,c.jsx)(t.code,{children:`onReject`}),` are the only required props. Everything else has a default.`]}),`
`,(0,c.jsxs)(t.p,{children:[`With `,(0,c.jsx)(t.code,{children:`Layout`}),`, pass it as the `,(0,c.jsx)(t.code,{children:`cookieBanner`}),` prop rather than rendering it yourself. `,(0,c.jsx)(t.code,{children:`Layout`}),` puts it before
the rest of the page, so the question comes first both on screen and in reading order:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`const { isAnswered, acceptAll, rejectAll } = useConsent();

<Layout {...layout} cookieBanner={isAnswered ? undefined : { onAccept: acceptAll, onReject: rejectAll }}>
  {children}
</Layout>;
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The prop takes the banner's own props, so everything below applies to it unchanged. Leaving it out is what
hides the banner, which is why the answered case passes `,(0,c.jsx)(t.code,{children:`undefined`}),`.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Without `,(0,c.jsx)(t.code,{children:`Layout`}),`, render it standalone, before anything else of content:`]}),`
`,(0,c.jsx)(t.pre,{children:(0,c.jsx)(t.code,{className:`language-tsx`,children:`<>
  {!isAnswered && <CookieBanner onAccept={acceptAll} onReject={rejectAll} />}
  <main>{children}</main>
</>
`})}),`
`,(0,c.jsxs)(t.p,{children:[`The text follows the `,(0,c.jsx)(t.code,{children:`languageCode`}),` set on `,(0,c.jsx)(t.code,{children:`RootProvider`}),`, in bokmål, nynorsk and English. Bokmål is the
fallback, so a banner rendered without a `,(0,c.jsx)(t.code,{children:`RootProvider`}),` still reads correctly.`]}),`
`,(0,c.jsxs)(t.p,{children:[`Each string can still be replaced, for an application that brings its own translations: `,(0,c.jsx)(t.code,{children:`heading`}),`,
`,(0,c.jsx)(t.code,{children:`description`}),` and `,(0,c.jsx)(t.code,{children:`necessaryText`}),` take a node as well as a string, and `,(0,c.jsx)(t.code,{children:`acceptLabel`}),` and `,(0,c.jsx)(t.code,{children:`rejectLabel`}),` are
`,(0,c.jsx)(t.code,{children:`Ja`}),` and `,(0,c.jsx)(t.code,{children:`Nei`}),`. Replacing `,(0,c.jsx)(t.code,{children:`necessaryText`}),` drops its trailing link, so pass a node if you want to keep one.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`necessaryUrl`}),` is where that trailing link points, https://info.altinn.no/om-altinn/personvern/ by default.`]}),`
`,(0,c.jsx)(t.h2,{id:`withdrawing-versus-resetting`,children:`Withdrawing versus resetting`}),`
`,(0,c.jsx)(t.p,{children:`These are different things, and a settings page usually wants the first.`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Withdraw consent`}),` is `,(0,c.jsx)(t.code,{children:`rejectAll()`}),`, or `,(0,c.jsx)(t.code,{children:`setConsent({ statistics: false })`}),` for one category. It records a
denial: tracking stops, cookies set under the old answer should be cleaned up, and the user is not asked
again. This is what a "withdraw consent" control in a privacy page should do.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Reset`}),` is `,(0,c.jsx)(t.code,{children:`clear()`}),`. It deletes the cookie entirely, so the user counts as never having answered and the
banner appears on the next page view. Useful for a "ask me again" control and for testing.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[`Reaching for `,(0,c.jsx)(t.code,{children:`clear()`}),` on a withdraw button means the banner returns on every visit, which is worse for the
user and is not what withdrawing requires.`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`clear()`}),` deletes the cookie at the two scopes this module writes, the environment's shared domain and
host-only. It deliberately does not walk up to parent domains, so resetting in a test environment cannot
remove the production answer. The consequence is that on a host under `,(0,c.jsx)(t.code,{children:`tt02.altinn.no`}),` a production cookie
stays visible and the reset appears not to take.`]}),`
`,(0,c.jsx)(t.h2,{id:`the-cookie`,children:`The cookie`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Name`}),` `,(0,c.jsx)(t.code,{children:`altinn-consent`}),`, on the environment's shared domain, so an answer given in one Altinn application
applies to the others.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Value`}),` a raw, unencoded query string, currently `,(0,c.jsx)(t.code,{children:`v=1&statistics=granted`}),`. Write it raw; a
percent-encoded value is still read, but only as a fallback for helpers that encode by default.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Attributes`}),` `,(0,c.jsx)(t.code,{children:`Path=/`}),`, `,(0,c.jsx)(t.code,{children:`SameSite=Lax`}),`, `,(0,c.jsx)(t.code,{children:`Secure`}),` over https, and a one year `,(0,c.jsx)(t.code,{children:`Max-Age`}),`. Not `,(0,c.jsx)(t.code,{children:`HttpOnly`}),`, so
it is a user preference and never an authorisation signal.`]}),`
`,(0,c.jsxs)(t.li,{children:[(0,c.jsx)(t.strong,{children:`Domain`}),` `,(0,c.jsx)(t.code,{children:`.altinn.no`}),` in production, `,(0,c.jsx)(t.code,{children:`.tt02.altinn.no`}),`, `,(0,c.jsx)(t.code,{children:`.at23.altinn.cloud`}),` and `,(0,c.jsx)(t.code,{children:`.yt01.altinn.cloud`}),` in
test. The leading dot is legacy syntax, not a wildcard. Unrecognised hosts, including localhost and preview
deployments, get a host-only cookie.`]}),`
`]}),`
`,(0,c.jsxs)(t.p,{children:[(0,c.jsx)(t.code,{children:`v`}),` is the policy version. A cookie written by an older version counts as unanswered, which is how a
re-consent is forced. Unknown keys are ignored, so an application that adds a category does not invalidate
the answer for the categories other applications already understand — adding a category is not a reason to
bump `,(0,c.jsx)(t.code,{children:`v`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:`Because a host in a test environment also matches the production domain, the same cookie name can appear
twice with no way to tell which domain each value came from. Values that disagree resolve to the most
restrictive one.`})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),n(),t()})))()}l();export{s as default};