var d=Object.defineProperty;var r=(p,c)=>d(p,"name",{value:c,configurable:!0});import{a8 as t,c as n,T as m}from"./iframe-CcLz7zh4.js";import{S as B}from"./SearchField-Rhah3bzo.js";import{B as o}from"./ButtonGroup-DdVyUcjf.js";import{B as a}from"./ButtonGroupDivider-CztJ2oiD.js";import{S as l}from"./ChevronUpDown-tXtR22Dv.js";import{S as h}from"./Plus--NHeYPAE.js";import{S as x}from"./Bookmark-BDPWaECS.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./ItemLabel-BfoOP4Wy.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./ChevronRight-DpwNIDq0.js";import"./FieldBase-CogQoM8T.js";import"./Typography-Bt_mcOPF.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./Input-Bwdn0dDJ.js";import"./useMenu-DothR7_q.js";import"./InformationSquare-iA2jjxTV.js";const V={title:"Button/ButtonGroup",component:o,parameters:{},args:{children:"Button"}},e=r(()=>t.jsxs(o,{children:[t.jsx(n,{children:"Button"}),t.jsx(n,{children:"Button"}),t.jsx(n,{children:"Button"})]}),"Default"),s=r(()=>t.jsxs(o,{connected:!0,children:[t.jsx(n,{children:"Button 1"}),t.jsx(n,{children:"Button 2"}),t.jsx(n,{children:"Button 3"})]}),"Connected"),i=r(()=>t.jsxs(o,{connected:!0,children:[t.jsx(n,{children:"Button 1"}),t.jsx(a,{}),t.jsx(n,{children:"Button 2"}),t.jsx(a,{}),t.jsx(n,{children:"Button 3"})]}),"WithDivider"),u=r(()=>t.jsxs(o,{size:"xs",children:[t.jsxs(n,{children:[t.jsx("span",{children:"Menu"}),t.jsx(l,{})]}),t.jsx(B,{placeholder:"Search"}),t.jsxs(o,{connected:!0,variant:"tinted",children:[t.jsx(n,{variant:"tinted",children:"Filter"}),t.jsx(a,{variant:"tinted"}),t.jsx(n,{variant:"tinted",children:t.jsx(m,{})})]}),t.jsxs(n,{variant:"outline",children:[t.jsx(h,{}),t.jsx("span",{children:"Add"})]}),t.jsxs(n,{variant:"ghost",children:[t.jsx(x,{}),t.jsx("span",{children:"Save"})]})]}),"Toolbar");e.__docgenInfo={description:"",methods:[],displayName:"Default"};s.__docgenInfo={description:"",methods:[],displayName:"Connected"};i.__docgenInfo={description:"",methods:[],displayName:"WithDivider"};u.__docgenInfo={description:"",methods:[],displayName:"Toolbar"};const Y=["Default","Connected","WithDivider","Toolbar"];e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup>
      <Button>Button</Button>
      <Button>Button</Button>
      <Button>Button</Button>
    </ButtonGroup>;
}`,...e.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup connected>
      <Button>Button 1</Button>
      <Button>Button 2</Button>
      <Button>Button 3</Button>
    </ButtonGroup>;
}`,...s.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup connected>
      <Button>Button 1</Button>
      <ButtonGroupDivider />
      <Button>Button 2</Button>
      <ButtonGroupDivider />
      <Button>Button 3</Button>
    </ButtonGroup>;
}`,...i.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`() => {
  return <ButtonGroup size="xs">
      <Button>
        <span>Menu</span>
        <ChevronUpDownIcon />
      </Button>
      <SearchField placeholder="Search" />
      <ButtonGroup connected variant="tinted">
        <Button variant="tinted">Filter</Button>
        <ButtonGroupDivider variant="tinted" />
        <Button variant="tinted">
          <XMarkIcon />
        </Button>
      </ButtonGroup>
      <Button variant="outline">
        <PlusIcon />
        <span>Add</span>
      </Button>
      <Button variant="ghost">
        <BookmarkIcon />
        <span>Save</span>
      </Button>
    </ButtonGroup>;
}`,...u.parameters?.docs?.source}}};export{s as Connected,e as Default,u as Toolbar,i as WithDivider,Y as __namedExportsOrder,V as default};
