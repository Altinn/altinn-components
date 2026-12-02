var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-DLfOOWTo.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-DR9oQnU2.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-C2iF-q1g.js";import"./InformationSquare-BYcAZg4a.js";import"./Eye-Bo7Zv-6n.js";import"./MenuHamburger-BkPXG8ES.js";import"./MenuGrid-DZHv46E0.js";import"./Buildings2-B8PNIsZY.js";import"./PersonGroup-BO0sH4Fa.js";import"./Bell-CuiftHBe.js";import"./ClockDashed-C-xV5Lua.js";import"./Truck-DgKCg2Wr.js";import"./Cog-DIBfBPcj.js";import"./Enter-qvSReCk4.js";import"./InboxFill-CPveyGqm.js";import"./Globe-C0al3WSP.js";import"./EyeClosed-CCkae7JU.js";import"./Archive-DGFtxfW5.js";import"./Trash-CnzACRv1.js";import"./Bookmark-BNe68UCv.js";import"./TeddyBear-Dp3g0Wt5.js";import"./SearchField-DGV22b5z.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-D0rmuYAE.js";import"./MenuListItem-BZTLUmfu.js";import"./MenuListDivider-sF-kGarB.js";import"./MenuItem-wuOZk8N2.js";import"./CheckboxUncheckedIcon-DyYULFBn.js";import"./RadioUncheckedIcon-D-OpABPE.js";import"./ItemMedia-C-jCNWZs.js";import"./Avatar-D9eLnEF_.js";import"./AvatarGroup-BsZkzLry.js";import"./ItemLabel-DZ7lG8ES.js";import"./Heading-bAQlfKwH.js";import"./useHighlightedText-D_NoUF1q.js";import"./ItemControls-B-UEFAL4.js";import"./Badge-BwbemHH6.js";import"./Tooltip-CJyjWeyZ.js";import"./ChevronRight-DmWnGY6n.js";import"./FieldBase-DToyecXt.js";import"./Typography-GQNxs2Vn.js";import"./Field-Bz_pfbKc.js";import"./Label-CdxN8hgX.js";import"./Input-qvejBfuA.js";import"./useMenu-QnBq3Cxf.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
`,e.jsx(n.h1,{id:"using-menus",children:"Using menus"}),`
`,e.jsxs(n.p,{children:["The menu component is the basis of all menus, including the ",e.jsx(n.code,{children:"GlobalMenu"}),". It is also part of ",e.jsx(n.code,{children:"Layout"})," as an optional local menu."]}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"Menu"})," by providing an array of ",e.jsx(n.code,{children:"items"})," and an optional ",e.jsx(n.code,{children:"groups"})," object. Items can be nested."]}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`import { Menu } from "@altinn/altinn-components";

return (
  <Menu groups={<MenuItemGroups>} items={<MenuItemProps[]>}>
);
`})}),`
`,e.jsx(n.h2,{id:"menuitem",children:"MenuItem"}),`
`,e.jsxs(n.p,{children:["The ",e.jsx(n.code,{children:"MenuItem"})," represent a single link. It must include at least a ",e.jsx(n.code,{children:"title"})," and an ",e.jsx(n.code,{children:"id"}),". Use ",e.jsx(n.code,{children:"icon"})," to emphasise meaning."]}),`
`,e.jsx(o,{of:p}),`
`,e.jsx(n.h3,{id:"creating-hiearchy",children:"Creating hiearchy"}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"groups"})," to divide the menu into logical parts which will be divided by a border."]}),`
`,e.jsxs(n.p,{children:["Use ",e.jsx(n.code,{children:"size"}),", and ",e.jsx(n.code,{children:"iconTheme"})," to create hierarchy."]}),`
`,e.jsxs(n.p,{children:["You can set defaults by using ",e.jsx(n.code,{children:"defaultItemSize"}),", and ",e.jsx(n.code,{children:"defaultIconTheme"})," on menu and groups."]}),`
`,e.jsx(o,{of:d}),`
`,e.jsx(n.h3,{id:"nesting-items",children:"Nesting items"}),`
`,e.jsx(n.p,{children:"Items can be nested."}),`
`,e.jsx(o,{of:a}),`
`,e.jsx(n.h2,{id:"menu-composition",children:"Menu composition"}),`
`,e.jsx(n.p,{children:"Under the hood, menus are constructed using multiple components."}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-tsx",children:`return (
    <MenuList>
      <MenuListItem>
        <MenuItem />
      </MenuListItem>
      <MenuListItem>
        <MenuItem />
        <MenuList>
          <MenuListItem>
            <MenuItem />
          </MenuListItem>
          <MenuListItem>
            <MenuItem />
          </MenuListItem>
        </MenuList>
      </MenuListItem>
    </MenuList>
);
`})})]})}i(r,"_createMdxContent");function re(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}i(re,"MDXContent");export{re as default};
