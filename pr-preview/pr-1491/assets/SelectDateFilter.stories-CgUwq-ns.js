var F=Object.defineProperty;var i=(r,e)=>F(r,"name",{value:e,configurable:!0});import{a6 as t}from"./iframe-BxWaoqj6.js";import{S as m}from"./SelectDateFilter-CNGhWjD5.js";import{t as s}from"./example.data-BW32uKEd.js";import{a as l}from"./example.hooks-BcpLbMZI.js";import{T as p,a as c}from"./Toolbar-CvbmGu8F.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemMedia-D9ET2jDL.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./ItemLabel-CuOZLQYJ.js";import"./Heading-CVggwL1y.js";import"./useHighlightedText-Ce00kPv4.js";import"./ItemControls-Bq3MTIam.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./ChevronRight-DCNaUSF-.js";import"./ArrowUndo-Hhu4MjPg.js";import"./MenuListDivider-Dag_T1yY.js";import"./Fieldset-DcIk7H0C.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./SearchField-BTZ93L-V.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./FieldBase-Dqb8O7n0.js";import"./Typography-BzRcBAI3.js";import"./useMenu-Dkf53BM9.js";import"./InformationSquare-vWE2_kYB.js";import"./Paperclip-CuInnf1y.js";import"./Eye-DB1_tfzQ.js";import"./MenuHamburger-CrTPYJHh.js";import"./useDropdownMenuController-Dxu8yeRc.js";import"./Dropdown-Ctr0zN8b.js";import"./Plus-B3MDbgHw.js";import"./ButtonGroup-CiA0jhgm.js";import"./ButtonGroupDivider-DiKlXq_7.js";import"./ChevronUpDown-CWjGwi6U.js";import"./ToolbarMenu-CpxpnhI-.js";import"./ToolbarSearch-DtnXTPZH.js";const ot={title:"Toolbar/SelectDateFilter",component:m,parameters:{},args:{}},o=i(()=>{const r=l({filters:[{...s,as:m}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(p,{children:t.jsx(c,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"Datepicker"),n=i(()=>{const r=l({filters:[{...s,as:m,removable:!0}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(p,{children:t.jsx(c,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"RemovableDatepicker"),a=i(()=>{const r=s.items.map(d=>({...d,name:"date"})),e=l({filters:[{...s,items:r,name:"date",as:m}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(p,{children:t.jsx(c,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"CustomName"),nt=["Datepicker","RemovableDatepicker","CustomName"];o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`() => {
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
