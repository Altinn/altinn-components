import{a8 as t,ab as i}from"./iframe-CPORVPK8.js";import{G as m}from"./Grid-DMfJybBM.js";import{c as a}from"./categoryItems-dwRjcVYD.js";import{L as o}from"./ListItem-BiHgvECw.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DZq2NkJd.js";import"./Truck-CGJJHjnV.js";import"./TeddyBear-8RagRaTr.js";import"./Buildings2-2MjPB9GA.js";import"./Input-TVY7jdwj.js";import"./Avatar-CuXKntJT.js";import"./AvatarGroup-Dpo0ySmB.js";import"./Badge-CCBGlzcP.js";import"./Tooltip-CViOXVIl.js";import"./Heading-BaVk7fgW.js";import"./useHighlightedText-DZMnP7Ga.js";import"./ChevronUp-BZhjovCI.js";import"./ChevronDown-Dmo-TVIB.js";import"./ChevronRight-B3aTFaX6.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
