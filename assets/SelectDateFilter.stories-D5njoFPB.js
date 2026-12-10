var S=Object.defineProperty;var a=(e,r)=>S(e,"name",{value:r,configurable:!0});import{a8 as t}from"./iframe-DVBLGhVg.js";import{S as b}from"./SelectDateFilter-DIJybf79.js";import{t as u}from"./example.data-B_ugWKIJ.js";import{a as v}from"./example.hooks-Uab_h2uC.js";import{T as g,a as w}from"./Toolbar-CuYps-bj.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-Bwr8fGhS.js";import"./MenuItem-DDukmFaA.js";import"./CheckboxUncheckedIcon-DYkBJe5J.js";import"./RadioUncheckedIcon-DDrMsK2Y.js";import"./ItemMedia-DxVxd9HS.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./ItemLabel-BBf_cMg6.js";import"./Heading-DLwC73bc.js";import"./useHighlightedText-BbmhtHPx.js";import"./ItemControls-1-bXc3d7.js";import"./Badge-F4doC2N_.js";import"./Tooltip--Ig9WEP_.js";import"./ChevronRight-BT-5UNSI.js";import"./ArrowUndo-Cq8tb7FQ.js";import"./MenuListDivider-CUktSJI9.js";import"./Fieldset-CTO9L9Sj.js";import"./Field-DyMYvhMQ.js";import"./Label-87-EbtfX.js";import"./Input-B8Ap1BuG.js";import"./SearchField-dBcogpKr.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CuAP_JV3.js";import"./FieldBase-oBa-b773.js";import"./Typography-CtIZlnsm.js";import"./useMenu-SbZoRi0y.js";import"./InformationSquare-hjlxqx6M.js";import"./Paperclip-Dl-V1PUg.js";import"./Eye-CtZU5ieA.js";import"./MenuHamburger-CCISqoCL.js";import"./useDropdownMenuController-HPvDN4nB.js";import"./useIsDesktop-Cz1w8BWm.js";import"./Dropdown-BpTZDa3f.js";import"./Plus-DNNnSv8I.js";import"./ButtonGroup-C3B7OOB6.js";import"./ButtonGroupDivider-BwwbxUTM.js";import"./ChevronUpDown-BTeSPcaL.js";import"./ToolbarMenu-BfMZWFR_.js";import"./ToolbarSearch-BuCCJOmY.js";const{expect:o,userEvent:F,waitFor:f,within:i}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/SelectDateFilter",component:b,parameters:{},args:{}},s=a(()=>{const e=v({filters:[{...u,as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"Datepicker"),l=a(()=>{const e=v({filters:[{...u,as:b,removable:!0}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"RemovableDatepicker"),c=a(()=>{const e=u.items.map(n=>({...n,name:"date"})),r=v({filters:[{...u,items:e,name:"date",as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"CustomName"),d={parameters:{screenshot:{skip:!0}},render:a(()=>t.jsx(s,{}),"render"),play:a(async({canvasElement:e})=>{const r=i(e),n=e.ownerDocument,x=await r.findByRole("button",{name:"Dato ...: Tid"});o(x).toHaveAttribute("aria-haspopup","dialog"),await F.click(x);const m=await i(n.body).findByRole("dialog",{name:"Dato ..."});o(x).toHaveAttribute("aria-controls",m.id);const p=i(m).getByRole("listbox");await f(()=>o(p.contains(n.activeElement)).toBe(!0)),o(p.id).toBeTruthy(),o(i(p).getAllByRole("option")).toHaveLength(7),o(n.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0),await F.click(i(p).getByRole("option",{name:"Spesifiser dato ..."}));const h=await i(m).findByRole("button",{name:"Tilbake"});await f(()=>o(h).toHaveFocus()),await F.click(h),await f(()=>o(i(m).getByRole("listbox").contains(n.activeElement)).toBe(!0))},"play")};s.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};l.__docgenInfo={description:"",methods:[],displayName:"RemovableDatepicker"};c.__docgenInfo={description:"",methods:[],displayName:"CustomName"};const Ft=["Datepicker","RemovableDatepicker","CustomName","FocusFollowsTheView"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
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
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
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
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Datepicker />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    const doc = canvasElement.ownerDocument;
    const button = await canvas.findByRole('button', {
      name: 'Dato ...: Tid'
    });
    expect(button).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button);
    const dialog = await within(doc.body).findByRole('dialog', {
      name: 'Dato ...'
    });
    expect(button).toHaveAttribute('aria-controls', dialog.id);
    const listbox = within(dialog).getByRole('listbox');
    await waitFor(() => expect(listbox.contains(doc.activeElement)).toBe(true));
    expect(listbox.id).toBeTruthy();
    expect(within(listbox).getAllByRole('option')).toHaveLength(7);
    expect(doc.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0);
    await userEvent.click(within(listbox).getByRole('option', {
      name: 'Spesifiser dato ...'
    }));
    const back = await within(dialog).findByRole('button', {
      name: 'Tilbake'
    });
    await waitFor(() => expect(back).toHaveFocus());
    await userEvent.click(back);
    await waitFor(() => expect(within(dialog).getByRole('listbox').contains(doc.activeElement)).toBe(true));
  }
}`,...d.parameters?.docs?.source}}};export{c as CustomName,s as Datepicker,d as FocusFollowsTheView,l as RemovableDatepicker,Ft as __namedExportsOrder,xt as default};
