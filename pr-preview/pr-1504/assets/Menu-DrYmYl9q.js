var m=Object.defineProperty;var i=(t,n)=>m(t,"name",{value:n,configurable:!0});import{ah as s,a7 as e,r as c,C as o}from"./iframe-CkqiMQsv.js";import{Default as p,CreatingHiearchy as d,NestingItems as a}from"./Menu.stories-D9_v4_kW.js";import"./preload-helper-Cc2_yIPf.js";import"./Paperclip-DrRAnKKq.js";import"./InformationSquare-DQkLJ9QQ.js";import"./Eye-hSQNRvJ_.js";import"./MenuHamburger-BDxXyer8.js";import"./MenuGrid-Do_UXXV9.js";import"./Buildings2-By0tVerA.js";import"./PersonGroup-B3gbOfUH.js";import"./Bell-B5sYgFiE.js";import"./ClockDashed-WBip1EzS.js";import"./Truck-BWqRv3vl.js";import"./Cog-5loGxeJ_.js";import"./Enter-B-GUgg-G.js";import"./InboxFill-Dw2Lg_Oh.js";import"./PersonCircle-YyxtOc6c.js";import"./Globe-CswUHMd6.js";import"./EyeClosed-C6UUoq9m.js";import"./Archive-DnqC9zVk.js";import"./Trash-IWdnEFiH.js";import"./Bookmark-DLgBM-O5.js";import"./TeddyBear-a-E5Rlnc.js";import"./SearchField-DSYMQU3Q.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemMedia--1Jj_rai.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./ItemLabel-B4WFaZZx.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./ItemControls-CAAVfzkF.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./ChevronRight-Jp6UhnEM.js";import"./FieldBase-B7WAWfiy.js";import"./Typography-7epzFWZS.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";import"./useMenu-QWMPawDe.js";function r(t){const n={code:"code",h1:"h1",h2:"h2",h3:"h3",p:"p",pre:"pre",...s(),...t.components};return e.jsxs(e.Fragment,{children:[e.jsx(c,{title:"Menu"}),`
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
