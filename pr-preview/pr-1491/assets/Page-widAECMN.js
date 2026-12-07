var t=Object.defineProperty;var s=(i,e)=>t(i,"name",{value:e,configurable:!0});import{ah as r,a7 as n,r as a}from"./iframe-DihyAqWX.js";import"./PageMenu.stories-JOuXdCsz.js";import"./PageNav.stories-DMsr_ADg.js";import"./preload-helper-Cc2_yIPf.js";import"./PageMenu-CFcsH9-G.js";import"./ArrowRedo-N7W5h16Z.js";import"./Eye-B7o1nF_O.js";import"./Archive-ClFujsZA.js";import"./Trash-BlzOilLP.js";import"./BreadcrumbsLink-B5STu3wH.js";import"./ArrowRight-CqCoVgcD.js";import"./ArrowLeft-BD9V1ada.js";import"./Flex-Wj_cjTuc.js";import"./ClockDashed-Cr0zJbHf.js";import"./ContextMenu-CXFr_amS.js";import"./useDropdownMenuController-CC3-2dU8.js";import"./useIsDesktop-LM_py2lr.js";import"./Dropdown-Y_xshAVR.js";import"./SearchField-Cuc7WkFD.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DHUD4Vo8.js";import"./MenuListItem-BE67jGEV.js";import"./MenuListDivider-BiwZMeKw.js";import"./MenuItem-D5DULfCz.js";import"./CheckboxUncheckedIcon-UPnnsFrZ.js";import"./RadioUncheckedIcon-B_ukpwze.js";import"./ItemMedia-sfZQjtmf.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./ItemLabel-Bx-AmqLg.js";import"./Heading-D_1Tn1SN.js";import"./useHighlightedText-DID1XEzP.js";import"./ItemControls-O-PahTe7.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./ChevronRight-CiG2nsUe.js";import"./FieldBase-DIG_rA8b.js";import"./Typography-Bk23k_1J.js";import"./Field-CIF0_d9C.js";import"./Label-DRG2RCpC.js";import"./Input-C91v5KXB.js";import"./useMenu-4TzedGa1.js";import"./InformationSquare-DRLl7I6M.js";function o(i){const e={code:"code",h1:"h1",h2:"h2",p:"p",pre:"pre",...r(),...i.components};return n.jsxs(n.Fragment,{children:[n.jsx(a,{title:"Page"}),`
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
