var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-ECh6I65M.js";import"./PageMenu.stories-BoVoED0I.js";import"./PageNav.stories-BaSQqn0H.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-BlxFKgqC.js";import"./ArrowRedo-Be5dibJF.js";import"./Eye-CmH4HbkG.js";import"./Archive-D9nrJusy.js";import"./Trash-CqiiQaqC.js";import"./BreadcrumbsLink-BuNXWVtu.js";import"./ArrowRight-B-juwkjh.js";import"./ArrowLeft-DAZSjQ54.js";import"./Flex-Bi05-Rf6.js";import"./ClockDashed-C8Fh6mMt.js";import"./ContextMenu-BryKL7T1.js";import"./useDropdownMenuController-8zO2mhaY.js";import"./useIsDesktop-C0ADKRyu.js";import"./Dropdown-BisUZhJB.js";import"./SearchField-qwcJV716.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemMedia-5BF0NOYS.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./ItemLabel-B6_-4FO9.js";import"./Heading-lWNBrLrt.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./ItemControls-CFTXq8QA.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ChevronRight-CJJwH2do.js";import"./FieldBase-B5WtmU8r.js";import"./Typography-B5fIEvsu.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./Input-DOv10o5l.js";import"./useMenu-C6fE-NuO.js";import"./InformationSquare-x_Jk96M-.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
`,n.jsx(e.h1,{id:"building-pages",children:"Building pages"}),`
`,n.jsxs(e.p,{children:["Build pages using ",n.jsx(e.code,{children:"PageBase"})," and specific components or general purpose components like ",n.jsx(e.code,{children:"Section"})," and ",n.jsx(e.code,{children:"Heading"})," to divide and create hierarchy."]}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`return (
  <PageBase>
    <PageNav />
    <Heading siz="xl" />
    <Section>
      <Heading siz="lg" />
    </Section>
    <Section>
      <Heading siz="lg" />
    </Section>
  </PageBase>
);
`})}),`
`,n.jsx(e.h2,{id:"section-list-and-grid",children:"Section, List and Grid"}),`
`,n.jsxs(e.p,{children:["Layout components share similar props for ",n.jsx(e.code,{children:"color"}),", ",n.jsx(e.code,{children:"size"}),", which is inherited to it's children."]}),`
`,n.jsxs(e.p,{children:["Use ",n.jsx(e.code,{children:"Section"})," to divide pages into appropriate pieces. Section can be extended using ",n.jsx(e.code,{children:"padding"})," and ",n.jsx(e.code,{children:"spacing"})," props."]}),`
`,n.jsxs(e.p,{children:["Use ",n.jsx(e.code,{children:"List"})," and ",n.jsx(e.code,{children:"Grid"})," to present content in lists or grid, respectively. Both have a default ",n.jsx(e.code,{children:"spacing"}),", relative to it's ",n.jsx(e.code,{children:"size"}),"."]}),`
`,n.jsxs(e.p,{children:["If none of these works, you can use ",n.jsx(e.code,{children:"Flex"}),", which is a general purpose layout component, containing shared props and styles that are used to build more specific components."]}),`
`,n.jsx(e.h2,{id:"heading-and-typography",children:"Heading and Typography"}),`
`,n.jsxs(e.p,{children:["Use ",n.jsx(e.code,{children:"Heading"})," for headings. Use ",n.jsx(e.code,{children:"Typography"})," for bodytext including paragraphs, lists, and headings."]}),`
`,n.jsx(e.h2,{id:"list-pages",children:"List pages"}),`
`,n.jsx(e.p,{children:"Pages that contains lists of objects, for example a list of accounts or users."}),`
`,n.jsx(e.pre,{children:n.jsx(e.code,{className:"language-tsx",children:`return (
  <PageBase>
    <PageNav breadcrumbs />
    <Heading siz="xl" />
    <Toolbar />
    <List />
  </PageBase>
);
`})}),`
`,n.jsx(e.h2,{id:"dashboards",children:"Dashboards"}),`
`,n.jsx(e.p,{children:"Dashboard pages, used as a starting point for an area that focuses on a single person or company."}),`
`,n.jsx(e.h2,{id:"settings-pages",children:"Settings pages"}),`
`,n.jsx(e.p,{children:"Pages with settings, divided into groups."}),`
`,n.jsx(e.h2,{id:"content-pages",children:"Content pages"}),`
`,n.jsx(e.p,{children:"Articles, topics and other pages with content."})]})}s(o,"_createMdxContent");function Z(i={}){const{wrapper:e}={...r(),...i.components};return e?n.jsx(e,{...i,children:n.jsx(o,{...i})}):o(i)}s(Z,"MDXContent");export{Z as default};
