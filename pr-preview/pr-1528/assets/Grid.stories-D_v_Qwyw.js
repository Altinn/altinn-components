import{a8 as t,ab as i}from"./iframe-CcLz7zh4.js";import{G as m}from"./Grid-_D4YZsqA.js";import{c as a}from"./categoryItems-BzHrbQ4M.js";import{L as o}from"./ListItem-D5kDI_k-.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DMtRMKmb.js";import"./Truck-D9Lnf1-h.js";import"./TeddyBear-DQYKJN_n.js";import"./Buildings2-DmE7-vx-.js";import"./Input-Bwdn0dDJ.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ChevronUp-BEMfF444.js";import"./ChevronDown-DZBxhdh_.js";import"./ChevronRight-DpwNIDq0.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
