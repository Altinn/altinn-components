var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-C66-Y8Qg.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-BEbXf38U.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-dYNo8l3O.js";import"./InformationSquare-DCt3N9jY.js";import"./Eye-CR9xNa9z.js";import"./MenuHamburger--qGe1G4C.js";import"./MenuGrid-BQH_zv-l.js";import"./Buildings2-BokqGWrz.js";import"./PersonGroup-Ipq0IPwn.js";import"./Bell-DBYGj2EF.js";import"./ClockDashed-CNrlYO8-.js";import"./Truck-BnHAYGY-.js";import"./Cog-CzidFU8j.js";import"./Enter-B_nmv8Tt.js";import"./InboxFill-DRUhdIEV.js";import"./Globe-DF66kK_P.js";import"./EyeClosed-orbvGpHl.js";import"./Archive-DFdqAbUQ.js";import"./Trash-DHRpm39b.js";import"./Bookmark-CFc-MB26.js";import"./TeddyBear-BOtokzfh.js";import"./SearchField-RoXeZFTG.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CWRulK8y.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemMedia-DT_lYFGx.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./ItemLabel-Cj1-Ixfo.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./ItemControls-B5N4adFd.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./ChevronRight-BBpk_NGO.js";import"./FieldBase-CXIeCdir.js";import"./Typography-akkBnW_9.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./Input-CZ4-SwEF.js";import"./useMenu-2AeoDgYq.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
