import{a8 as t,ab as i}from"./iframe-CAAaziJe.js";import{G as m}from"./Grid-Bn4J3ClV.js";import{c as a}from"./categoryItems-DQaKB4LM.js";import{L as o}from"./ListItem-y8VzSKU_.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DUG1FYl0.js";import"./Truck-cTPJt2uE.js";import"./TeddyBear-d3jX9U6T.js";import"./Buildings2-BOVRtpYe.js";import"./Input-dwLRjzZg.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./Heading-B6yUICpu.js";import"./useHighlightedText-D_pgxdaO.js";import"./ChevronUp-DldFxaOh.js";import"./ChevronDown-CsEChLqM.js";import"./ChevronRight-BD6CsJFs.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
