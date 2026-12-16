var S=Object.defineProperty;var a=(e,r)=>S(e,"name",{value:r,configurable:!0});import{a8 as t}from"./iframe-CcLz7zh4.js";import{S as b}from"./SelectDateFilter-CKKRzNPa.js";import{t as u}from"./example.data-BhBxAHfA.js";import{a as v}from"./example.hooks-BuQYlJyd.js";import{T as g,a as w}from"./Toolbar-D0Rdh6ej.js";import"./preload-helper-Cc2_yIPf.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./ItemLabel-BfoOP4Wy.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./ChevronRight-DpwNIDq0.js";import"./ArrowUndo-iMXLf2NH.js";import"./MenuListDivider-DrZxnaQE.js";import"./Fieldset-cmjfd-Fn.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./Input-Bwdn0dDJ.js";import"./SearchField-Rhah3bzo.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./FieldBase-CogQoM8T.js";import"./Typography-Bt_mcOPF.js";import"./useMenu-DothR7_q.js";import"./InformationSquare-iA2jjxTV.js";import"./Paperclip-DiOb2wh6.js";import"./Eye-B5rwGAhh.js";import"./MenuHamburger-hwGsHZdl.js";import"./useDropdownMenuController-Ct9H3C70.js";import"./useIsDesktop-BB1HbD6K.js";import"./Dropdown-CP7Z2Akm.js";import"./Plus--NHeYPAE.js";import"./ButtonGroup-DdVyUcjf.js";import"./ButtonGroupDivider-CztJ2oiD.js";import"./ChevronUpDown-tXtR22Dv.js";import"./ToolbarMenu-bLYmFtc6.js";import"./ToolbarSearch-BZgf6TLY.js";const{expect:o,userEvent:F,waitFor:f,within:i}=__STORYBOOK_MODULE_TEST__,xt={title:"Toolbar/SelectDateFilter",component:b,parameters:{},args:{}},s=a(()=>{const e=v({filters:[{...u,as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"Datepicker"),l=a(()=>{const e=v({filters:[{...u,as:b,removable:!0}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...e})}),t.jsx("hr",{}),JSON.stringify(e.filterState)]})},"RemovableDatepicker"),c=a(()=>{const e=u.items.map(n=>({...n,name:"date"})),r=v({filters:[{...u,items:e,name:"date",as:b}],defaultFilterState:{}});return t.jsxs("div",{children:[t.jsx(g,{children:t.jsx(w,{...r})}),t.jsx("hr",{}),JSON.stringify(r.filterState)]})},"CustomName"),d={parameters:{screenshot:{skip:!0}},render:a(()=>t.jsx(s,{}),"render"),play:a(async({canvasElement:e})=>{const r=i(e),n=e.ownerDocument,x=await r.findByRole("button",{name:"Dato ...: Tid"});o(x).toHaveAttribute("aria-haspopup","dialog"),await F.click(x);const m=await i(n.body).findByRole("dialog",{name:"Dato ..."});o(x).toHaveAttribute("aria-controls",m.id);const p=i(m).getByRole("listbox");await f(()=>o(p.contains(n.activeElement)).toBe(!0)),o(p.id).toBeTruthy(),o(i(p).getAllByRole("option")).toHaveLength(7),o(n.querySelectorAll('[role="menu"], [role="datepicker"]')).toHaveLength(0),await F.click(i(p).getByRole("option",{name:"Spesifiser dato ..."}));const h=await i(m).findByRole("button",{name:"Tilbake"});await f(()=>o(h).toHaveFocus()),await F.click(h),await f(()=>o(i(m).getByRole("listbox").contains(n.activeElement)).toBe(!0))},"play")};s.__docgenInfo={description:"",methods:[],displayName:"Datepicker"};l.__docgenInfo={description:"",methods:[],displayName:"RemovableDatepicker"};c.__docgenInfo={description:"",methods:[],displayName:"CustomName"};const Ft=["Datepicker","RemovableDatepicker","CustomName","FocusFollowsTheView"];s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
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
