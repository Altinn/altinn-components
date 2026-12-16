var p=Object.defineProperty;var d=(r,e)=>p(r,"name",{value:e,configurable:!0});import{a8 as a}from"./iframe-CcLz7zh4.js";import{M as c}from"./MenuItem-B1imJQvG.js";import{S as l}from"./MenuGrid-BXurrtYY.js";import{S as g}from"./MenuHamburger-hwGsHZdl.js";import"./preload-helper-Cc2_yIPf.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./ItemLabel-BfoOP4Wy.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./ChevronRight-DpwNIDq0.js";const f="_menu_1k5u6_1",M="_item_1k5u6_28",v="_link_1k5u6_41",m={menu:f,item:M,link:v},u=d(({items:r=[],variant:e="default",size:i="sm"})=>a.jsx("ul",{className:m.menu,"data-variant":e,children:r?.map(o=>a.jsx("li",{className:m.item,"data-selected":o.selected,children:a.jsx(c,{...o,className:m.link,variant:e,size:i})},o.id))}),"TabMenu");u.__docgenInfo={description:"",methods:[],displayName:"TabMenu",props:{id:{required:!1,tsType:{name:"string"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"MenuItemProps"}],raw:"MenuItemProps[]"},description:"",defaultValue:{value:"[]",computed:!1}},variant:{required:!1,tsType:{name:"MenuItemProps['variant']",raw:"MenuItemProps['variant']"},description:"",defaultValue:{value:"'default'",computed:!1}},size:{required:!1,tsType:{name:"MenuItemProps['size']",raw:"MenuItemProps['size']"},description:"",defaultValue:{value:"'sm'",computed:!1}}}};const A={title:"Menu/TabMenu",component:u,parameters:{},decorators:[(r,{args:e})=>{const i={backgroundColor:e?.variant==="tinted"?"var(--ds-color-background-tinted)":"",padding:".5em"};return a.jsx("div",{style:i,children:a.jsx(r,{})})}],args:{variant:"default",items:[{id:"1",icon:l,title:"Tab 1"},{id:"2",icon:g,title:"Tab 2",selected:!0}]}},s={args:{size:"lg"}},t={args:{variant:"tinted",size:"md"}},n={args:{size:"sm"}},C=["Large","MediumTinted","Small"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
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
