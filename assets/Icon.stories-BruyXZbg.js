var i=Object.defineProperty;var s=(t,a)=>i(t,"name",{value:a,configurable:!0});import{I as l,a8 as o,ab as m}from"./iframe-DVBLGhVg.js";import{S as u}from"./InboxFill-b67XDziU.js";import{F as c}from"./Flex-CfIMh9Fh.js";import{S as d}from"./size-dYc9b3N-.js";import"./preload-helper-Cc2_yIPf.js";const y={title:"Components/Icon",component:l,tags:["autodocs"],parameters:{},args:{svgElement:u}},n={args:{}},r={args:{loading:!0}},e=s(t=>o.jsx(c,{spacing:2,align:"end",children:Object.keys(d).map(a=>m.createElement(l,{...t,size:a,theme:"tinted",key:a}))}),"Sizes");e.__docgenInfo={description:"",methods:[],displayName:"Sizes",props:{svgElement:{required:!1,tsType:{name:"union",raw:"SvgElement | undefined | null | string",elements:[{name:"ReactComponentType",raw:"React.ComponentType<React.SVGProps<SVGSVGElement>>",elements:[{name:"ReactSVGProps",raw:"React.SVGProps<SVGSVGElement>",elements:[{name:"SVGSVGElement"}]}]},{name:"undefined"},{name:"null"},{name:"string"}]},description:""},children:{required:!1,tsType:{name:"ReactNode"},description:""},iconUrl:{required:!1,tsType:{name:"string"},description:""},altText:{required:!1,tsType:{name:"string"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:""},size:{required:!1,tsType:{name:"union",raw:"Size | undefined",elements:[{name:"unknown"},{name:"undefined"}]},description:""},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:""},theme:{required:!1,tsType:{name:"union",raw:`| 'transparent'
| 'default'
| 'tinted'
| 'subtle'
| 'surface'
| 'surface-default'
| 'surface-hover'
| 'surface-active'
| 'border'
| 'border-subtle'
| 'border-default'
| 'border-strong'
| 'base'
| 'base-default'
| 'base-hover'
| 'base-active'`,elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"},{name:"literal",value:"'subtle'"},{name:"literal",value:"'surface'"},{name:"literal",value:"'surface-default'"},{name:"literal",value:"'surface-hover'"},{name:"literal",value:"'surface-active'"},{name:"literal",value:"'border'"},{name:"literal",value:"'border-subtle'"},{name:"literal",value:"'border-default'"},{name:"literal",value:"'border-strong'"},{name:"literal",value:"'base'"},{name:"literal",value:"'base-default'"},{name:"literal",value:"'base-hover'"},{name:"literal",value:"'base-active'"}]},description:""},className:{required:!1,tsType:{name:"string"},description:""},style:{required:!1,tsType:{name:"CSSProperties"},description:""}}};const T=["Default","Loading","Sizes"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`(args: IconProps) => {
  return <Flex spacing={2} align="end">
      {Object.keys(SizeEnum).map(size => {
      return <Icon {...args} size={size as IconSize} theme="tinted" key={size} />;
    })}
    </Flex>;
}`,...e.parameters?.docs?.source}}};export{n as Default,r as Loading,e as Sizes,T as __namedExportsOrder,y as default};
