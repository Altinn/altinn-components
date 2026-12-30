import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,on as n,r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./ArrowLeft-HExV6Zkf.js";import{n as o,t as s}from"./ArrowRedo-D1ke1Kbb.js";import{n as c,t as l}from"./ClockDashed-D7b-hNN6.js";import{n as u,t as d}from"./ContextMenu-BnzBtJ8e.js";import{n as f,t as p}from"./BreadcrumbsLink-BsRA6mEe.js";import{n as m,t as h}from"./Flex-B_PdxzHn.js";var g,_,v;function y(){return(y=e((()=>{g=`_nav_9bu1z_1`,_=`_controls_9bu1z_7`,v={nav:g,controls:_}})))()}var b,x;function S(){return(S=e((()=>{i(),f(),r(),m(),y(),b=n(),x=({color:e,padding:n,breadcrumbs:r,backButton:i={as:`a`,label:`Back`},controls:o})=>(0,b.jsxs)(h,{as:`nav`,direction:`row`,align:`center`,justify:`between`,color:e,padding:n,children:[r?(0,b.jsx)(p,{items:r}):(0,b.jsxs)(t,{...i,variant:`ghost`,size:`sm`,children:[(0,b.jsx)(a,{"aria-hidden":`true`}),(0,b.jsx)(`span`,{children:i?.label||`Back`})]}),o&&(0,b.jsx)(`div`,{className:v.controls,children:o})]}),x.__docgenInfo={description:`Page navigation bar with Back button and controls.`,methods:[],displayName:`PageNav`,props:{color:{required:!1,tsType:{name:`union`,raw:`'neutral' | 'company' | 'person'`,elements:[{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`}]},description:``},padding:{required:!1,tsType:{name:`union`,raw:`0 | 2`,elements:[{name:`literal`,value:`0`},{name:`literal`,value:`2`}]},description:``},backButton:{required:!1,tsType:{name:`intersection`,raw:`ButtonProps & { as?: 'a' | 'button'; label?: string }`,elements:[{name:`intersection`,raw:`{
  as?: React.ElementType;
  size?: ButtonSize;
  variant?: ButtonVariant;
  rounded?: boolean;
  icon?: ButtonIconProps['icon'];
  href?: string;
} & Omit<DsButtonProps, 'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'>`,elements:[{name:`signature`,type:`object`,raw:`{
  as?: React.ElementType;
  size?: ButtonSize;
  variant?: ButtonVariant;
  rounded?: boolean;
  icon?: ButtonIconProps['icon'];
  href?: string;
}`,signature:{properties:[{key:`as`,value:{name:`ReactElementType`,raw:`React.ElementType`,required:!1}},{key:`size`,value:{name:`union`,raw:`'xs' | 'mini' | DsButtonProps['data-size']`,elements:[{name:`literal`,value:`'xs'`},{name:`literal`,value:`'mini'`},{name:`DsButtonProps['data-size']`,raw:`DsButtonProps['data-size']`}],required:!1}},{key:`variant`,value:{name:`union`,raw:`'solid' | 'outline' | 'tinted' | 'ghost' | 'subtle' | 'custom' | DsButtonProps['variant']`,elements:[{name:`literal`,value:`'solid'`},{name:`literal`,value:`'outline'`},{name:`literal`,value:`'tinted'`},{name:`literal`,value:`'ghost'`},{name:`literal`,value:`'subtle'`},{name:`literal`,value:`'custom'`},{name:`DsButtonProps['variant']`,raw:`DsButtonProps['variant']`}],required:!1}},{key:`rounded`,value:{name:`boolean`,required:!1}},{key:`icon`,value:{name:`ButtonIconProps['icon']`,raw:`ButtonIconProps['icon']`,required:!1}},{key:`href`,value:{name:`string`,required:!1}}]}},{name:`Omit`,elements:[{name:`DsButtonProps`},{name:`union`,raw:`'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'`,elements:[{name:`literal`,value:`'icon'`},{name:`literal`,value:`'variant'`},{name:`literal`,value:`'asChild'`},{name:`literal`,value:`'data-size'`},{name:`literal`,value:`'data-color'`},{name:`literal`,value:`'data-variant'`},{name:`literal`,value:`'data-rounded'`}]}],raw:`Omit<DsButtonProps, 'icon' | 'variant' | 'asChild' | 'data-size' | 'data-color' | 'data-variant' | 'data-rounded'>`}]},{name:`signature`,type:`object`,raw:`{ as?: 'a' | 'button'; label?: string }`,signature:{properties:[{key:`as`,value:{name:`union`,raw:`'a' | 'button'`,elements:[{name:`literal`,value:`'a'`},{name:`literal`,value:`'button'`}],required:!1}},{key:`label`,value:{name:`string`,required:!1}}]}}]},description:``,defaultValue:{value:`{
  as: 'a',
  label: 'Back',
}`,computed:!1}},breadcrumbs:{required:!1,tsType:{name:`Array`,elements:[{name:`BreadcrumbsLinkProps`}],raw:`BreadcrumbsLinkProps[]`},description:``},controls:{required:!1,tsType:{name:`ReactNode`},description:``}}}})))()}var C,w,T,E,D,O;function k(){return(k=e((()=>{o(),c(),u(),S(),C=n(),w={title:`Page/PageNav`,component:x,tags:[`autodocs`],parameters:{},args:{backButton:{label:`Tilbake`}}},T={args:{breadcrumbs:[{label:`Home`},{label:`Section`},{label:`Article`}]}},E={args:{backButton:{label:`Tilbake`}}},D={args:{backButton:{label:`Tilbake`},controls:(0,C.jsx)(d,{id:`context-menu`,items:[{id:`1`,groupId:`1`,icon:s,title:`Del og gi tilgang`},{id:`5`,groupId:`3`,icon:l,title:`Aktivitetslogg`}]})}},O=[`Breadcrumbs`,`BackButton`,`BackButtonAndControls`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    breadcrumbs: [{
      label: 'Home'
    }, {
      label: 'Section'
    }, {
      label: 'Article'
    }]
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    backButton: {
      label: 'Tilbake'
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source}}}})))()}k();export{E as BackButton,D as BackButtonAndControls,T as Breadcrumbs,O as __namedExportsOrder,w as default};