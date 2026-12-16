var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ak as s,a8 as e,r as c,C as o}from"./iframe-BTWir5IU.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories--chFpR75.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-Ufbxt9Xn.js";import"./InformationSquare-D48Mi6zu.js";import"./Eye-CtotO0EE.js";import"./MenuHamburger-DWICWmJH.js";import"./MenuGrid-Ces2mNTA.js";import"./Buildings2-B76HL8z7.js";import"./PersonGroup-Da8bMjOG.js";import"./Bell-DCU8vCTk.js";import"./ClockDashed-BDeOGgRZ.js";import"./Truck-DR6sJu-i.js";import"./Cog-B-lJIF0z.js";import"./Enter-DRkDv4rG.js";import"./InboxFill-Bo_X_JHg.js";import"./PersonCircle-Dnkzs0yo.js";import"./Globe-Dd61XiML.js";import"./EyeClosed-DdryEeSb.js";import"./Archive-DCyUcnBO.js";import"./Trash-BGCgGCNc.js";import"./Bookmark-B3PXIp0Q.js";import"./TeddyBear-LjIaerZe.js";import"./SearchField-C11ztSZT.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CQYHff5R.js";import"./MenuListItem-05w-OoJX.js";import"./MenuListDivider-DCf5Fx7c.js";import"./MenuItem-BDG3wSDi.js";import"./CheckboxUncheckedIcon-B52L1R46.js";import"./RadioUncheckedIcon-BtuCqLJr.js";import"./ItemMedia-tzO42QIl.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./ItemLabel-CVFqvSsq.js";import"./Heading-BYAitL4A.js";import"./useHighlightedText-Di8H32Nj.js";import"./ItemControls-3BsU5SL9.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./ChevronRight-BTJafNW-.js";import"./FieldBase-tYeUXriI.js";import"./Typography-D5YFZi7K.js";import"./Field-BMnR9MT2.js";import"./Label-D_unGAQg.js";import"./Input-BrzBtY8k.js";import"./useMenu-bhKsPFib.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
