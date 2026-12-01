import{a7 as t,aa as a}from"./iframe-X8MDJgdP.js";import{G as m}from"./Grid-BmCkVRBC.js";import{c as i}from"./categoryItems-C0zOi_tK.js";import{L as o}from"./ListItem-CPfVB1fY.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-C27avnJw.js";import"./Truck-CcH0H6l7.js";import"./TeddyBear-BgKb7CyR.js";import"./Buildings2-jQz8d2Uo.js";import"./Input-Dhj8An05.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./Heading-Di-_S6CK.js";import"./useHighlightedText-CChPacHo.js";import"./ChevronUp-zXQwZ-zb.js";import"./ChevronDown-CsyhxCi3.js";import"./ChevronRight-CUG81kIm.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
