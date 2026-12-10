var l=Object.defineProperty;var c=(a,n)=>l(a,"name",{value:n,configurable:!0});import{a7 as o,c as p}from"./iframe-CI2DOTSa.js";import{B as d}from"./BreadcrumbsLink-zDYNWqrL.js";import{S as u}from"./ArrowLeft-jkZMSO8v.js";import{F as g}from"./Flex-BfAY-K5l.js";import{S as b}from"./ArrowRedo-UruJ8XP7.js";import{S as k}from"./ClockDashed-CCNlbBax.js";import{C as B}from"./ContextMenu-CuKFko5_.js";import"./preload-helper-Cc2_yIPf.js";import"./ArrowRight-CfJlE1mE.js";import"./useDropdownMenuController-pag6B5uI.js";import"./useIsDesktop-B40ZOq6X.js";import"./Dropdown-C6x-ubRs.js";import"./SearchField-CZYdsxKt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./MenuListItem-DgKzHAJH.js";import"./MenuListDivider-B3qO0ECa.js";import"./MenuItem-oMkkpdVp.js";import"./CheckboxUncheckedIcon-J0MA2C9M.js";import"./RadioUncheckedIcon-DIRzNXB8.js";import"./ItemMedia-B08rTNFu.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./ItemLabel-arNhUSiZ.js";import"./Heading-DXdw1r5U.js";import"./useHighlightedText-CbfmAxv-.js";import"./ItemControls-BiSDPHZj.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./ChevronRight-CKWuyEpl.js";import"./FieldBase-BcO4aKFU.js";import"./Typography-BxEcaSQX.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";import"./useMenu-xK80mrvP.js";import"./InformationSquare-CY9vkcRG.js";const x="_controls_9bu1z_7",S={controls:x},f=c(({color:a,padding:n,breadcrumbs:s,backButton:i={as:"a",label:"Back"},controls:m})=>o.jsxs(g,{as:"nav",direction:"row",align:"center",justify:"between",color:a,padding:n,children:[s?o.jsx(d,{items:s}):o.jsxs(p,{...i,variant:"ghost",size:"sm",children:[o.jsx(u,{"aria-hidden":"true"}),o.jsx("span",{children:i?.label||"Back"})]}),m&&o.jsx("div",{className:S.controls,children:m})]}),"PageNav"),no={title:"Page/PageNav",component:f,tags:["autodocs"],parameters:{},args:{backButton:{label:"Tilbake"}}},t={args:{breadcrumbs:[{label:"Home"},{label:"Section"},{label:"Article"}]}},r={args:{backButton:{label:"Tilbake"}}},e={args:{backButton:{label:"Tilbake"},controls:o.jsx(B,{id:"context-menu",items:[{id:"1",groupId:"1",icon:b,title:"Del og gi tilgang"},{id:"5",groupId:"3",icon:k,title:"Aktivitetslogg"}]})}},so=["Breadcrumbs","BackButton","BackButtonAndControls"];t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
