import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,Vt as i,on as a,qt as o}from"./iframe-DOKdghws.js";import{a as s,i as c,n as l,t as u}from"./Menu.stories-CeRIbH85.js";function d(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...o(),...e.components};return(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)(r,{title:`Menu`}),`
`,(0,p.jsx)(t.h1,{id:`using-menus`,children:`Using menus`}),`
`,(0,p.jsxs)(t.p,{children:[`The menu component is the basis of all menus, including the `,(0,p.jsx)(t.code,{children:`GlobalMenu`}),`. It is also part of `,(0,p.jsx)(t.code,{children:`Layout`}),` as an optional local menu.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Use `,(0,p.jsx)(t.code,{children:`Menu`}),` by providing an array of `,(0,p.jsx)(t.code,{children:`items`}),` and an optional `,(0,p.jsx)(t.code,{children:`groups`}),` object. Items can be nested.`]}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`import { Menu } from "@altinn/altinn-components";

return (
  <Menu groups={<MenuItemGroups>} items={<MenuItemProps[]>}>
);
`})}),`
`,(0,p.jsx)(t.h2,{id:`menuitem`,children:`MenuItem`}),`
`,(0,p.jsxs)(t.p,{children:[`The `,(0,p.jsx)(t.code,{children:`MenuItem`}),` represent a single link. It must include at least a `,(0,p.jsx)(t.code,{children:`title`}),` and an `,(0,p.jsx)(t.code,{children:`id`}),`. Use `,(0,p.jsx)(t.code,{children:`icon`}),` to emphasise meaning.`]}),`
`,(0,p.jsx)(i,{of:l}),`
`,(0,p.jsx)(t.h3,{id:`creating-hiearchy`,children:`Creating hiearchy`}),`
`,(0,p.jsxs)(t.p,{children:[`Use `,(0,p.jsx)(t.code,{children:`groups`}),` to divide the menu into logical parts which will be divided by a border.`]}),`
`,(0,p.jsxs)(t.p,{children:[`Use `,(0,p.jsx)(t.code,{children:`size`}),`, and `,(0,p.jsx)(t.code,{children:`iconTheme`}),` to create hierarchy.`]}),`
`,(0,p.jsxs)(t.p,{children:[`You can set defaults by using `,(0,p.jsx)(t.code,{children:`defaultItemSize`}),`, and `,(0,p.jsx)(t.code,{children:`defaultIconTheme`}),` on menu and groups.`]}),`
`,(0,p.jsx)(i,{of:u}),`
`,(0,p.jsx)(t.h3,{id:`nesting-items`,children:`Nesting items`}),`
`,(0,p.jsx)(t.p,{children:`Items can be nested.`}),`
`,(0,p.jsx)(i,{of:c}),`
`,(0,p.jsx)(t.h2,{id:`menu-composition`,children:`Menu composition`}),`
`,(0,p.jsx)(t.p,{children:`Under the hood, menus are constructed using multiple components.`}),`
`,(0,p.jsx)(t.pre,{children:(0,p.jsx)(t.code,{className:`language-tsx`,children:`return (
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
`})})]})}function f(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,p.jsx)(t,{...e,children:(0,p.jsx)(d,{...e})}):d(e)}var p;function m(){return(m=e((()=>{p=a(),n(),t(),s()})))()}m();export{f as default};