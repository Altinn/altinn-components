import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Ht as n,Kt as r,Ut as i,Vt as a,on as o,qt as s}from"./iframe-DOKdghws.js";import{i as c,n as l,o as u,r as d,s as f,t as p}from"./List.stories-DVef9HJU.js";import{a as m,d as h,f as g,i as _,l as v,m as y,n as b,o as x,p as S,r as C,s as w,t as T,u as E}from"./ListItem.stories-CzjLqZdz.js";function D(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...s(),...e.components};return(0,k.jsxs)(k.Fragment,{children:[(0,k.jsx)(i,{title:`List`}),`
`,(0,k.jsx)(t.h1,{id:`using-lists`,children:`Using lists`}),`
`,(0,k.jsx)(t.p,{children:`Use lists to represent links to spesific objects, for example a list of people or a list of services.`}),`
`,(0,k.jsxs)(t.p,{children:[`Build lists using `,(0,k.jsx)(t.code,{children:`List`}),` and `,(0,k.jsx)(t.code,{children:`ListItem`}),`, or use `,(0,k.jsx)(t.code,{children:`List`}),` with `,(0,k.jsx)(t.code,{children:`items`}),` for simple, unified lists.`]}),`
`,(0,k.jsx)(t.pre,{children:(0,k.jsx)(t.code,{className:`language-tsx`,children:`import { List, ListItem } from "@altinn/altinn-components";

return (
  <List>
    <ListItem />
    <ListItem />
    <ListItem />
  </List>
);
`})}),`
`,(0,k.jsx)(t.p,{children:`While lists can be modified to represent spesific needs, we should try to establish common patterns for similar tasks across Altinn.`}),`
`,(0,k.jsx)(t.h2,{id:`simple-list`,children:`Simple list`}),`
`,(0,k.jsx)(t.p,{children:`List with icon and label.`}),`
`,(0,k.jsx)(a,{of:p}),`
`,(0,k.jsx)(t.h2,{id:`list-of-people`,children:`List of people`}),`
`,(0,k.jsx)(t.p,{children:`Lists of people, using avatars.`}),`
`,(0,k.jsx)(a,{of:d}),`
`,(0,k.jsx)(t.h2,{id:`list-of-services`,children:`List of services`}),`
`,(0,k.jsx)(t.p,{children:`Lists of services, using the service owner logo as avatar.`}),`
`,(0,k.jsx)(a,{of:c}),`
`,(0,k.jsx)(t.h2,{id:`list-of-categories`,children:`List of categories`}),`
`,(0,k.jsx)(t.p,{children:`Lists of categories, using an icon with a subtle color.`}),`
`,(0,k.jsx)(a,{of:l}),`
`,(0,k.jsx)(t.h2,{id:`expanding-multilevel-lists`,children:`Expanding, multilevel lists`}),`
`,(0,k.jsx)(t.p,{children:`An expandable multilevel list. Parent items are medium sized, children are small. Selected items are indicated using color, while unselected items are gray. Custom controls to manipulate item.`}),`
`,(0,k.jsx)(a,{of:u}),`
`,(0,k.jsx)(t.h2,{id:`listitem`,children:`ListItem`}),`
`,(0,k.jsxs)(t.p,{children:[`A `,(0,k.jsx)(t.code,{children:`ListItem`}),` represents a piece of content; a page, person or an object.`]}),`
`,(0,k.jsx)(a,{of:x}),`
`,(0,k.jsx)(t.h2,{id:`how-to-use`,children:`How to use`}),`
`,(0,k.jsx)(t.pre,{children:(0,k.jsx)(t.code,{className:`language-tsx`,children:`import { ListItem } from "@altinn/altinn-components";
import { ChevronRightIcon, TeddyBearIcon } from "@navikt/aksel-icons";

<ListItem
  title="Title"
  icon={{ theme: "surface", svgElement: TeddyBearIcon }}
  badge={{ theme: "subtle", label: "2 av 3" }}
  linkIcon
/>;
`})}),`
`,(0,k.jsx)(t.h2,{id:`using-icons-or-avatars`,children:`Using icons or avatars`}),`
`,(0,k.jsxs)(t.p,{children:[`Add an icon using the `,(0,k.jsx)(t.code,{children:`icon`}),` prop. Icons can be references by name or using IconProps, making it possible to add an optional `,(0,k.jsx)(t.code,{children:`color`}),` and `,(0,k.jsx)(t.code,{children:`theme`}),`.`]}),`
`,(0,k.jsx)(a,{of:w}),`
`,(0,k.jsxs)(t.p,{children:[`Add an avatar using the `,(0,k.jsx)(t.code,{children:`avatar`}),` prop.`]}),`
`,(0,k.jsx)(a,{of:b}),`
`,(0,k.jsxs)(t.p,{children:[`Add an avatar group using the `,(0,k.jsx)(t.code,{children:`avatarGroup`}),` prop.`]}),`
`,(0,k.jsx)(a,{of:T}),`
`,(0,k.jsxs)(t.p,{children:[`If you need a custom icon you can override it by adding your own component as `,(0,k.jsx)(t.code,{children:`icon`}),`:`]}),`
`,(0,k.jsx)(a,{of:h}),`
`,(0,k.jsx)(t.h2,{id:`using-labels`,children:`Using labels`}),`
`,(0,k.jsxs)(t.p,{children:[`By default labels are built up of a `,(0,k.jsx)(t.code,{children:`badge`}),` and an optional `,(0,k.jsx)(t.code,{children:`description`}),`. You can override both using the `,(0,k.jsx)(t.code,{children:`label`}),` prop:`]}),`
`,(0,k.jsx)(a,{of:g}),`
`,(0,k.jsx)(t.h2,{id:`using-badges`,children:`Using badges`}),`
`,(0,k.jsxs)(t.p,{children:[`By default list items will include a chevron indicating interaction. Use the `,(0,k.jsx)(t.code,{children:`badge`}),` prop to emphasise what action to expect.`]}),`
`,(0,k.jsx)(a,{of:C}),`
`,(0,k.jsxs)(t.p,{children:[`Badge can be replaced with your own component unsing the `,(0,k.jsx)(t.code,{children:`badge`}),` prop:`]}),`
`,(0,k.jsx)(a,{of:E}),`
`,(0,k.jsx)(t.h2,{id:`loading-state`,children:`Loading state`}),`
`,(0,k.jsxs)(t.p,{children:[`Add the `,(0,k.jsx)(t.code,{children:`loading`}),` prop to represent that a list item is loading .`]}),`
`,(0,k.jsx)(a,{of:v}),`
`,(0,k.jsx)(t.h2,{id:`custom-controls`,children:`Custom controls`}),`
`,(0,k.jsxs)(t.p,{children:[`Add custom controls using the `,(0,k.jsx)(t.code,{children:`controls`}),` prop.`]}),`
`,(0,k.jsx)(a,{of:m}),`
`,(0,k.jsx)(t.p,{children:`When adding controls, list item interaction is split from controls and default badges are moved next to the label.`}),`
`,(0,k.jsx)(t.h2,{id:`collapsibleexpanded`,children:`Collapsible/expanded`}),`
`,(0,k.jsxs)(t.p,{children:[`Make items collapsible by adding the `,(0,k.jsx)(t.code,{children:`collapsible`}),` prop. Adding the `,(0,k.jsx)(t.code,{children:`expanded`}),` prop will expose its `,(0,k.jsx)(t.code,{children:`children`}),`.`]}),`
`,(0,k.jsx)(a,{of:_}),`
`,(0,k.jsx)(t.h2,{id:`selectable`,children:`Selectable`}),`
`,(0,k.jsxs)(t.p,{children:[`Make items selectable by using the `,(0,k.jsx)(t.code,{children:`select`}),` prop. Add `,(0,k.jsx)(t.code,{children:`selected`}),` to select the whole element.`]}),`
`,(0,k.jsx)(a,{of:S}),`
`,(0,k.jsx)(t.h2,{id:`props`,children:`Props`}),`
`,(0,k.jsx)(t.p,{children:`List props.`}),`
`,(0,k.jsx)(a,{of:p}),`
`,(0,k.jsx)(t.p,{children:`ListItem props.`}),`
`,(0,k.jsx)(n,{of:x})]})}function O(e={}){let{wrapper:t}={...s(),...e.components};return t?(0,k.jsx)(t,{...e,children:(0,k.jsx)(D,{...e})}):D(e)}var k;function A(){return(A=e((()=>{k=o(),r(),t(),f(),y()})))()}A();export{O as default};