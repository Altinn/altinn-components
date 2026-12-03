var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-CS2a31VR.js";import"./PageMenu.stories-BMRRWzX6.js";import"./PageNav.stories-Cq-_Som2.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-C8RY5n1e.js";import"./ArrowRedo-CN9C9OSc.js";import"./Eye-CZUThL1f.js";import"./Archive-DS_A1Cz7.js";import"./Trash-DROnZ0ky.js";import"./BreadcrumbsLink-8voOgLGc.js";import"./ArrowRight-qKS9gwQK.js";import"./ArrowLeft-8Kb3ucPX.js";import"./Flex-ujql-u-R.js";import"./ClockDashed-DK0I8Hq2.js";import"./ContextMenu-oacGvjc-.js";import"./useDropdownMenuController-DDcLAPx4.js";import"./useIsDesktop-5jh3v3no.js";import"./Dropdown-B27qmHm4.js";import"./SearchField-D6ewJEq_.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemMedia-CXgNI3RQ.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./ItemLabel-DdXa5IgR.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./ItemControls-BruSQbB7.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./ChevronRight-QIAe1ayV.js";import"./FieldBase-B2bx557g.js";import"./Typography-BLsyzTEk.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./Input-Dn9WGicS.js";import"./useMenu-CCVX8wQh.js";import"./InformationSquare-CxRWPv8J.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
