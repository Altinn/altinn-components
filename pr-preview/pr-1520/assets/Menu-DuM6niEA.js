var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-YeRSlJ9A.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-Dcjt5NZL.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-BezQUanm.js";import"./InformationSquare-B1eVs0dJ.js";import"./Eye-DbUnI2o4.js";import"./MenuHamburger-BUV80TEa.js";import"./MenuGrid-DoTth4k3.js";import"./Buildings2-W78Bo0yj.js";import"./PersonGroup-Cna_p2XY.js";import"./Bell-D4AaxBGq.js";import"./ClockDashed-BQ8y7H7i.js";import"./Truck-BOtJGF3A.js";import"./Cog-BPXmCNmG.js";import"./Enter-sjB7acI7.js";import"./InboxFill-BQxeovhG.js";import"./PersonCircle-Dv5IyB0N.js";import"./Globe-CPAO-lPk.js";import"./EyeClosed-Dc_Iawlg.js";import"./Archive-CQW0ny1l.js";import"./Trash-CHoE2Jub.js";import"./Bookmark-C7AkwaCk.js";import"./TeddyBear-Uafm1f-p.js";import"./SearchField-BGbrLakl.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C0WU-JEj.js";import"./MenuListItem-BmypRwnJ.js";import"./MenuListDivider-CtsO-Oqv.js";import"./MenuItem-DeEUIZGO.js";import"./CheckboxUncheckedIcon-Dx04Q3vo.js";import"./RadioUncheckedIcon-DV2W8yZv.js";import"./ItemMedia-CTjyT9Jw.js";import"./Avatar-BxK-zm77.js";import"./AvatarGroup-B_1cMmZx.js";import"./ItemLabel-DIp1gcMl.js";import"./Heading-T0wCuiQy.js";import"./useHighlightedText-bxHcTkKK.js";import"./ItemControls-DUH_2y6Y.js";import"./Badge-CkzM_APF.js";import"./Tooltip-6XoXwlTt.js";import"./ChevronRight-BBPQh7Fe.js";import"./FieldBase-CD572keS.js";import"./Typography-u6q4tno2.js";import"./Field-BcQxY2Pn.js";import"./Label-B23M88cu.js";import"./Input-CmzwgBJm.js";import"./useMenu-D8X6PUBc.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
