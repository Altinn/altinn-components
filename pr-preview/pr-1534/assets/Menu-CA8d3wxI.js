var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ak as s,a8 as e,r as c,C as o}from"./iframe-5yZXLsCU.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-CZqKxYXj.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-CsRIUwie.js";import"./InformationSquare-ZM1GPCpz.js";import"./Eye-B0ApaxLQ.js";import"./MenuHamburger-LpaQuImc.js";import"./MenuGrid-BtwtKtb5.js";import"./Buildings2-Ds79e1Yp.js";import"./PersonGroup-C1q8GdYH.js";import"./Bell-CFZyfK1S.js";import"./ClockDashed-DmoJbrTD.js";import"./Truck-BU4U0MUB.js";import"./Cog-CGsizSnQ.js";import"./Enter-CxNBryhB.js";import"./InboxFill-DC01zKRR.js";import"./PersonCircle-C-UPAEeg.js";import"./Globe-DOVgU20j.js";import"./EyeClosed-ki3k3zAY.js";import"./Archive-DIKYk-aR.js";import"./Trash-BAS-m6nX.js";import"./Bookmark-DJt3OTDL.js";import"./TeddyBear-BiJ7iR_u.js";import"./SearchField-vNKW2N4-.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C1X3QZ4I.js";import"./MenuListItem-I9czK1bA.js";import"./MenuListDivider-rsWtrxQK.js";import"./MenuItem-C6shhSTl.js";import"./CheckboxUncheckedIcon-CVXZl9zj.js";import"./RadioUncheckedIcon-D8tTBzt1.js";import"./ItemMedia-Cdo595oZ.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./ItemLabel-BiPW6C0I.js";import"./Heading-Dn2N-Adq.js";import"./useHighlightedText-B44OQ3yR.js";import"./ItemControls-CKgypSVU.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./ChevronRight-C4lcAH7c.js";import"./FieldBase-CZgeNdkP.js";import"./Typography-biBoiuDU.js";import"./Field-BCofbOvq.js";import"./Label-C__9-rRv.js";import"./Input-DbnvT-KQ.js";import"./useMenu-HAaFAGy9.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
