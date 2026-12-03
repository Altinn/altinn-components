import{a7 as t,aa as a}from"./iframe-DIxE6sJN.js";import{G as m}from"./Grid-gxhThYyI.js";import{c as i}from"./categoryItems-CxeTswF5.js";import{L as o}from"./ListItem-CUeIWZuu.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-D7dkVYzu.js";import"./Truck-COhwSH-d.js";import"./TeddyBear-BvcbDuDn.js";import"./Buildings2-DpmTEjct.js";import"./Input-G8XgHgRJ.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./Heading-JPO-6hug.js";import"./useHighlightedText-CHerhJRE.js";import"./ChevronUp-4A_vqTBa.js";import"./ChevronDown-B0FZ88-g.js";import"./ChevronRight-qfI7vi8E.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
