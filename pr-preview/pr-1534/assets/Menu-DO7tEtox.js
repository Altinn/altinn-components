var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ak as s,a8 as e,r as c,C as o}from"./iframe-C2Q_LPYE.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-B7ZSTKzF.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-B61XkbTB.js";import"./InformationSquare-Cg9-DvHn.js";import"./Eye-XkM1QOQH.js";import"./MenuHamburger-B2KLB_ky.js";import"./MenuGrid-CG6u-QZr.js";import"./Buildings2-enwQv_Sv.js";import"./PersonGroup-DmgyqI8u.js";import"./Bell-B7SlAYu9.js";import"./ClockDashed-ZVo17nqf.js";import"./Truck-BawgITc0.js";import"./Cog-DdNKOSRJ.js";import"./Enter-BZE7H6F7.js";import"./InboxFill-fvw_kLsh.js";import"./PersonCircle-BG949VL3.js";import"./Globe-DjLu2tn9.js";import"./EyeClosed-CVNctZxn.js";import"./Archive-CmsKnJhp.js";import"./Trash-QP_GSeRk.js";import"./Bookmark-BOkhyHUX.js";import"./TeddyBear-oOXaM7To.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./MenuListItem-CfxghX8W.js";import"./MenuListDivider-HcAqsnL5.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemMedia-CuHxQThG.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./ItemLabel-Dgfu3sdN.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ItemControls-T0Bic9HU.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./ChevronRight-DYTi8OSu.js";import"./FieldBase-CsDqjFV-.js";import"./Typography-DsqxghWf.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./Input-DSYzzJrp.js";import"./useMenu-C_wwKOmU.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
