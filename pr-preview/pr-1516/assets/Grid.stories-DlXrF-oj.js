import{a7 as t,aa as a}from"./iframe-D8hOO0dM.js";import{G as m}from"./Grid-ChaoUrN3.js";import{c as i}from"./categoryItems-ix2uEGN0.js";import{L as o}from"./ListItem-BJmcaZHN.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-Byt9hXrt.js";import"./Truck-CI7gKkdE.js";import"./TeddyBear-DkkLrkHj.js";import"./Buildings2-B1OQXEkp.js";import"./Input-o-jMmMi3.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./Heading-DSlenZS3.js";import"./useHighlightedText-CvJWWShj.js";import"./ChevronUp-BBawrnfq.js";import"./ChevronDown-nz_79_j9.js";import"./ChevronRight-CDKpWj79.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
