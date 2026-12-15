import{a8 as t,ab as i}from"./iframe-DqSyBMGT.js";import{G as m}from"./Grid-DwSOeNO8.js";import{c as a}from"./categoryItems-DZeLRTcp.js";import{L as o}from"./ListItem-BDQqNYd1.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DeweRTEI.js";import"./Truck-DZ0XCUqd.js";import"./TeddyBear-CEQWu5l-.js";import"./Buildings2-DNLPm5Nf.js";import"./Input-BFZm6KaQ.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./ChevronUp-BtJ2hLSr.js";import"./ChevronDown-D1-xfY59.js";import"./ChevronRight-Duyu8k4p.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
