var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-C46QQvZW.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-DY5HTsJo.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-OR8DZFwz.js";import"./InformationSquare-DqNocXis.js";import"./Eye-DjLRY3EI.js";import"./MenuHamburger-Du3Par1p.js";import"./MenuGrid-B4dET9N5.js";import"./Buildings2-BbbdiN1N.js";import"./PersonGroup-BoojS7QT.js";import"./Bell-DgjepiXi.js";import"./ClockDashed-BFRp5G6t.js";import"./Truck-C48qpOmS.js";import"./Cog-C_HG2n5m.js";import"./Enter-BuBOl-3t.js";import"./InboxFill-BYGs9OOM.js";import"./PersonCircle-dxv88JXk.js";import"./Globe-BJ6nDEX9.js";import"./EyeClosed-HJo7-UlQ.js";import"./Archive-D11ysELy.js";import"./Trash-B0vwmCp0.js";import"./Bookmark-vdKsObYs.js";import"./TeddyBear-COT_8WJ_.js";import"./SearchField-ChcqUgz-.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DDNGxOIZ.js";import"./MenuListItem-HZo4-9tQ.js";import"./MenuListDivider-DD849hWs.js";import"./MenuItem-BbhjaW6_.js";import"./CheckboxUncheckedIcon-6PpIzf7z.js";import"./RadioUncheckedIcon-DQsB3Wmm.js";import"./ItemMedia-CYdVPzO3.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./ItemLabel-flXe__Nc.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./ItemControls-BtLX3MUI.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./ChevronRight-q1S9DEAI.js";import"./FieldBase-4mwEUztj.js";import"./Typography-DH91-W4s.js";import"./Field-BlB_EjT-.js";import"./Label-Ck_yDBKf.js";import"./Input-BCVIyxsJ.js";import"./useMenu-B8w0UiGS.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
