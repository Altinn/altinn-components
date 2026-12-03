import{a7 as t,aa as a}from"./iframe-BhAxpwwN.js";import{G as m}from"./Grid-CBEXEM6h.js";import{c as i}from"./categoryItems-CgcZXgmZ.js";import{L as o}from"./ListItem-CWMT1otA.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-q1FJIB7U.js";import"./Truck-7azcR3Q2.js";import"./TeddyBear-BbUnhIa4.js";import"./Buildings2-G22MCKPS.js";import"./Input-DTP9R3Ef.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./ChevronUp-DFsfhgtd.js";import"./ChevronDown-B6bH2viv.js";import"./ChevronRight-BvjCdpjH.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
