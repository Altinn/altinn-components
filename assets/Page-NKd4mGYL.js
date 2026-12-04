var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-BzcUUwto.js";import"./PageMenu.stories-CJNLFsfG.js";import"./PageNav.stories-CXo8EDeG.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-Beqx3V8H.js";import"./ArrowRedo-BNjwxotT.js";import"./Eye-Sdx0aYan.js";import"./Archive-B9qnIp82.js";import"./Trash-BonSRoW6.js";import"./BreadcrumbsLink-DwTn-0ym.js";import"./ArrowRight-DeOLXJ3g.js";import"./ArrowLeft-BJwjhoD-.js";import"./Flex-Bs_vm4Hn.js";import"./ClockDashed-CIvnbpDx.js";import"./ContextMenu-DowKCQEn.js";import"./useDropdownMenuController-DX1iFbeW.js";import"./useIsDesktop-B9TMNZz0.js";import"./Dropdown-BS8fpJNG.js";import"./SearchField-X_fIncPy.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemMedia-DA5PUXxx.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./ItemLabel-B5qCtns1.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./ItemControls-pIpdIdSL.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./ChevronRight-DVYoaSTg.js";import"./FieldBase-CDTU3pkl.js";import"./Typography-BM0wOCHE.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";import"./useMenu-BNU9-_2e.js";import"./InformationSquare-BfcgpWfS.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
