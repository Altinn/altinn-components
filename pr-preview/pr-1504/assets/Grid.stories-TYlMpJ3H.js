import{a7 as t,aa as a}from"./iframe-Dco0di1j.js";import{G as m}from"./Grid-DwSPaZBi.js";import{c as i}from"./categoryItems-jmkKwThz.js";import{L as o}from"./ListItem-QUHfJd-4.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-DtABgWgW.js";import"./Truck-DA8cil8M.js";import"./TeddyBear-CwsfxZTu.js";import"./Buildings2-B08nF7ef.js";import"./Input-zsGNk5_W.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./Heading-B4iGsUnd.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./ChevronUp-DciDSstV.js";import"./ChevronDown-Bqxr3HzE.js";import"./ChevronRight-ZMrYTcry.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
