import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Ht as n,Kt as r,Ut as i,Vt as a,Wt as o,on as s,qt as c}from"./iframe-DOKdghws.js";import{a as l,c as u,d,f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S}from"./ListItem.stories-CzjLqZdz.js";function C(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...c(),...e.components};return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(i,{of:u}),`
`,(0,T.jsx)(t.h1,{id:`listitem`,children:`ListItem`}),`
`,(0,T.jsxs)(t.p,{children:[`A `,(0,T.jsx)(t.code,{children:`ListItem`}),` represents a piece of content; a page, person or an object.`]}),`
`,(0,T.jsx)(o,{}),`
`,(0,T.jsx)(t.h2,{id:`how-to-use`,children:`How to use`}),`
`,(0,T.jsx)(t.pre,{children:(0,T.jsx)(t.code,{className:`language-tsx`,children:`import { ListItem } from "@altinn/altinn-components";
import { TeddyBearIcon } from "@navikt/aksel-icons";

<ListItem
  title="Title"
  icon={{ theme: "surface", svgElement: TeddyBearIcon }}
  badge={{ theme: "subtle", label: "2 av 3" }}
  linkIcon
/>;
`})}),`
`,(0,T.jsx)(t.h2,{id:`using-icons-or-avatars`,children:`Using icons or avatars`}),`
`,(0,T.jsxs)(t.p,{children:[`Add an icon using the `,(0,T.jsx)(t.code,{children:`icon`}),` prop. Icons can be references by name or using IconProps, making it possible to add an optional `,(0,T.jsx)(t.code,{children:`color`}),` and `,(0,T.jsx)(t.code,{children:`theme`}),`.`]}),`
`,(0,T.jsx)(a,{of:b}),`
`,(0,T.jsxs)(t.p,{children:[`Add an avatar using the `,(0,T.jsx)(t.code,{children:`avatar`}),` prop.`]}),`
`,(0,T.jsx)(a,{of:g}),`
`,(0,T.jsxs)(t.p,{children:[`Add an avatar group using the `,(0,T.jsx)(t.code,{children:`avatarGroup`}),` prop.`]}),`
`,(0,T.jsx)(a,{of:x}),`
`,(0,T.jsxs)(t.p,{children:[`If you need a custom icon you can override it by adding your own component as `,(0,T.jsx)(t.code,{children:`icon`}),`:`]}),`
`,(0,T.jsx)(a,{of:d}),`
`,(0,T.jsx)(t.h2,{id:`using-labels`,children:`Using labels`}),`
`,(0,T.jsxs)(t.p,{children:[`By default labels are built up of a `,(0,T.jsx)(t.code,{children:`badge`}),` and an optional `,(0,T.jsx)(t.code,{children:`description`}),`. You can override both using the `,(0,T.jsx)(t.code,{children:`label`}),` prop:`]}),`
`,(0,T.jsx)(a,{of:f}),`
`,(0,T.jsx)(t.h2,{id:`collapsibleexpanded`,children:`Collapsible/expanded`}),`
`,(0,T.jsxs)(t.p,{children:[`Make items collapsible by adding the `,(0,T.jsx)(t.code,{children:`collapsible`}),` prop. Adding the `,(0,T.jsx)(t.code,{children:`expanded`}),` prop will expose the `,(0,T.jsx)(t.code,{children:`children`}),` of the list item.`]}),`
`,(0,T.jsx)(a,{of:p}),`
`,(0,T.jsx)(t.h2,{id:`arrow-and-badges`,children:`Arrow and badges`}),`
`,(0,T.jsxs)(t.p,{children:[`Use the `,(0,T.jsx)(t.code,{children:`linkIcon`}),` prop to indicate to the user that your item is a link. The `,(0,T.jsx)(t.code,{children:`badge`}),` prop is also useful for informing the user of what to expect when interacting with the item. For example if the item is collapsable.`]}),`
`,(0,T.jsx)(a,{of:y}),`
`,(0,T.jsxs)(t.p,{children:[`Badge can be replaced with your own component unsing the `,(0,T.jsx)(t.code,{children:`badge`}),` prop:`]}),`
`,(0,T.jsx)(a,{of:S}),`
`,(0,T.jsx)(t.h2,{id:`loading-state`,children:`Loading state`}),`
`,(0,T.jsxs)(t.p,{children:[`Add the `,(0,T.jsx)(t.code,{children:`loading`}),` prop to represent that a list item is loading .`]}),`
`,(0,T.jsx)(a,{of:m}),`
`,(0,T.jsx)(t.h2,{id:`custom-controls`,children:`Custom controls`}),`
`,(0,T.jsxs)(t.p,{children:[`Add custom controls using the `,(0,T.jsx)(t.code,{children:`controls`}),` prop.`]}),`
`,(0,T.jsx)(a,{of:l}),`
`,(0,T.jsx)(t.p,{children:`When adding controls, list item interaction is split from controls and default badges are moved next to the label.`}),`
`,(0,T.jsx)(t.h2,{id:`selectable`,children:`Selectable`}),`
`,(0,T.jsxs)(t.p,{children:[`Make items selectable by using the `,(0,T.jsx)(t.code,{children:`select`}),` prop. Add `,(0,T.jsx)(t.code,{children:`selected`}),` to select the whole element.`]}),`
`,(0,T.jsx)(a,{of:v}),`
`,(0,T.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,T.jsx)(o,{}),`
`,(0,T.jsx)(n,{of:_})]})}function w(e={}){let{wrapper:t}={...c(),...e.components};return t?(0,T.jsx)(t,{...e,children:(0,T.jsx)(C,{...e})}):C(e)}var T;function E(){return(E=e((()=>{T=s(),r(),t(),h()})))()}E();export{w as default};