import{a7 as t,aa as a}from"./iframe-C46QQvZW.js";import{G as m}from"./Grid-BHKK5zdy.js";import{c as i}from"./categoryItems-CsQWkyMZ.js";import{L as o}from"./ListItem-BxqO7nTi.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-kjn2fx3Q.js";import"./Truck-C48qpOmS.js";import"./TeddyBear-COT_8WJ_.js";import"./Buildings2-BbbdiN1N.js";import"./Input-BCVIyxsJ.js";import"./Avatar-Db2ed2uU.js";import"./AvatarGroup-B4ld7SaB.js";import"./Badge-DeRvBitZ.js";import"./Tooltip-B2JRNLJb.js";import"./Heading-DfsSFnmA.js";import"./useHighlightedText-DWZLfV81.js";import"./ChevronUp-CRgr8MA5.js";import"./ChevronDown-CqkHxWPV.js";import"./ChevronRight-q1S9DEAI.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
