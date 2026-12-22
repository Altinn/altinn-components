var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ak as r,a8 as n,r as a}from"./iframe-BxCoyIs_.js";import"./PageMenu.stories-Clst-Cps.js";import"./PageNav.stories-C6TGMp-e.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-BSRKrRP1.js";import"./ArrowRedo-BWgGhRfn.js";import"./Eye-BzEBgQq0.js";import"./Archive-DH5dOZ4A.js";import"./Trash-DUyzJppA.js";import"./BreadcrumbsLink-BVLM7fqu.js";import"./ArrowRight-D1ZtNrLx.js";import"./ArrowLeft-C3nKaTd0.js";import"./Flex-B5PwQ_Hx.js";import"./ClockDashed-rF2lrQBN.js";import"./ContextMenu-Cp9W1lxn.js";import"./useIsDesktop-BFkgQPbY.js";import"./useDropdownMenuController-CKoWE0OF.js";import"./Tooltip-CpzW5bfS.js";import"./Heading-DfmWh6wM.js";import"./useHighlightedText-Qh0BUsG-.js";import"./SearchField-Ds2uNgy9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-2-Zrn1Q1.js";import"./MenuListItem-CC3SIzxm.js";import"./MenuListDivider-DtyMISI_.js";import"./MenuItem-BbWwZaBH.js";import"./CheckboxUncheckedIcon-CjuPy8PH.js";import"./RadioUncheckedIcon-BqtOxfQS.js";import"./ItemMedia-CKSKVAgQ.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./ItemLabel-BitCzs0t.js";import"./ItemControls-CaDfuafy.js";import"./Badge-CO6Ai-nU.js";import"./ChevronRight-wZzul9rX.js";import"./FieldBase-C0bAuMr5.js";import"./Typography-Bj0Txfqu.js";import"./Field-Cwjek9b9.js";import"./Label-BqAjkkMF.js";import"./Input-DA5jXNk5.js";import"./useMenu-CLc_5E8k.js";import"./InformationSquare-C8OVTauH.js";import"./Dropdown-CryxYq4e.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
