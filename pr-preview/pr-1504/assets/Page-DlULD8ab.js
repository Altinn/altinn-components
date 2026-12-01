var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-Dco0di1j.js";import"./PageMenu.stories-B1hsBs8I.js";import"./PageNav.stories-C9A6xMce.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-BCKMqXLT.js";import"./ArrowRedo--cCz0u6x.js";import"./Eye-Di8v19Yq.js";import"./Archive-DoGzDwRi.js";import"./Trash-cJmIrt6v.js";import"./BreadcrumbsLink-Hz76DpLb.js";import"./ArrowRight-BjAj7ti7.js";import"./ArrowLeft-PNTKgfN6.js";import"./Flex--o8rF4Wy.js";import"./ClockDashed-BQHoBtmK.js";import"./ContextMenu-Dz-cIUE4.js";import"./useDropdownMenuController-DDmAB5Xt.js";import"./useIsDesktop-DrXvhhH2.js";import"./Dropdown-BbAv445k.js";import"./SearchField-GFcZj_cK.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CAQ62fkx.js";import"./MenuListItem-Cx0h3iSu.js";import"./MenuListDivider-CJq5udc5.js";import"./MenuItem-C1LnkklH.js";import"./CheckboxUncheckedIcon-BFGR-mNA.js";import"./RadioUncheckedIcon-BR7qKZO8.js";import"./ItemMedia-Dwmmd4DH.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./ItemLabel-CYYo2SKR.js";import"./Heading-B4iGsUnd.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./ItemControls-BNlFsRCI.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./ChevronRight-ZMrYTcry.js";import"./FieldBase-D2mj6boJ.js";import"./Typography-DA2g1LY9.js";import"./Field-BOJQ2Tg0.js";import"./Label-BDdVlm45.js";import"./Input-zsGNk5_W.js";import"./useMenu-DJbmm7ym.js";import"./InformationSquare-D06BZeVJ.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
