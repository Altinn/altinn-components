import{a8 as t,ab as i}from"./iframe-vf5ixicp.js";import{G as m}from"./Grid-BCmE0OY-.js";import{c as a}from"./categoryItems-C36sViM_.js";import{L as o}from"./ListItem-C1b6VaIl.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DRHLQFo1.js";import"./Truck-BpBlVp4K.js";import"./TeddyBear-BvS2zdXQ.js";import"./Buildings2-B6uHNjH6.js";import"./Input-AoWP1lt3.js";import"./Avatar-UlxDFEq5.js";import"./AvatarGroup-lXNRonnv.js";import"./Badge-CGwnorrt.js";import"./Tooltip-wLb_8Axd.js";import"./Heading-BHNG5YII.js";import"./useHighlightedText-C53LbO-a.js";import"./ChevronUp-BJE1KEC0.js";import"./ChevronDown-B5QkuCoD.js";import"./ChevronRight-CkHSJA7N.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
