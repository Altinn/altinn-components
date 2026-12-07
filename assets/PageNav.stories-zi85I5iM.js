var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a7 as o,c as p}from"./iframe-B6iwKedt.js";import{B as d}from"./BreadcrumbsLink-swE0O2Ba.js";import{S as u}from"./ArrowLeft-Dst1w7g3.js";import{F as g}from"./Flex-y3-eMD-G.js";import{S as b}from"./ArrowRedo-BuLzsIhV.js";import{S as k}from"./ClockDashed-Bbl6g8Pp.js";import{C as B}from"./ContextMenu-Dx72JB1z.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-CbG3UiBr.js";import"./useDropdownMenuController-CZAYwR-D.js";import"./useIsDesktop-D7Cs0yoo.js";import"./Dropdown-BFfJqTmu.js";import"./SearchField-dRxBYohk.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-BIlR2xci.js";import"./MenuListItem-CMmRee70.js";import"./MenuListDivider-BsXKLt7q.js";import"./MenuItem-B-sB76nL.js";import"./CheckboxUncheckedIcon-Circa_tP.js";import"./RadioUncheckedIcon-DItC03dI.js";import"./ItemMedia-BWEUuc1i.js";import"./Avatar-5ivDjl-K.js";import"./AvatarGroup-dqyCW4BS.js";import"./ItemLabel-qWQOuqYj.js";import"./Heading-BebmQBgg.js";import"./useHighlightedText-BHdvJxgd.js";import"./ItemControls-DH1Ow-iH.js";import"./Badge-CIk8bY_6.js";import"./Tooltip-DGGcDpA_.js";import"./ChevronRight-Cdc7z9z8.js";import"./FieldBase-DMZKi0Lq.js";import"./Typography-BHUkz2b-.js";import"./Field-DfoZn5zL.js";import"./Label-CqCTJGli.js";import"./Input-bLCZsqVX.js";import"./useMenu-BQk-oRNT.js";import"./InformationSquare-uNX7EDFk.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    breadcrumbs: [{
      label: 'Home'
    }, {
      label: 'Section'
    }, {
      label: 'Article'
    }]
  }
}`,...t.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    backButton: {
      label: 'Tilbake'
    }
  }
}`,...r.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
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
}`,...e.parameters?.docs?.source}}};export{r as BackButton,e as BackButtonAndControls,t as Breadcrumbs,so as __namedExportsOrder,no as default};
