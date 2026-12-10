var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a8 as o,c as p}from"./iframe-CKI-OX2s.js";import{B as d}from"./BreadcrumbsLink-8QR3yaO4.js";import{S as u}from"./ArrowLeft-_p_HDE1Y.js";import{F as g}from"./Flex-BiYkMix8.js";import{S as b}from"./ArrowRedo-DEJtgPJs.js";import{S as k}from"./ClockDashed-DtjPh2f3.js";import{C as B}from"./ContextMenu-DotZqqjT.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-DxQ14R5E.js";import"./useDropdownMenuController-mUjSgD74.js";import"./useIsDesktop-BeECfYmu.js";import"./Dropdown-BiLHAYPa.js";import"./SearchField-BFppGNn9.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemMedia-Al-3C92r.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./ItemLabel-ByTDXDYP.js";import"./Heading-V6MiKGZq.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./ItemControls-DEFzT1Hd.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./ChevronRight-DVH7aVaa.js";import"./FieldBase-DyV6g92Z.js";import"./Typography-DRzNNwHe.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";import"./useMenu-C910i1Kj.js";import"./InformationSquare-aCo3-Nmq.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
