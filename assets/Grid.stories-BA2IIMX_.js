import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,on as n}from"./iframe-DOKdghws.js";import{n as r,t as i}from"./categoryItems-nnHvhvEM.js";import{n as a,t as o}from"./ListItem-BATohtnb.js";import{n as s,t as c}from"./Grid-B-VnxBmp.js";var l,u,d,f,p,m;function h(){return(h=e((()=>{s(),a(),r(),l=t(),u=n(),d={title:`Page/Grid`,component:c,tags:[`autodocs`],parameters:{},args:{as:`ul`,children:(0,u.jsx)(u.Fragment,{children:i?.map(e=>(0,l.createElement)(o,{...e,key:e?.href,linkIcon:!0}))})}},f={args:{cols:3,size:`lg`,children:(0,u.jsx)(u.Fragment,{children:i?.map(e=>(0,l.createElement)(o,{...e,title:{children:e.title,size:`md`,weight:`bold`},variant:`subtle`,key:e?.href,linkIcon:!0}))})}},p={args:{cols:4,size:`sm`,children:(0,u.jsx)(u.Fragment,{children:i?.map(e=>(0,l.createElement)(o,{...e,title:e.title,variant:`subtle`,key:e?.href,linkIcon:!0}))})}},m=[`Large`,`Small`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    cols: 4,
    size: 'sm',
    children: <>
        {categoryItems?.map(item => <ListItem {...item as ListItemProps} title={item.title} variant="subtle" key={item?.href} linkIcon={true} />)}
      </>
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Large,p as Small,m as __namedExportsOrder,d as default};