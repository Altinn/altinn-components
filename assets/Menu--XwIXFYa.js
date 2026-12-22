var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ak as s,a8 as e,r as c,C as o}from"./iframe-CPORVPK8.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-BtHtwz6q.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-B9evdnqS.js";import"./InformationSquare-wr03nNe7.js";import"./Eye-rpH7RNJ8.js";import"./MenuHamburger-BzVKTcOf.js";import"./MenuGrid-DnzRra0M.js";import"./Buildings2-2MjPB9GA.js";import"./PersonGroup-Di1lkGHv.js";import"./Bell-DRV3Dvb9.js";import"./ClockDashed-DgDBL9oJ.js";import"./Truck-CGJJHjnV.js";import"./Cog-BzSyBlnb.js";import"./Enter-HHyDzvX7.js";import"./InboxFill-CsSy5gDm.js";import"./PersonCircle-BWG58qie.js";import"./Globe-Dy2D5JpD.js";import"./EyeClosed-DzSwGr2o.js";import"./Archive-CNBbeuRx.js";import"./Trash-BLT6MnZP.js";import"./Bookmark-BW1hKknd.js";import"./TeddyBear-8RagRaTr.js";import"./SearchField-BJ1FRK4R.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DYrOsvRO.js";import"./MenuListItem-CCxAdjBk.js";import"./MenuListDivider-HYp2ZsUB.js";import"./MenuItem-xZUqruUB.js";import"./CheckboxUncheckedIcon-CAfYvaqf.js";import"./RadioUncheckedIcon-VQ154gOV.js";import"./ItemMedia-QEOLLv-5.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./ItemLabel-Bt-oP6Lw.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ItemControls-B_hKk4pk.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./ChevronRight-B3aTFaX6.js";import"./FieldBase-BTuCbr1j.js";import"./Typography-Br8UBFzc.js";import"./Field-BNuI9Ygy.js";import"./Label-CbefJ57X.js";import"./Input-TVY7jdwj.js";import"./useMenu-ClkFUWOv.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
