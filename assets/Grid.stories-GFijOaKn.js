import{a8 as t,ab as i}from"./iframe-BzTadBdq.js";import{G as m}from"./Grid-CcVpBE0h.js";import{c as a}from"./categoryItems-BJc296Mp.js";import{L as o}from"./ListItem-DGj-aRfy.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-Cj7YCeQe.js";import"./Truck-CE-qUhDR.js";import"./TeddyBear-CpltLANP.js";import"./Buildings2-BDJ97IiU.js";import"./Input-BEaeByHB.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./Heading-BITdvUGz.js";import"./useHighlightedText-BLLPlp4i.js";import"./ChevronUp--cSDqQKb.js";import"./ChevronDown-CQTTc4jo.js";import"./ChevronRight-CX1ZbGgp.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    cols: 3,
    size: 'lg',
    children: <>
        {categoryItems?.map(item => <ListItem {...item as ListItemProps} title={{
        children: item.title as string,
        size: 'md',
        weight: 'bold'
      }} variant="subtle" key={item?.href} linkIcon={true} />)}
      </>
  }
}`,...r.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    cols: 4,
    size: 'sm',
    children: <>
        {categoryItems?.map(item => <ListItem {...item as ListItemProps} title={item.title} variant="subtle" key={item?.href} linkIcon={true} />)}
      </>
  }
}`,...s.parameters?.docs?.source}}};export{r as Large,s as Small,F as __namedExportsOrder,S as default};
