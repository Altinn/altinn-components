var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-DIxE6sJN.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-DOs3Ahpg.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-BGUinjqA.js";import"./InformationSquare-hgd4KLcH.js";import"./Eye-CY3GMliF.js";import"./MenuHamburger-CQJdYaSF.js";import"./MenuGrid-CNlsgRCV.js";import"./Buildings2-DpmTEjct.js";import"./PersonGroup-OOLfkAsd.js";import"./Bell-DQ-yU0ll.js";import"./ClockDashed-CxW07DIH.js";import"./Truck-COhwSH-d.js";import"./Cog-h0cx9L2O.js";import"./Enter-mWK2DrqP.js";import"./InboxFill-BjoP5SHb.js";import"./PersonCircle-CFJxMeWa.js";import"./Globe-D0ROy911.js";import"./EyeClosed-CF2kusvv.js";import"./Archive-vBDCQKiN.js";import"./Trash-50ADY9LI.js";import"./Bookmark-BYLYMVBd.js";import"./TeddyBear-BvcbDuDn.js";import"./SearchField-CxfZ9jBc.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-B6lLl18c.js";import"./MenuListItem-KtEBAQWS.js";import"./MenuListDivider-D4X4aEwM.js";import"./MenuItem-XDy4eHAx.js";import"./CheckboxUncheckedIcon-CjIw9U-3.js";import"./RadioUncheckedIcon-DQrXauJv.js";import"./ItemMedia-PeuHYno7.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./ItemLabel-Nes8ktrT.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./ItemControls-D0tQSuZO.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./ChevronRight-qfI7vi8E.js";import"./FieldBase-CiIjOp4M.js";import"./Typography-noJrwSoq.js";import"./Field-DniVPZ1n.js";import"./Label-CbZA5dIm.js";import"./Input-G8XgHgRJ.js";import"./useMenu-C2hva4q5.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
