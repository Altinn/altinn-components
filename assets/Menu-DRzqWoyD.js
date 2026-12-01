var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-X8MDJgdP.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-B_MTLCyD.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-DkAo5W1g.js";import"./InformationSquare-KpKeSCGM.js";import"./Eye-vAziphD-.js";import"./MenuHamburger-C8ov4Kpj.js";import"./MenuGrid-Cy20iIRw.js";import"./Buildings2-jQz8d2Uo.js";import"./PersonGroup-DTwJnoWP.js";import"./Bell-Gu3IU0uz.js";import"./ClockDashed-B6ePoZ1F.js";import"./Truck-CcH0H6l7.js";import"./Cog-BIGyQ6IT.js";import"./Enter-tga-MyJ9.js";import"./InboxFill-DcxUAQ0d.js";import"./PersonCircle-CgCDluV6.js";import"./Globe-FGLOKWSB.js";import"./EyeClosed-D2Jg7y9_.js";import"./Archive-YWnxExvq.js";import"./Trash-C1HN6RyX.js";import"./Bookmark-Co9h4qKz.js";import"./TeddyBear-BgKb7CyR.js";import"./SearchField-BvV1HwPB.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-xvd-AQNI.js";import"./MenuListItem-DjRGTmX5.js";import"./MenuListDivider-Bd4kG9gQ.js";import"./MenuItem-CpwZhRtM.js";import"./CheckboxUncheckedIcon-C2jsqPDQ.js";import"./RadioUncheckedIcon-vrROYxiL.js";import"./ItemMedia-B3s9dgYi.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./ItemLabel-BtkCvDaY.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./ItemControls-OvPNRcoe.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./ChevronRight-CUG81kIm.js";import"./FieldBase-BRs6UoTy.js";import"./Typography-XJ-i_00H.js";import"./Field-D-aeTecj.js";import"./Label-CukGX9Ts.js";import"./Input-Dhj8An05.js";import"./useMenu-dFakA9Bt.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
