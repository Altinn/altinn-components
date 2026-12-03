var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a7 as o,c as p}from"./iframe-D0AVSsIM.js";import{B as d}from"./BreadcrumbsLink-CrF354hp.js";import{S as u}from"./ArrowLeft-DUV7h3Cx.js";import{F as g}from"./Flex-UNZ9vlnh.js";import{S as b}from"./ArrowRedo-BMVMzavL.js";import{S as k}from"./ClockDashed-DvBuZnAW.js";import{C as B}from"./ContextMenu-BPGD0HdM.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-DXei6--s.js";import"./useDropdownMenuController-DdCk2Foo.js";import"./useIsDesktop-BgH5MKYX.js";import"./Dropdown-B5z3crhq.js";import"./SearchField-D3uBw2oe.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./MenuListItem-BtapDzdC.js";import"./MenuListDivider-CzJLhTWM.js";import"./MenuItem-COEIlTu4.js";import"./CheckboxUncheckedIcon-Cm90Hh4s.js";import"./RadioUncheckedIcon-BmOe51uF.js";import"./ItemMedia-2Ju-ye6a.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./ItemLabel-DlyOcro8.js";import"./Heading-DzNY6hRR.js";import"./useHighlightedText-S41AchPC.js";import"./ItemControls-Ce5s5cuG.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./ChevronRight-Bsq0_UBG.js";import"./FieldBase-DYdly_pT.js";import"./Typography-Bg4MfwXH.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./Input-CYXNDAge.js";import"./useMenu-B7wf7qUu.js";import"./InformationSquare-6ro7vjFy.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
