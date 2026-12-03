var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a7 as o,c as p}from"./iframe-BhAxpwwN.js";import{B as d}from"./BreadcrumbsLink-B0tHUWg4.js";import{S as u}from"./ArrowLeft-Yipufe0v.js";import{F as g}from"./Flex-ygVVEuiF.js";import{S as b}from"./ArrowRedo-BKR_hwRz.js";import{S as k}from"./ClockDashed-Bh-Vzfvp.js";import{C as B}from"./ContextMenu-DzO1NjkI.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-Bg-cwEzP.js";import"./useDropdownMenuController-Dl-FnX5z.js";import"./useIsDesktop-D1tvvB2c.js";import"./Dropdown-lhnDSgFn.js";import"./SearchField-DJvIzKXl.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-Cm583tfe.js";import"./MenuListItem-DtlGHvbM.js";import"./MenuListDivider-1oY0_8YY.js";import"./MenuItem-BS4adxBC.js";import"./CheckboxUncheckedIcon-Bg1jMx-3.js";import"./RadioUncheckedIcon-D1LxSpMT.js";import"./ItemMedia-CKxaYzQI.js";import"./Avatar-D1tediEs.js";import"./AvatarGroup-zgDfX9Aa.js";import"./ItemLabel-BsdUlbvs.js";import"./Heading-DBYMcYob.js";import"./useHighlightedText-xGC5TId5.js";import"./ItemControls-BgBj9WEp.js";import"./Badge-fCjihXpC.js";import"./Tooltip-DrQTouNH.js";import"./ChevronRight-BvjCdpjH.js";import"./FieldBase-Ce54exsC.js";import"./Typography-Dxw402H9.js";import"./Field-NTx34InA.js";import"./Label-EZYoT7Nx.js";import"./Input-DTP9R3Ef.js";import"./useMenu-RlBuyGAx.js";import"./InformationSquare-BSi_Tl5E.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
