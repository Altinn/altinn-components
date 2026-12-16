var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ak as r,a8 as n,r as a}from"./iframe-C2Q_LPYE.js";import"./PageMenu.stories-DTpyQ_sU.js";import"./PageNav.stories-_nyYAIZC.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-DuqADHfx.js";import"./ArrowRedo-CqOkehH-.js";import"./Eye-XkM1QOQH.js";import"./Archive-CmsKnJhp.js";import"./Trash-QP_GSeRk.js";import"./BreadcrumbsLink-DumQ1u2C.js";import"./ArrowRight-BbziqHoB.js";import"./ArrowLeft-D4oKIr5U.js";import"./Flex-Bza4r2_t.js";import"./ClockDashed-ZVo17nqf.js";import"./ContextMenu-D5nxrQd0.js";import"./useDropdownMenuController-Dpe8Tluq.js";import"./useIsDesktop-DTBTz6bQ.js";import"./Dropdown-CDHmSCAm.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./MenuListItem-CfxghX8W.js";import"./MenuListDivider-HcAqsnL5.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemMedia-CuHxQThG.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./ItemLabel-Dgfu3sdN.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ItemControls-T0Bic9HU.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./ChevronRight-DYTi8OSu.js";import"./FieldBase-CsDqjFV-.js";import"./Typography-DsqxghWf.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./Input-DSYzzJrp.js";import"./useMenu-C_wwKOmU.js";import"./InformationSquare-Cg9-DvHn.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
