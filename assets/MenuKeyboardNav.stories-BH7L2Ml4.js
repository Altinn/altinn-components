import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{i as n,r}from"./SearchField-D0yVIKL3.js";var i,a,o,s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{n(),i=t(),{expect:a,userEvent:o,waitFor:s}=__STORYBOOK_MODULE_TEST__,c={title:`Menu/KeyboardNav`,component:r},l=!1,u=e=>e.querySelector(`[data-active="true"]`)?.textContent??``,d={render:()=>(0,i.jsx)(r,{open:!0,keyboardEvents:!0,items:[{role:`radio`,name:`actor`,value:`a`,title:`Alpha`},{role:`radio`,name:`actor`,value:`b`,title:`Påkjørt Elg AS`,disabled:!0,onClick:()=>{l=!0}},{role:`radio`,name:`actor`,value:`c`,title:`Omega`}]}),play:async({canvasElement:e})=>{l=!1,e.querySelector(`ul[role="menu"]`).focus(),await s(()=>a(u(e)).toContain(`Alpha`)),await o.keyboard(`{ArrowDown}`),await s(()=>a(u(e)).toContain(`Omega`)),a(u(e)).not.toContain(`Påkjørt Elg AS`),await o.keyboard(`{ArrowDown}`),await s(()=>a(u(e)).toContain(`Alpha`)),[...e.querySelectorAll(`[role="menuitemradio"]`)].find(e=>e.textContent?.includes(`Påkjørt Elg AS`)).click(),a(l).toBe(!1)}},f=[],p={parameters:{screenshot:{skip:!0}},render:()=>(0,i.jsxs)(i.Fragment,{children:[(0,i.jsx)(`button`,{type:`button`,children:`Outside`}),(0,i.jsx)(r,{id:`scoped`,open:!0,keyboardEvents:!0,keyboardScope:`focus`,a11yMode:`listbox`,"aria-label":`Bokstaver`,items:[`Alpha`,`Beta`,`Gamma`,`Beta to`].map(e=>({title:e,onClick:()=>{f.push(e)}}))})]}),play:async({canvasElement:e})=>{f=[];let t=e.querySelector(`ul[role="listbox"]`),n=e.querySelector(`button`),r=()=>e.querySelector(`[data-active="true"]`);a(t.id).toBe(`scoped-listbox`),a(t).toHaveAccessibleName(`Bokstaver`),n.focus(),await s(()=>a(r()).toHaveTextContent(`Alpha`)),await o.keyboard(`{ArrowDown}{End}g{Enter}`),a(r()).toHaveTextContent(`Alpha`),a(f).toEqual([]),t.focus(),await s(()=>a(r()).toHaveFocus()),await o.keyboard(`{ArrowDown}`),await s(()=>a(r()).toHaveTextContent(`Beta`)),await o.keyboard(`{End}`),await s(()=>a(r()).toHaveTextContent(`Beta to`)),await s(()=>a(r()).toHaveFocus()),await o.keyboard(`{Home}`),await s(()=>a(r()).toHaveTextContent(`Alpha`)),await o.keyboard(`b`),await s(()=>a(r()?.textContent?.trim()).toBe(`Beta`)),await o.keyboard(`b`),await s(()=>a(r()?.textContent?.trim()).toBe(`Beta to`)),await o.keyboard(`b`),await s(()=>a(r()?.textContent?.trim()).toBe(`Beta`)),await o.keyboard(` `),await o.keyboard(`{Enter}`),a(f).toEqual([`Beta`,`Beta`])}},m={parameters:{screenshot:{skip:!0}},render:()=>(0,i.jsx)(r,{id:`hidden-items`,open:!0,keyboardEvents:!0,keyboardScope:`focus`,"aria-label":`Handlinger`,groups:{c:{hidden:!0}},items:[{groupId:`a`,title:`Flytt til arkiv`},{groupId:`a`,title:`Flytt til papirkurv`},{groupId:`a`,title:`Sett av`,hidden:!0},{groupId:`a`,title:`Aktivitetslogg`},{groupId:`c`,title:`I skjult gruppe`}]}),play:async({canvasElement:e})=>{e.querySelector(`ul[role="menu"]`).focus(),await s(()=>a(u(e)).toContain(`Flytt til arkiv`)),await o.keyboard(`{ArrowDown}`),await s(()=>a(u(e)).toContain(`Flytt til papirkurv`)),await o.keyboard(`{ArrowDown}`),await s(()=>a(u(e)).toContain(`Aktivitetslogg`)),await s(()=>a(e.querySelector(`[data-active="true"]`)).toHaveFocus()),await o.keyboard(`{End}`),await s(()=>a(u(e)).toContain(`Aktivitetslogg`)),await o.keyboard(`{ArrowDown}`),await s(()=>a(u(e)).toContain(`Flytt til arkiv`))}},h=Array.from({length:300},(e,t)=>({id:`n-${t}`,title:`Nummer ${t+1}`})),g={parameters:{screenshot:{skip:!0}},render:()=>(0,i.jsx)(r,{id:`many`,open:!0,virtualized:!0,keyboardEvents:!0,keyboardScope:`focus`,a11yMode:`listbox`,"aria-label":`Nummer`,items:h}),play:async({canvasElement:e})=>{let t=e.ownerDocument,n=e.querySelector(`ul[role="listbox"]`);n.focus(),await s(()=>a(t.activeElement).toHaveAttribute(`role`,`option`)),a(t.activeElement).toHaveTextContent(`Nummer 1`),await o.keyboard(`{End}`),await s(()=>a(t.activeElement?.textContent?.trim()).toBe(`Nummer 300`)),a(t.activeElement).toHaveAttribute(`role`,`option`),a(t.activeElement).toHaveAttribute(`aria-posinset`,`300`),a(t.activeElement).toHaveAttribute(`aria-setsize`,`300`);let r=t.activeElement;n.scrollTop=0,await new Promise(e=>setTimeout(e,200)),a(r.isConnected).toBe(!0),a(r).toHaveFocus(),await o.keyboard(`{ArrowUp}`),await s(()=>a(t.activeElement?.textContent?.trim()).toBe(`Nummer 299`)),await o.keyboard(`{Home}`),await s(()=>a(t.activeElement?.textContent?.trim()).toBe(`Nummer 1`))}},_=[`SkipsDisabledReachesLast`,`ScopedKeys`,`SkipsHiddenItems`,`VirtualizedRovingFocus`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => <Menu open keyboardEvents items={[{
    role: 'radio',
    name: 'actor',
    value: 'a',
    title: 'Alpha'
  }, {
    role: 'radio',
    name: 'actor',
    value: 'b',
    title: 'Påkjørt Elg AS',
    disabled: true,
    onClick: () => {
      disabledClicked = true;
    }
  }, {
    role: 'radio',
    name: 'actor',
    value: 'c',
    title: 'Omega'
  }]} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    disabledClicked = false;
    const list = canvasElement.querySelector('ul[role="menu"]') as HTMLElement;
    list.focus();
    await waitFor(() => expect(activeText(canvasElement)).toContain('Alpha'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeText(canvasElement)).toContain('Omega'));
    expect(activeText(canvasElement)).not.toContain('Påkjørt Elg AS');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeText(canvasElement)).toContain('Alpha'));
    const disabled = [...canvasElement.querySelectorAll('[role="menuitemradio"]')].find(el => el.textContent?.includes('Påkjørt Elg AS')) as HTMLElement;
    disabled.click();
    expect(disabledClicked).toBe(false);
  }
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <>
      <button type="button">Outside</button>
      <Menu id="scoped" open keyboardEvents keyboardScope="focus" a11yMode="listbox" aria-label="Bokstaver" items={['Alpha', 'Beta', 'Gamma', 'Beta to'].map(title => ({
      title,
      onClick: () => {
        selected.push(title);
      }
    }))} />
    </>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    selected = [];
    const list = canvasElement.querySelector('ul[role="listbox"]') as HTMLElement;
    const outside = canvasElement.querySelector('button') as HTMLElement;
    const active = () => canvasElement.querySelector<HTMLElement>('[data-active="true"]');
    expect(list.id).toBe('scoped-listbox');
    expect(list).toHaveAccessibleName('Bokstaver');
    outside.focus();
    await waitFor(() => expect(active()).toHaveTextContent('Alpha'));
    await userEvent.keyboard('{ArrowDown}{End}g{Enter}');
    expect(active()).toHaveTextContent('Alpha');
    expect(selected).toEqual([]);
    list.focus();
    await waitFor(() => expect(active()).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(active()).toHaveTextContent('Beta'));
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(active()).toHaveTextContent('Beta to'));
    await waitFor(() => expect(active()).toHaveFocus());
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(active()).toHaveTextContent('Alpha'));
    await userEvent.keyboard('b');
    await waitFor(() => expect(active()?.textContent?.trim()).toBe('Beta'));
    await userEvent.keyboard('b');
    await waitFor(() => expect(active()?.textContent?.trim()).toBe('Beta to'));
    await userEvent.keyboard('b');
    await waitFor(() => expect(active()?.textContent?.trim()).toBe('Beta'));
    await userEvent.keyboard(' ');
    await userEvent.keyboard('{Enter}');
    expect(selected).toEqual(['Beta', 'Beta']);
  }
}`,...p.parameters?.docs?.source},description:{story:'With `keyboardScope="focus"` the keys only act while focus is on the list.',...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Menu id="hidden-items" open keyboardEvents keyboardScope="focus" aria-label="Handlinger" groups={{
    c: {
      hidden: true
    }
  }} items={[{
    groupId: 'a',
    title: 'Flytt til arkiv'
  }, {
    groupId: 'a',
    title: 'Flytt til papirkurv'
  }, {
    groupId: 'a',
    title: 'Sett av',
    hidden: true
  }, {
    groupId: 'a',
    title: 'Aktivitetslogg'
  }, {
    groupId: 'c',
    title: 'I skjult gruppe'
  }]} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const list = canvasElement.querySelector('ul[role="menu"]') as HTMLElement;
    list.focus();
    await waitFor(() => expect(activeText(canvasElement)).toContain('Flytt til arkiv'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeText(canvasElement)).toContain('Flytt til papirkurv'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeText(canvasElement)).toContain('Aktivitetslogg'));
    await waitFor(() => expect(canvasElement.querySelector('[data-active="true"]')).toHaveFocus());
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(activeText(canvasElement)).toContain('Aktivitetslogg'));
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeText(canvasElement)).toContain('Flytt til arkiv'));
  }
}`,...m.parameters?.docs?.source},description:{story:`Keys only move through items that are shown. A hidden item, or one in a hidden group, is skipped.`,...m.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <Menu id="many" open virtualized keyboardEvents keyboardScope="focus" a11yMode="listbox" aria-label="Nummer" items={manyItems} />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const list = canvasElement.querySelector('ul[role="listbox"]') as HTMLElement;
    list.focus();
    await waitFor(() => expect(doc.activeElement).toHaveAttribute('role', 'option'));
    expect(doc.activeElement).toHaveTextContent('Nummer 1');
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(doc.activeElement?.textContent?.trim()).toBe('Nummer 300'));
    expect(doc.activeElement).toHaveAttribute('role', 'option');
    expect(doc.activeElement).toHaveAttribute('aria-posinset', '300');
    expect(doc.activeElement).toHaveAttribute('aria-setsize', '300');
    const focused = doc.activeElement as HTMLElement;
    list.scrollTop = 0;
    await new Promise(r => setTimeout(r, 200));
    expect(focused.isConnected).toBe(true);
    expect(focused).toHaveFocus();
    await userEvent.keyboard('{ArrowUp}');
    await waitFor(() => expect(doc.activeElement?.textContent?.trim()).toBe('Nummer 299'));
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(doc.activeElement?.textContent?.trim()).toBe('Nummer 1'));
  }
}`,...g.parameters?.docs?.source},description:{story:`Real focus in a virtualized list, also on rows that are not rendered yet or scrolled out of view.`,...g.parameters?.docs?.description}}}})))()}v();export{p as ScopedKeys,d as SkipsDisabledReachesLast,m as SkipsHiddenItems,g as VirtualizedRovingFocus,_ as __namedExportsOrder,c as default};