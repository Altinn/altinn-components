import{a7 as t,aa as a}from"./iframe-CkqiMQsv.js";import{G as m}from"./Grid--a0lSK9i.js";import{c as i}from"./categoryItems-BbYexqys.js";import{L as o}from"./ListItem-CoCGdkjr.js";import"./preload-helper-Cc2_yIPf.js";import"./HardHat-D8xE96Yz.js";import"./Truck-BWqRv3vl.js";import"./TeddyBear-a-E5Rlnc.js";import"./Buildings2-By0tVerA.js";import"./Input-DExISFx0.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./Heading-DwvmWq88.js";import"./useHighlightedText-CF_je7cw.js";import"./ChevronUp-DRst_cf3.js";import"./ChevronDown-do-xdBL7.js";import"./ChevronRight-Jp6UhnEM.js";const S={title:"Page/Grid",component:m,tags:["autodocs"],parameters:{},args:{as:"ul",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,key:e?.href,linkIcon:!0}))})}},r={args:{cols:3,size:"lg",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:{children:e.title,size:"md",weight:"bold"},variant:"subtle",key:e?.href,linkIcon:!0}))})}},s={args:{cols:4,size:"sm",children:t.jsx(t.Fragment,{children:i?.map(e=>a.createElement(o,{...e,title:e.title,variant:"subtle",key:e?.href,linkIcon:!0}))})}},F=["Large","Small"];r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
