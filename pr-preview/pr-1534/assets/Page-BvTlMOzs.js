var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ak as r,a8 as n,r as a}from"./iframe-CXSTY4GO.js";import"./PageMenu.stories-CskQQGBM.js";import"./PageNav.stories-CosqFSMm.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-BDUXmNKu.js";import"./ArrowRedo-Vb_lSwYL.js";import"./Eye-B49etBEC.js";import"./Archive-DYnTIrWq.js";import"./Trash-_xrySjAw.js";import"./BreadcrumbsLink-D1GHIbBA.js";import"./ArrowRight-Cw1amM8g.js";import"./ArrowLeft-CTUY7hYf.js";import"./Flex-SE6cyl0R.js";import"./ClockDashed-CzUDmXmP.js";import"./ContextMenu-DvhN4mBz.js";import"./useIsDesktop-BwH1CXJ2.js";import"./useDropdownMenuController-BUYTvkVM.js";import"./Tooltip-jIhXyOsp.js";import"./Heading-J3v0ddBB.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./SearchField-Bo-Fkifi.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuListDivider-BTI4_pAi.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemMedia-DZQpd6Zi.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./ItemLabel-DBXSYi53.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./ChevronRight-DNV60ifM.js";import"./FieldBase-CVemBh0X.js";import"./Typography-Domm4JoP.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Input-D70xpeYy.js";import"./useMenu-BQEAYqG9.js";import"./InformationSquare-B0wuiw1o.js";import"./Dropdown-Df5PcAFj.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
