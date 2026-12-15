var p=Object.defineProperty;var d=(r,e)=>p(r,"name",{value:e,configurable:!0});import{a8 as a}from"./iframe-DqSyBMGT.js";import{M as c}from"./MenuItem-XHu9ctfe.js";import{S as l}from"./MenuGrid-CnGdyPn7.js";import{S as g}from"./MenuHamburger-UNCke96s.js";import"./preload-helper-Cc2_yIPf.js";import"./CheckboxUncheckedIcon-AiB3BezT.js";import"./RadioUncheckedIcon-CeWM9V9x.js";import"./ItemMedia-BQvcgHPt.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./ItemLabel-DoXNKUEy.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./ItemControls-Eg0OR_Sx.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./ChevronRight-Duyu8k4p.js";const f="_menu_1k5u6_1",M="_item_1k5u6_28",v="_link_1k5u6_41",m={menu:f,item:M,link:v},u=d(({items:r=[],variant:e="default",size:i="sm"})=>a.jsx("ul",{className:m.menu,"data-variant":e,children:r?.map(o=>a.jsx("li",{className:m.item,"data-selected":o.selected,children:a.jsx(c,{...o,className:m.link,variant:e,size:i})},o.id))}),"TabMenu");u.__docgenInfo={description:"",methods:[],displayName:"TabMenu",props:{id:{required:!1,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"MenuItemProps"}],raw:"MenuItemProps[]"},description:"",defaultValue:{value:"[]",computed:!1}},variant:{required:!1,tsType:{name:"MenuItemProps['variant']",raw:"MenuItemProps['variant']"},description:"",defaultValue:{value:"'default'",computed:!1}},size:{required:!1,tsType:{name:"MenuItemProps['size']",raw:"MenuItemProps['size']"},description:"",defaultValue:{value:"'sm'",computed:!1}}}};const A={title:"Menu/TabMenu",component:u,parameters:{},decorators:[(r,{args:e})=>{const i={backgroundColor:e?.variant==="tinted"?"var(--ds-color-background-tinted)":"",padding:".5em"};return a.jsx("div",{style:i,children:a.jsx(r,{})})}],args:{variant:"default",items:[{id:"1",icon:l,title:"Tab 1"},{id:"2",icon:g,title:"Tab 2",selected:!0}]}},s={args:{size:"lg"}},t={args:{variant:"tinted",size:"md"}},n={args:{size:"sm"}},C=["Large","MediumTinted","Small"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'lg'
  }
}`,...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'tinted',
    size: 'md'
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...n.parameters?.docs?.source}}};export{s as Large,t as MediumTinted,n as Small,C as __namedExportsOrder,A as default};
