var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-DzRRTq0i.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-Bz53FDdw.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-CY3FrHVj.js";import"./InformationSquare-5cBnm05k.js";import"./Eye-DGSG1ytr.js";import"./MenuHamburger-q12GAtxq.js";import"./MenuGrid-DV-v7Tqh.js";import"./Buildings2-u8F5dS_f.js";import"./PersonGroup-CSLiLBcI.js";import"./Bell-BoF9v_Zx.js";import"./ClockDashed-osR3Kjwv.js";import"./Truck-Cd7mbjMX.js";import"./Cog-Ds2rdzC-.js";import"./Enter-CcbMkxtW.js";import"./InboxFill-ChQq33g2.js";import"./PersonCircle-zQlYPwtQ.js";import"./Globe-1vRcjLUn.js";import"./EyeClosed-CiPdzc10.js";import"./Archive-CipZfudZ.js";import"./Trash-fDxeuac3.js";import"./Bookmark-BjM8l2eG.js";import"./TeddyBear-BPAXUkjf.js";import"./SearchField-BFUTDN7C.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./MenuListItem-DCS17uRl.js";import"./MenuListDivider-C03NurjE.js";import"./MenuItem-C0ZXE34J.js";import"./CheckboxUncheckedIcon-CvGajXRg.js";import"./RadioUncheckedIcon-pHve9LQE.js";import"./ItemMedia-D-Ez0dkl.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./ItemLabel-B2DrF1f7.js";import"./Heading-CnKTsUG7.js";import"./useHighlightedText-DWXfA_ot.js";import"./ItemControls-L3k0D3do.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./ChevronRight-CzGiPgEL.js";import"./FieldBase-CYkUBVNX.js";import"./Typography-CDdn8VOR.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";import"./useMenu-IUSfmWsi.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
