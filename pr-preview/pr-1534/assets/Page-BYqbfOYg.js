var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ak as r,a8 as n,r as a}from"./iframe-vf5ixicp.js";import"./PageMenu.stories-BYZnryN1.js";import"./PageNav.stories-DUfeSc7b.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-BsDpwqWX.js";import"./ArrowRedo-DsQSZdRH.js";import"./Eye-BiGV9Bz2.js";import"./Archive-DbcxdYNi.js";import"./Trash-CZDlYxMK.js";import"./BreadcrumbsLink-DwjLehyx.js";import"./ArrowRight-GA0CH-Eh.js";import"./ArrowLeft-JTCTr_in.js";import"./Flex-0ngLpnct.js";import"./ClockDashed-6ExzCDgR.js";import"./ContextMenu-By5OZLvY.js";import"./useIsDesktop-DpJ1U1FR.js";import"./useDropdownMenuController-q8D_sibU.js";import"./Tooltip-wLb_8Axd.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./SearchField-Bd0XDH26.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-BVuRUbna.js";import"./MenuListItem-CAEf1Ujo.js";import"./MenuListDivider-Dq2LUqXu.js";import"./MenuItem-Bq_zImYP.js";import"./CheckboxUncheckedIcon-DBhuC2gp.js";import"./RadioUncheckedIcon-DbGRisVu.js";import"./ItemMedia-D4LlQINp.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./ItemLabel-ejbGYqwV.js";import"./ItemControls-PrPzK3Yu.js";import"./Badge-CGwnorrt.js";import"./ChevronRight-CkHSJA7N.js";import"./FieldBase-DZXfv0yn.js";import"./Typography-BISKs74B.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./Input-AoWP1lt3.js";import"./useMenu-DOZ9EHkl.js";import"./InformationSquare-BJ5Bdc_P.js";import"./Dropdown-DKGCOdxm.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
