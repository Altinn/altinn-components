var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ak as r,a8 as n,r as a}from"./iframe-BzTadBdq.js";import"./PageMenu.stories-C5QDc_Po.js";import"./PageNav.stories-DCUriekM.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-D2SyBvHb.js";import"./ArrowRedo-Ckdxw-Kp.js";import"./Eye-CPxQCgCD.js";import"./Archive-BNQmnO5o.js";import"./Trash-BLOrMhGD.js";import"./BreadcrumbsLink-C_Uj9OXr.js";import"./ArrowRight-DMS12S8a.js";import"./ArrowLeft-CkZoW0yI.js";import"./Flex-B7J249iH.js";import"./ClockDashed-DDiTluts.js";import"./ContextMenu-0sz373MH.js";import"./useDropdownMenuController-D3OpFsVF.js";import"./useIsDesktop-Deb3ax5o.js";import"./Dropdown-DHRmFiqW.js";import"./SearchField-nWw5PXzq.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C0b0fYnc.js";import"./MenuListItem-S9Ob5Z_V.js";import"./MenuListDivider-Ctffnw_r.js";import"./MenuItem-Dok3SMMS.js";import"./CheckboxUncheckedIcon-CaZ75IHu.js";import"./RadioUncheckedIcon-D2az9edA.js";import"./ItemMedia-KpN8XAMp.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./ItemLabel-BUzchRbU.js";import"./Heading-BITdvUGz.js";import"./useHighlightedText-BLLPlp4i.js";import"./ItemControls-DBUVt_su.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./ChevronRight-CX1ZbGgp.js";import"./FieldBase-BESwz8DA.js";import"./Typography-BuGsEQwU.js";import"./Field-BdhKfOzO.js";import"./Label-JBktm_6N.js";import"./Input-BEaeByHB.js";import"./useMenu-BEgBWHZn.js";import"./InformationSquare-BkO1UQvQ.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
