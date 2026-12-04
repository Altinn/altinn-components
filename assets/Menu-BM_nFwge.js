var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-D8hOO0dM.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-CQuMgmqL.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-DGxW09bc.js";import"./InformationSquare-Vg6ogPBb.js";import"./Eye-BncVXlef.js";import"./MenuHamburger-jTyNhzEv.js";import"./MenuGrid-BMbTAnW4.js";import"./Buildings2-B1OQXEkp.js";import"./PersonGroup-Bq8zxHtq.js";import"./Bell-Dgk_mPtQ.js";import"./ClockDashed-COS_Sr5T.js";import"./Truck-CI7gKkdE.js";import"./Cog-xK_c0D23.js";import"./Enter-YbmaYad1.js";import"./InboxFill-ByHPrjoX.js";import"./PersonCircle-D8SWMuSA.js";import"./Globe-BPRAcKbn.js";import"./EyeClosed-D8_kLy_n.js";import"./Archive-Bvlu4uMJ.js";import"./Trash-qRu4gja3.js";import"./Bookmark-DEtb4wx6.js";import"./TeddyBear-DkkLrkHj.js";import"./SearchField-DnHWSxYO.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CXQasNT1.js";import"./MenuListItem-Ce6ckdSA.js";import"./MenuListDivider-Czcr1oCp.js";import"./MenuItem-DT_tHNSg.js";import"./CheckboxUncheckedIcon-BE1FUHGX.js";import"./RadioUncheckedIcon-CllgaUm1.js";import"./ItemMedia-B2vHy052.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./ItemLabel-DTeXh9_m.js";import"./Heading-DSlenZS3.js";import"./useHighlightedText-CvJWWShj.js";import"./ItemControls-CnysG8hR.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./ChevronRight-CDKpWj79.js";import"./FieldBase--bai6zx2.js";import"./Typography-ShrJiowu.js";import"./Field-B2dg-tvG.js";import"./Label-_S0zVM2n.js";import"./Input-o-jMmMi3.js";import"./useMenu-L_7W9HDC.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
