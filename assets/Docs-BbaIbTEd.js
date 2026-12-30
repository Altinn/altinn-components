import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,on as i,qt as a}from"./iframe-DOKdghws.js";function o(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,ul:`ul`,...a(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(r,{title:`Demo`}),`
`,(0,c.jsx)(t.h1,{id:`demo`,children:`Demo`}),`
`,(0,c.jsx)(t.p,{children:`The demos are full pages built only from components in this library. They show how the components fit together in real Altinn flows: layout, navigation, account switching, lists, dialogs and settings. Use them to see composition and behaviour across pages. For props and variants, use the component stories.`}),`
`,(0,c.jsx)(t.h2,{id:`the-scenario`,children:`The scenario`}),`
`,(0,c.jsx)(t.p,{children:`All demos share one scenario. A person, Mathias Dyngeland, is logged in and can act on behalf of several other actors: other people, companies and some deleted units. Switching account in the header updates menus, colours and content across the demo.`}),`
`,(0,c.jsxs)(t.p,{children:[`The pages are linked. Menu items, breadcrumbs and links move between demo stories, and the selected account follows along through the `,(0,c.jsx)(t.code,{children:`accountId`}),` URL parameter. Open a demo in its own tab (the "Open canvas in new tab" button) to click through it like a real site.`]}),`
`,(0,c.jsx)(t.h2,{id:`demos`,children:`Demos`}),`
`,(0,c.jsx)(t.h3,{id:`inbox`,children:`Inbox`}),`
`,(0,c.jsxs)(t.p,{children:[`The end user's inbox, based on `,(0,c.jsx)(t.code,{children:`DialogList`}),`, `,(0,c.jsx)(t.code,{children:`Dialog`}),` and `,(0,c.jsx)(t.code,{children:`Toolbar`}),`. It covers the inbox page with filters, opening a dialog, the seen-by log and activity log modals, search with highlighted hits, and the empty states for each folder. Two stories show messages on top of the inbox: one with the cookie banner and survey, and one with a notification above the dialog list.`]}),`
`,(0,c.jsxs)(t.p,{children:[`The folder pages the inbox menu links to (Drafts, Sent, Archive, Trash) live in `,(0,c.jsx)(t.a,{href:`?path=/story/inbox-inboxpage--inbox`,children:`Inbox/InboxPage`}),`.`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/demo-inbox--inbox-page`,children:`Open the inbox demo`})}),`
`,(0,c.jsx)(t.h3,{id:`profile`,children:`Profile`}),`
`,(0,c.jsxs)(t.p,{children:[`The end user's own profile. It covers a dashboard, accounts the user can act for (`,(0,c.jsx)(t.code,{children:`AccountList`}),`), notification settings and saved searches (`,(0,c.jsx)(t.code,{children:`SettingsList`}),`), and a personal activity log. See `,(0,c.jsx)(t.a,{href:`?path=/docs/demo-profile--docs`,children:`Demo/Profile`}),` for a walkthrough of each page.`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/demo-profile--dashboard-page`,children:`Open the profile demo`})}),`
`,(0,c.jsx)(t.h3,{id:`admin`,children:`Admin`}),`
`,(0,c.jsxs)(t.p,{children:[`Administration on behalf of a company: a dashboard (`,(0,c.jsx)(t.code,{children:`Dashboard`}),`), users and access, settings and an activity log. Several pages are placeholders that only show the layout and heading.`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/demo-admin--dashboard-page`,children:`Open the admin demo`})}),`
`,(0,c.jsx)(t.h3,{id:`portal`,children:`Portal`}),`
`,(0,c.jsxs)(t.p,{children:[`Public information pages: front page, search, category, topic, service and article pages. They are built with `,(0,c.jsx)(t.code,{children:`Article`}),`, `,(0,c.jsx)(t.code,{children:`SearchItem`}),` and the page layout components.`]}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/demo-portal--home`,children:`Open the portal demo`})}),`
`,(0,c.jsx)(t.h3,{id:`error-pages`,children:`Error pages`}),`
`,(0,c.jsx)(t.p,{children:`Error and status pages: page not found, unknown error, down for maintenance and logged out. Some variants include contact information.`}),`
`,(0,c.jsx)(t.p,{children:(0,c.jsx)(t.a,{href:`?path=/story/demo-error--page-not-found`,children:`Open the error pages`})}),`
`,(0,c.jsx)(t.h2,{id:`where-the-code-lives`,children:`Where the code lives`}),`
`,(0,c.jsxs)(t.ul,{children:[`
`,(0,c.jsxs)(t.li,{children:[`Demo stories: `,(0,c.jsx)(t.code,{children:`lib/stories/`})]}),`
`,(0,c.jsxs)(t.li,{children:[`Data and hooks that drive them (`,(0,c.jsx)(t.code,{children:`useInbox`}),`, `,(0,c.jsx)(t.code,{children:`useProfile`}),`, `,(0,c.jsx)(t.code,{children:`useAdmin`}),` and others): `,(0,c.jsx)(t.code,{children:`examples/`})]}),`
`]}),`
`,(0,c.jsx)(t.p,{children:`Demo stories are not part of the screenshot tests. Visual regressions are caught in the component stories.`})]})}function s(e={}){let{wrapper:t}={...a(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=i(),n(),t()})))()}l();export{s as default};