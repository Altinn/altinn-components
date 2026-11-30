import{a6 as t,a9 as i}from"./iframe-CHrIw2La.js";import{G as m}from"./Grid-l0066Soc.js";import{c as a}from"./categoryItems-CwsNQi9F.js";import{L as o}from"./ListItem-CoCOt6Md.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-C_BAFDbO.js";import"./Truck-DfK6fZSq.js";import"./TeddyBear-JESg64F3.js";import"./Buildings2-jtpx-q0d.js";import"./Input-DxWRXSmX.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./ChevronUp-D5u10vAr.js";import"./ChevronDown-LTyKGgxn.js";import"./ChevronRight-CR30_9Wu.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
