var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-B6iwKedt.js";import"./PageMenu.stories-CzETBiry.js";import"./PageNav.stories-zi85I5iM.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-afmSNaMH.js";import"./ArrowRedo-BuLzsIhV.js";import"./Eye-DloYc28w.js";import"./Archive-eu862iXM.js";import"./Trash-El968SM3.js";import"./BreadcrumbsLink-swE0O2Ba.js";import"./ArrowRight-CbG3UiBr.js";import"./ArrowLeft-Dst1w7g3.js";import"./Flex-y3-eMD-G.js";import"./ClockDashed-Bbl6g8Pp.js";import"./ContextMenu-Dx72JB1z.js";import"./useDropdownMenuController-CZAYwR-D.js";import"./useIsDesktop-D7Cs0yoo.js";import"./Dropdown-BFfJqTmu.js";import"./SearchField-dRxBYohk.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-BIlR2xci.js";import"./MenuListItem-CMmRee70.js";import"./MenuListDivider-BsXKLt7q.js";import"./MenuItem-B-sB76nL.js";import"./CheckboxUncheckedIcon-Circa_tP.js";import"./RadioUncheckedIcon-DItC03dI.js";import"./ItemMedia-BWEUuc1i.js";import"./Avatar-5ivDjl-K.js";import"./AvatarGroup-dqyCW4BS.js";import"./ItemLabel-qWQOuqYj.js";import"./Heading-BebmQBgg.js";import"./useHighlightedText-BHdvJxgd.js";import"./ItemControls-DH1Ow-iH.js";import"./Badge-CIk8bY_6.js";import"./Tooltip-DGGcDpA_.js";import"./ChevronRight-Cdc7z9z8.js";import"./FieldBase-DMZKi0Lq.js";import"./Typography-BHUkz2b-.js";import"./Field-DfoZn5zL.js";import"./Label-CqCTJGli.js";import"./Input-bLCZsqVX.js";import"./useMenu-BQk-oRNT.js";import"./InformationSquare-uNX7EDFk.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
