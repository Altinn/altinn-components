var F=Object.defineProperty;var i=(r,e)=>F(r,"name",{value:e,configurable:!0});import{a6 as t}from"./iframe-CHrIw2La.js";import{S as m}from"./SelectDateFilter-BHNP1cAU.js";import{t as s}from"./example.data-CzCFoGbj.js";import{a as l}from"./example.hooks-bX0Yrvbf.js";import{T as p,a as c}from"./Toolbar-ClGV75X9.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemMedia-ChVL488S.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./ItemLabel-wm5NzTU4.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./ItemControls-BDRo-FHD.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./ChevronRight-CR30_9Wu.js";import"./ArrowUndo-BNQqEwSO.js";import"./MenuListDivider-BN4NekVA.js";import"./Fieldset-BK53Wjkt.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";import"./SearchField-DsfxNW9V.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./FieldBase-P7yogLuD.js";import"./Typography-BaLs3PTx.js";import"./useMenu-C8dV6tP7.js";import"./InformationSquare-KW4NQtQO.js";import"./Paperclip-3NHYRNWc.js";import"./Eye-DVBYrFBp.js";import"./MenuHamburger-Y7e4-7lS.js";import"./useDropdownMenuController-C3VNAAow.js";import"./Dropdown-BoDvFAz7.js";import"./Plus-Dd7vCpZJ.js";import"./ButtonGroup-CjG7aV2R.js";import"./ButtonGroupDivider-DHLV3PuI.js";import"./ChevronUpDown-Dj9OxQgA.js";import"./ToolbarMenu-Cm88S82O.js";import"./ToolbarSearch-CbkuftVP.js";const ot={title:"Toolbar/SelectDateFilter",component:m,parameters:{},args:{}},o=i(()=>{const r=l({filters:[{...s,as:m}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(p,{children:t.jsx(c,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"Datepicker"),n=i(()=>{const r=l({filters:[{...s,as:m,removable:!0}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(p,{children:t.jsx(c,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"RemovableDatepicker"),a=i(()=>{const r=s.items.map(d=>({...d,name:"date"})),e=l({filters:[{...s,items:r,name:"date",as:m}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(p,{children:t.jsx(c,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"CustomName"),nt=["Datepicker","RemovableDatepicker","CustomName"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      as: SelectDateFilter
    }],
    defaultFilterState: {}
  });
  return <div>
      <Toolbar>
        <ToolbarFilter {...inboxFilter} />
      </Toolbar>
      <hr />
      {JSON.stringify(inboxFilter.filterState)}
    </div>;
}`,...o.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      as: SelectDateFilter,
      removable: true
    }],
    defaultFilterState: {}
  });
  return <div>
      <Toolbar>
        <ToolbarFilter {...inboxFilter} />
      </Toolbar>
      <hr />
      {JSON.stringify(inboxFilter.filterState)}
    </div>;
}`,...n.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  const items = timeFilter.items.map(item => {
    return {
      ...item,
      name: 'date'
    };
  });
  const inboxFilter = useInboxFilter({
    filters: [{
      ...timeFilter,
      items,
      name: 'date',
      as: SelectDateFilter
    }],
    defaultFilterState: {}
  });
  return <div>
      <Toolbar>
        <ToolbarFilter {...inboxFilter} />
      </Toolbar>
      <hr />
      {JSON.stringify(inboxFilter.filterState)}
    </div>;
}`,...a.parameters?.docs?.source}}};export{a as CustomName,o as Datepicker,n as RemovableDatepicker,nt as __namedExportsOrder,ot as default};
