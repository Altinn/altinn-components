var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-gBb7SvVZ.js";import"./PageMenu.stories-CoutfcSK.js";import"./PageNav.stories-KRfv4uAt.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-Cr6j5VL7.js";import"./ArrowRedo-kphYttSy.js";import"./Eye-HoT0A2Em.js";import"./Archive-Bf0F_KQi.js";import"./Trash-DxTpDjEn.js";import"./BreadcrumbsLink-AYbfNG8n.js";import"./ArrowRight-XzJ4z0tL.js";import"./ArrowLeft-bp1zLnZ6.js";import"./Flex-KeFZ3m2G.js";import"./ClockDashed-D7Q_kP1j.js";import"./ContextMenu-DpgPrU9i.js";import"./useDropdownMenuController-CWCxiMYh.js";import"./useIsDesktop-C0DuHpd2.js";import"./Dropdown-NvlEZ_2n.js";import"./SearchField-1aQcExU6.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-B4hoj0if.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemMedia-cuVCZBQu.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./ItemLabel-rX6TMdca.js";import"./Heading-CfeHhzT8.js";import"./useHighlightedText-DVjhMGgU.js";import"./ItemControls-CxBwRPmj.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./ChevronRight-DBjTZtqt.js";import"./FieldBase-DH0e8zYg.js";import"./Typography-B6OxEua6.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./useMenu-CyKiI9VU.js";import"./InformationSquare-BaYI_bPo.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
