var d=Object.defineProperty;var c=(r,e)=>d(r,"name",{value:e,configurable:!0});import{a7 as t}from"./iframe-DIxE6sJN.js";import{M as p}from"./MenuItem-XDy4eHAx.js";import{S as u}from"./MenuGrid-CNlsgRCV.js";import{S as l}from"./MenuHamburger-CQJdYaSF.js";import"./preload-helper-Cc2_yIPf.js";import"./CheckboxUncheckedIcon-CjIw9U-3.js";import"./RadioUncheckedIcon-DQrXauJv.js";import"./ItemMedia-PeuHYno7.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./ItemLabel-Nes8ktrT.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./ItemControls-D0tQSuZO.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./ChevronRight-qfI7vi8E.js";const g="_menu_1k5u6_1",_="_item_1k5u6_28",k="_link_1k5u6_41",m={menu:g,item:_,link:k},x=c(({items:r=[],variant:e="default",size:n="sm"})=>t.jsx("ul",{className:m.menu,"data-variant":e,children:r?.map(i=>t.jsx("li",{className:m.item,"data-selected":i.selected,children:t.jsx(p,{...i,className:m.link,variant:e,size:n})},i.id))}),"TabMenu"),R={title:"Menu/TabMenu",component:x,parameters:{},decorators:[(r,{args:e})=>{const n={backgroundColor:e?.variant==="tinted"?"var(--ds-color-background-tinted)":"",padding:".5em"};return t.jsx("div",{style:n,children:t.jsx(r,{})})}],args:{variant:"default",items:[{id:"1",icon:u,title:"Tab 1"},{id:"2",icon:l,title:"Tab 2",selected:!0}]}},s={args:{size:"lg"}},a={args:{variant:"tinted",size:"md"}},o={args:{size:"sm"}},q=["Large","MediumTinted","Small"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'tinted',
    size: 'md'
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...o.parameters?.docs?.source}}};export{s as Large,a as MediumTinted,o as Small,q as __namedExportsOrder,R as default};
