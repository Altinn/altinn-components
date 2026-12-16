var c=Object.defineProperty;var m=(r,o)=>c(r,"name",{value:o,configurable:!0});import{a8 as e,c as d}from"./iframe-C2Q_LPYE.js";import{B as p}from"./BreadcrumbsLink-DumQ1u2C.js";import{S as v}from"./ArrowLeft-D4oKIr5U.js";import{F as g}from"./Flex-Bza4r2_t.js";import{S as b}from"./ArrowRedo-CqOkehH-.js";import{S as B}from"./ClockDashed-ZVo17nqf.js";import{C as k}from"./ContextMenu-D5nxrQd0.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-BbziqHoB.js";import"./useDropdownMenuController-Dpe8Tluq.js";import"./useIsDesktop-DTBTz6bQ.js";import"./Dropdown-CDHmSCAm.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./MenuListItem-CfxghX8W.js";import"./MenuListDivider-HcAqsnL5.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemMedia-CuHxQThG.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./ItemLabel-Dgfu3sdN.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ItemControls-T0Bic9HU.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./ChevronRight-DYTi8OSu.js";import"./FieldBase-CsDqjFV-.js";import"./Typography-DsqxghWf.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./Input-DSYzzJrp.js";import"./useMenu-C_wwKOmU.js";import"./InformationSquare-Cg9-DvHn.js";const f="_controls_9bu1z_7",y={controls:f},u=m(({color:r,padding:o,breadcrumbs:i,backButton:s={as:"a",label:"Back"},controls:l})=>e.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:r,padding:o,children:[i?e.jsx(p,{items:i}):e.jsxs(d,{...s,variant:"ghost",size:"sm",children:[e.jsx(v,{"aria-hidden":"true"}),e.jsx("span",{children:s?.label||"Back"})]}),l&&e.jsx("div",{className:y.controls,children:l})]}),"PageNav");u.__docgenInfo={description:"Page navigation bar with Back button and controls.",methods:[],displayName:"PageNav",props:{color:{required:!1,tsType:{name:"union",raw:"'neutral' | 'company' | 'person'",elements:[{name:"literal",value:"'neutral'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"}]},description:""},padding:{required:!1,tsType:{name:"union",raw:"0 | 2",elements:[{name:"literal",value:"0"},{name:"literal",value:"2"}]},description:""},backButton:{required:!1,tsType:{name:"intersection",raw:"ButtonProps & { as?: 'a' | 'button'; label?: string }",elements:[{name:"intersection",raw:`{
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
}`,signature:{properties:[{key:"as",value:{name:"ReactElementType",raw:"React.ElementType",required:!1}},{key:"size",value:{name:"union",raw:"'xs' | 'mini' | DsButtonProps['data-size']",elements:[{name:"literal",value:"'xs'"},{name:"literal",value:"'mini'"},{name:"DsButtonProps['data-size']",raw:"DsButtonProps['data-size']"}],required:!1}},{key:"variant",value:{name:"union",raw:"'solid' | 'outline' | 'tinted' | 'ghost' | 'custom' | DsButtonProps['variant']",elements:[{name:"literal",value:"'solid'"},{name:"literal",value:"'outline'"},{name:"literal",value:"'tinted'"},{name:"literal",value:"'ghost'"},{name:"literal",value:"'custom'"},{name:"DsButtonProps['variant']",raw:"DsButtonProps['variant']"}],required:!1}},{key:"rounded",value:{name:"boolean",required:!1}},{key:"icon",value:{name:"ButtonIconProps['icon']",raw:"ButtonIconProps['icon']",required:!1}},{key:"href",value:{name:"string",required:!1}}]}},{name:"Omit",elements:[{name:"DsButtonProps"},{name:"union",raw:"'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'",elements:[{name:"literal",value:"'icon'"},{name:"literal",value:"'variant'"},{name:"literal",value:"'asChild'"},{name:"literal",value:"'data-size'"},{name:"literal",value:"'data-color'"},{name:"literal",value:"'data-variant'"},{name:"literal",value:"'data-rounded'"}]}],raw:"Omit<DsButtonProps, 'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'>"}]},{name:"signature",type:"object",raw:"{ as?: 'a' | 'button'; label?: string }",signature:{properties:[{key:"as",value:{name:"union",raw:"'a' | 'button'",elements:[{name:"literal",value:"'a'"},{name:"literal",value:"'button'"}],required:!1}},{key:"label",value:{name:"string",required:!1}}]}}]},description:"",defaultValue:{value:`{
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
