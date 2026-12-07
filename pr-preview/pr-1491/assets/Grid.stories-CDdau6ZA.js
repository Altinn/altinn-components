import{a7 as t,aa as a}from"./iframe-DihyAqWX.js";import{G as m}from"./Grid-ZNn1NbdJ.js";import{c as i}from"./categoryItems-BpPMP5Jl.js";import{L as o}from"./ListItem-CMUTOXGd.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-BfQcxbh1.js";import"./Truck-BC1umR6J.js";import"./TeddyBear-KfsJPpg3.js";import"./Buildings2-BN6ogb9L.js";import"./Input-C91v5KXB.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./Heading-D_1Tn1SN.js";import"./useHighlightedText-DID1XEzP.js";import"./ChevronUp-DgeEv4nK.js";import"./ChevronDown-D7xqfhqs.js";import"./ChevronRight-CiG2nsUe.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
