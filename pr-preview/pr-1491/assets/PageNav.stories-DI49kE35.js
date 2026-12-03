var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a7 as o,c as p}from"./iframe-Djj7nMx7.js";import{B as d}from"./BreadcrumbsLink-CqKXNNr-.js";import{S as u}from"./ArrowLeft-BXhkEZxp.js";import{F as g}from"./Flex-DiQzZ4Y_.js";import{S as b}from"./ArrowRedo-Dglywn3M.js";import{S as k}from"./ClockDashed-BFPEXeBn.js";import{C as B}from"./ContextMenu-CQzVrBsz.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-Du6LQQqF.js";import"./useDropdownMenuController-Dzd-QCvW.js";import"./useIsDesktop-CkOHN_Or.js";import"./Dropdown-UMHy3Yb4.js";import"./SearchField-y34helrw.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-bpT7swm4.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemMedia-CjlqZw8f.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./ItemLabel-BQ5U9KFr.js";import"./Heading-BqR6wBtk.js";import"./useHighlightedText-C5bx2wc4.js";import"./ItemControls-BBwmii7W.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./ChevronRight-cpcT8Hoz.js";import"./FieldBase-uHUJds5A.js";import"./Typography-bbezlo5e.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./useMenu-NpRCfHXE.js";import"./InformationSquare-Cp7IwSG-.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
