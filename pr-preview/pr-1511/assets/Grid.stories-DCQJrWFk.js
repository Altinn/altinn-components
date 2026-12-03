import{a7 as t,aa as a}from"./iframe-CS2a31VR.js";import{G as m}from"./Grid-xqqvqJ-i.js";import{c as i}from"./categoryItems-C0Ch0dLG.js";import{L as o}from"./ListItem-DKBMoHpe.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DokGFCIh.js";import"./Truck-DGqopNBh.js";import"./TeddyBear-DEpbkk92.js";import"./Buildings2-DqobwE_E.js";import"./Input-Dn9WGicS.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./ChevronUp-BN3PlSJL.js";import"./ChevronDown-O2uTkpgu.js";import"./ChevronRight-QIAe1ayV.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
