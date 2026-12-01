import{a6 as t,a9 as i}from"./iframe-BxWaoqj6.js";import{G as m}from"./Grid-B8bF-Ib0.js";import{c as a}from"./categoryItems-CM-XVg2n.js";import{L as o}from"./ListItem-CBfk8yHx.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-Ddsqb3lB.js";import"./Truck-CxLdTnLY.js";import"./TeddyBear-B5_1aqHg.js";import"./Buildings2-DAiJeIgN.js";import"./Input-D9lwScMC.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./ChevronUp-qghFeEn-.js";import"./ChevronDown-CW1ecCvx.js";import"./ChevronRight-DCNaUSF-.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
