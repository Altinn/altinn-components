import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{n,t as r}from"./SelectDateFilter-DGle-ybd.js";import{i,n as a,r as o,t as s}from"./Toolbar-BkKOjE8C.js";import{i as c,r as l}from"./example.data-CpIHhBSn.js";import{r as u,t as d}from"./example.hooks-CX_6cLIa.js";var f,p,m,h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{a(),i(),n(),l(),d(),f=t(),{expect:p,userEvent:m,waitFor:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Toolbar/SelectDateFilter`,component:r,parameters:{},args:{}},v=()=>{let e=u({filters:[{...c,as:r}],defaultFilterState:{}});return(0,f.jsxs)(`div`,{children:[(0,f.jsx)(s,{children:(0,f.jsx)(o,{...e})}),(0,f.jsx)(`hr`,{}),JSON.stringify(e.filterState)]})},y=()=>{let e=u({filters:[{...c,as:r,removable:!0}],defaultFilterState:{}});return(0,f.jsxs)(`div`,{children:[(0,f.jsx)(s,{children:(0,f.jsx)(o,{...e})}),(0,f.jsx)(`hr`,{}),JSON.stringify(e.filterState)]})},b=()=>{let e=c.items.map(e=>({...e,name:`date`})),t=u({filters:[{...c,items:e,name:`date`,as:r}],defaultFilterState:{}});return(0,f.jsxs)(`div`,{children:[(0,f.jsx)(s,{children:(0,f.jsx)(o,{...t})}),(0,f.jsx)(`hr`,{}),JSON.stringify(t.filterState)]})},x={globals:{viewport:{value:`mobile1`}},parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsx)(v,{}),play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument;p(window.innerWidth).toBeLessThan(1024),await m.click(await t.findByRole(`button`,{name:`Dato ...: Tid`}));let r=await g(n.body).findByRole(`dialog`,{name:`Dato ...`});await m.click(g(r).getByRole(`button`,{name:`Spesifiser dato ...`}));let i=await g(r).findByRole(`button`,{name:`Tilbake`});await h(()=>p(i).toHaveFocus());let a=m.setup();await a.keyboard(`{Enter>}`),await h(()=>{let[e]=g(r).getAllByRole(`listitem`);p(e.contains(n.activeElement)).toBe(!0)}),await a.keyboard(`{/Enter}`),p(r.matches(`:modal`)).toBe(!0),p(r.querySelector(`[aria-current]`)).toBeNull()}},S={parameters:{screenshot:{skip:!0}},render:()=>(0,f.jsx)(v,{}),play:async({canvasElement:e})=>{let t=g(e),n=e.ownerDocument,r=await t.findByRole(`button`,{name:`Dato ...: Tid`});p(r).toHaveAttribute(`aria-haspopup`,`dialog`),await m.click(r);let i=await g(n.body).findByRole(`dialog`,{name:`Dato ...`});p(r).toHaveAttribute(`aria-controls`,i.id);let a=g(i).getByRole(`listbox`);await h(()=>p(a.contains(n.activeElement)).toBe(!0)),p(a.id).toBeTruthy(),p(g(a).getAllByRole(`option`)).toHaveLength(7),p(n.querySelectorAll(`[role="menu"], [role="datepicker"]`)).toHaveLength(0),await m.click(g(a).getByRole(`option`,{name:`Spesifiser dato ...`}));let o=await g(i).findByRole(`button`,{name:`Tilbake`});await h(()=>p(o).toHaveFocus()),await m.click(o),await h(()=>p(g(i).getByRole(`listbox`).contains(n.activeElement)).toBe(!0))}},v.__docgenInfo={description:``,methods:[],displayName:`Datepicker`},y.__docgenInfo={description:``,methods:[],displayName:`RemovableDatepicker`},b.__docgenInfo={description:``,methods:[],displayName:`CustomName`},C=[`Datepicker`,`RemovableDatepicker`,`CustomName`,`FocusFollowsTheViewOnMobile`,`FocusFollowsTheView`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`() => {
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
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`() => {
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
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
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
    expect(window.innerWidth).toBeLessThan(1024);
    await userEvent.click(await canvas.findByRole('button', {
      name: 'Dato ...: Tid'
    }));
    const dialog = await within(doc.body).findByRole('dialog', {
      name: 'Dato ...'
    });
    await userEvent.click(within(dialog).getByRole('button', {
      name: 'Spesifiser dato ...'
    }));
    const back = await within(dialog).findByRole('button', {
      name: 'Tilbake'
    });
    await waitFor(() => expect(back).toHaveFocus());

    // Focus moves while Enter is still down, and releasing it should not choose the first item.
    const user = userEvent.setup();
    await user.keyboard('{Enter>}');
    await waitFor(() => {
      const [firstItem] = within(dialog).getAllByRole('listitem');
      expect(firstItem.contains(doc.activeElement)).toBe(true);
    });
    await user.keyboard('{/Enter}');
    expect(dialog.matches(':modal')).toBe(true);
    expect(dialog.querySelector('[aria-current]')).toBeNull();
  }
}`,...x.parameters?.docs?.source},description:{story:`Below desktop width there are no arrow keys, so focus goes to the first item when the date form closes.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}}})))()}w();export{b as CustomName,v as Datepicker,S as FocusFollowsTheView,x as FocusFollowsTheViewOnMobile,y as RemovableDatepicker,C as __namedExportsOrder,_ as default};