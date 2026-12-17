import{a8 as t,ab as i}from"./iframe-NUgjkEfS.js";import{G as m}from"./Grid-PbnNemHB.js";import{c as a}from"./categoryItems-DOqA5RVC.js";import{L as o}from"./ListItem-BSVhnFPX.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DZH0g3mm.js";import"./Truck-D9UEDrjP.js";import"./TeddyBear-DRAd6Vu0.js";import"./Buildings2-DJouzgi2.js";import"./Input-Cg0dN_Xx.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./Heading-d3RSuiX9.js";import"./useHighlightedText-ByNGSwkh.js";import"./ChevronUp-Dn08ugOT.js";import"./ChevronDown-CEg4yjmw.js";import"./ChevronRight-Cg1PahcP.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:a?.map(e=>i.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
