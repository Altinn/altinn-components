var c=Object.defineProperty;var m=(r,o)=>c(r,"name",{value:o,configurable:!0});import{a8 as e,c as d}from"./iframe-DqSyBMGT.js";import{B as p}from"./BreadcrumbsLink-cY2brEbv.js";import{S as v}from"./ArrowLeft-Dui-xFhf.js";import{F as g}from"./Flex-CwAM5gie.js";import{S as b}from"./ArrowRedo-_AnbCImI.js";import{S as B}from"./ClockDashed-BN6X6bcX.js";import{C as k}from"./ContextMenu-DS1PP0aQ.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-CI2nehi-.js";import"./useDropdownMenuController-B4F_QzsP.js";import"./useIsDesktop-BMxyWxNI.js";import"./Dropdown-CPhiQGv5.js";import"./SearchField-8f1qdIm9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-zOiRREI0.js";import"./MenuListItem-C6vACQvb.js";import"./MenuListDivider-D2yAu7uk.js";import"./MenuItem-XHu9ctfe.js";import"./CheckboxUncheckedIcon-AiB3BezT.js";import"./RadioUncheckedIcon-CeWM9V9x.js";import"./ItemMedia-BQvcgHPt.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./ItemLabel-DoXNKUEy.js";import"./Heading-HnyCx9kz.js";import"./useHighlightedText-qSgGyv2z.js";import"./ItemControls-Eg0OR_Sx.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./ChevronRight-Duyu8k4p.js";import"./FieldBase-BtxgQ9_6.js";import"./Typography-DaLgICdB.js";import"./Field-NEObCIEj.js";import"./Label-CVI4aP1N.js";import"./Input-BFZm6KaQ.js";import"./useMenu-CjqaLzf9.js";import"./InformationSquare-5YUyjLX7.js";const f="_controls_9bu1z_7",y={controls:f},u=m(({color:r,padding:o,breadcrumbs:i,backButton:s={as:"a",label:"Back"},controls:l})=>e.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:r,padding:o,children:[i?e.jsx(p,{items:i}):e.jsxs(d,{...s,variant:"ghost",size:"sm",children:[e.jsx(v,{"aria-hidden":"true"}),e.jsx("span",{children:s?.label||"Back"})]}),l&&e.jsx("div",{className:y.controls,children:l})]}),"PageNav");u.__docgenInfo={description:"Page navigation bar with Back button and controls.",methods:[],displayName:"PageNav",props:{color:{required:!1,tsType:{name:"union",raw:"'neutral' | 'company' | 'person'",elements:[{name:"literal",value:"'neutral'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},padding:{required:!1,tsType:{name:"union",raw:"0 | 2",elements:[{name:"literal",value:"0"},{name:"literal",value:"2"}]},description:""},backButton:{required:!1,tsType:{name:"intersection",raw:"ButtonProps & { as?: 'a' | 'button'; label?: string }",elements:[{name:"intersection",raw:`{
  as?: React.ElementType;
  size?: ButtonSize;
  variant?: ButtonVariant;
  rounded?: boolean;
  icon?: ButtonIconProps['icon'];
  href?: string;
} & Omit<DsButtonProps, 'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'>`,elements:[{name:"signature",type:"object",raw:`{
  as?: React.ElementType;
  size?: ButtonSize;
  variant?: ButtonVariant;
  rounded?: boolean;
  icon?: ButtonIconProps['icon'];
  href?: string;
}`,signature:{properties:[{key:"as",value:{name:"ReactElementType",raw:"React.ElementType",required:!1}},{key:"size",value:{name:"union",raw:"'xs' | 'mini' | DsButtonProps['data-size']",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'mini'"},{name:"DsButtonProps['data-size']",raw:"DsButtonProps['data-size']"}],required:!1}},{key:"variant",value:{name:"union",raw:"'solid' | 'outline' | 'tinted' | 'ghost' | 'subtle' | 'custom' | DsButtonProps['variant']",elements:[{name:"literal",value:"'solid'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'tinted'"},{name:"literal",value:"'ghost'"},{name:"literal",value:"'subtle'"},{name:"literal",value:"'custom'"},{name:"DsButtonProps['variant']",raw:"DsButtonProps['variant']"}],required:!1}},{key:"rounded",value:{name:"boolean",required:!1}},{key:"icon",value:{name:"ButtonIconProps['icon']",raw:"ButtonIconProps['icon']",required:!1}},{key:"href",value:{name:"string",required:!1}}]}},{name:"Omit",elements:[{name:"DsButtonProps"},{name:"union",raw:"'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'",elements:[{name:"literal",value:"'icon'"},{name:"literal",value:"'variant'"},{name:"literal",value:"'asChild'"},{name:"literal",value:"'data-size'"},{name:"literal",value:"'data-color'"},{name:"literal",value:"'data-variant'"},{name:"literal",value:"'data-rounded'"}]}],raw:"Omit<DsButtonProps, 'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'>"}]},{name:"signature",type:"object",raw:"{ as?: 'a' | 'button'; label?: string }",signature:{properties:[{key:"as",value:{name:"union",raw:"'a' | 'button'",elements:[{name:"literal",value:"'a'"},{name:"literal",value:"'button'"}],required:!1}},{key:"label",value:{name:"string",required:!1}}]}}]},description:"",defaultValue:{value:`{
  as: 'a',
  label: 'Back',
}`,computed:!1}},breadcrumbs:{required:!1,tsType:{name:"Array",elements:[{name:"BreadcrumbsLinkProps"}],raw:"BreadcrumbsLinkProps[]"},description:""},controls:{required:!1,tsType:{name:"ReactNode"},description:""}}};const oe={title:"Page/PageNav",component:u,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},a={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},t={args:{backButton:{label:"Tilbake"}}},n={args:{backButton:{label:"Tilbake"},controls:e.jsx(k,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:B,title:"Aktivitetslogg"}]})}},ie=["Breadcrumbs","BackButton","BackButtonAndControls"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    breadcrumbs: [{
      label: 'Home'
    }, {
      label: 'Section'
    }, {
      label: 'Article'
    }]
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    backButton: {
      label: 'Tilbake'
    }
  }
}`,...t.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    backButton: {
      label: 'Tilbake'
    },
    controls: <ContextMenu id="context-menu" items={[{
      id: '1',
      groupId: '1',
      icon: ArrowRedoIcon,
      title: 'Del og gi tilgang'
    }, {
      id: '5',
      groupId: '3',
      icon: ClockDashedIcon,
      title: 'Aktivitetslogg'
    }]} />
  }
}`,...n.parameters?.docs?.source}}};export{t as BackButton,n as BackButtonAndControls,a as Breadcrumbs,ie as __namedExportsOrder,oe as default};
