var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ak as s,a8 as e,r as c,C as o}from"./iframe-DVBLGhVg.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-ChewoZg2.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-Dl-V1PUg.js";import"./InformationSquare-hjlxqx6M.js";import"./Eye-CtZU5ieA.js";import"./MenuHamburger-CCISqoCL.js";import"./MenuGrid-BwtVBzEj.js";import"./Buildings2-owkS-ly3.js";import"./PersonGroup-CDd9upQi.js";import"./Bell-D14_Cs2t.js";import"./ClockDashed-C9Zx4_R0.js";import"./Truck-D7TLQFOf.js";import"./Cog-BcvliVog.js";import"./Enter-DppLFTJr.js";import"./InboxFill-b67XDziU.js";import"./PersonCircle-DemBQfVL.js";import"./Globe-D6-gh-iC.js";import"./EyeClosed-T4Mk2eD8.js";import"./Archive-B1Klpiu_.js";import"./Trash-B5cFuamu.js";import"./Bookmark-CrIzr0Tq.js";import"./TeddyBear-CGGTdz8o.js";import"./SearchField-dBcogpKr.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CuAP_JV3.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuListDivider-CUktSJI9.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ChevronRight-BT-5UNSI.js";import"./FieldBase-oBa-b773.js";import"./Typography-CtIZlnsm.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";import"./Input-B8Ap1BuG.js";import"./useMenu-SbZoRi0y.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
`})})]})}i(r,"_createMdxContent");function se(t={}){const{wrapper:n}={...s(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(r,{...t})}):r(t)}i(se,"MDXContent");export{se as default};
