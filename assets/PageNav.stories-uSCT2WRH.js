var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a8 as o,c as p}from"./iframe-4-R9Uchc.js";import{B as d}from"./BreadcrumbsLink-BreRdtSZ.js";import{S as u}from"./ArrowLeft-DKpmJAzL.js";import{F as g}from"./Flex-DGtox-id.js";import{S as b}from"./ArrowRedo-Cvm8HRst.js";import{S as k}from"./ClockDashed-BNWGyDEo.js";import{C as B}from"./ContextMenu-cljBCzum.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-QmDd_L8W.js";import"./useDropdownMenuController-CiczIT0Z.js";import"./useIsDesktop-Dez4UwX9.js";import"./Dropdown-tOuoUgip.js";import"./SearchField-CDtKptCg.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-sJL0GpTE.js";import"./MenuListItem-BdKSq-uF.js";import"./MenuListDivider-D3SIYYLM.js";import"./MenuItem-D7ip5vpv.js";import"./CheckboxUncheckedIcon-6Z7Pn0e4.js";import"./RadioUncheckedIcon-D4UnTj59.js";import"./ItemMedia-C9pcVHNa.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./ItemLabel-DIL21vQO.js";import"./Heading-2J_OT7ek.js";import"./useHighlightedText-Dubxt6b6.js";import"./ItemControls-CQdmyyKC.js";import"./Badge-DB6BSYpD.js";import"./Tooltip-CSapaPkU.js";import"./ChevronRight-PFHj0LpJ.js";import"./FieldBase-EoyQcpHv.js";import"./Typography-DERsI-Nh.js";import"./Field-CcQSziIe.js";import"./Label-DVe5uzq5.js";import"./Input-5pdyh51B.js";import"./useMenu-Bd5CGlE5.js";import"./InformationSquare-DIZVbH8L.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
