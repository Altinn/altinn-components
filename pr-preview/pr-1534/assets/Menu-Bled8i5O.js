var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ak as s,a8 as e,r as c,C as o}from"./iframe-vf5ixicp.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-C-8-NIds.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-B0RnC2-I.js";import"./InformationSquare-BJ5Bdc_P.js";import"./Eye-BiGV9Bz2.js";import"./MenuHamburger-J7vmUDBw.js";import"./MenuGrid-lwMJt0Oe.js";import"./Buildings2-B6uHNjH6.js";import"./PersonGroup-DIrB8970.js";import"./Bell-ChCRL-WJ.js";import"./ClockDashed-6ExzCDgR.js";import"./Truck-BpBlVp4K.js";import"./Cog-5MhoDfeq.js";import"./Enter-Dc3tjUDk.js";import"./InboxFill-CYLfVKje.js";import"./PersonCircle-BCwyRNz8.js";import"./Globe-BpX0T04i.js";import"./EyeClosed-DmV_QnAo.js";import"./Archive-DbcxdYNi.js";import"./Trash-CZDlYxMK.js";import"./Bookmark-BKTXAXP-.js";import"./TeddyBear-BvS2zdXQ.js";import"./SearchField-Bd0XDH26.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-BVuRUbna.js";import"./MenuListItem-CAEf1Ujo.js";import"./MenuListDivider-Dq2LUqXu.js";import"./MenuItem-Bq_zImYP.js";import"./CheckboxUncheckedIcon-DBhuC2gp.js";import"./RadioUncheckedIcon-DbGRisVu.js";import"./ItemMedia-D4LlQINp.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./ItemLabel-ejbGYqwV.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./ItemControls-PrPzK3Yu.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./ChevronRight-CkHSJA7N.js";import"./FieldBase-DZXfv0yn.js";import"./Typography-BISKs74B.js";import"./Field-CWeGMxG4.js";import"./Label-B1ieeC55.js";import"./Input-AoWP1lt3.js";import"./useMenu-DOZ9EHkl.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
