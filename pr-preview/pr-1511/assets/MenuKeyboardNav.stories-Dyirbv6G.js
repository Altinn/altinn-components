var k=Object.defineProperty;var i=(t,o)=>k(t,"name",{value:o,configurable:!0});import{a7 as c}from"./iframe-DzRRTq0i.js";import{M as m}from"./SearchField-BFUTDN7C.js";import"./preload-helper-Cc2_yIPf.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DzfWzwD_.js";import"./MenuListItem-DCS17uRl.js";import"./MenuListDivider-C03NurjE.js";import"./MenuItem-C0ZXE34J.js";import"./CheckboxUncheckedIcon-CvGajXRg.js";import"./RadioUncheckedIcon-pHve9LQE.js";import"./ItemMedia-D-Ez0dkl.js";import"./Avatar-DvrbrSX0.js";import"./AvatarGroup-Da3UbA-i.js";import"./ItemLabel-B2DrF1f7.js";import"./Heading-CnKTsUG7.js";import"./useHighlightedText-DWXfA_ot.js";import"./ItemControls-L3k0D3do.js";import"./Badge-ByPdKZ3x.js";import"./Tooltip-BJhisGML.js";import"./ChevronRight-CzGiPgEL.js";import"./FieldBase-CYkUBVNX.js";import"./Typography-CDdn8VOR.js";import"./Field-ZxVr-1uU.js";import"./Label-BNSJaNna.js";import"./Input-BfReZFE_.js";import"./useMenu-IUSfmWsi.js";import"./InformationSquare-5cBnm05k.js";const{expect:e,userEvent:n,waitFor:a}=__STORYBOOK_MODULE_TEST__,W={title:"Menu/KeyboardNav",component:m};let y=!1;const s=i(t=>t.querySelector('[data-active="true"]')?.textContent??"","activeText"),v={render:i(()=>c.jsx(m,{open:!0,keyboardEvents:!0,items:[{role:"radio",name:"actor",value:"a",title:"Alpha"},{role:"radio",name:"actor",value:"b",title:"Påkjørt Elg AS",disabled:!0,onClick:i(()=>{y=!0},"onClick")},{role:"radio",name:"actor",value:"c",title:"Omega"}]}),"render"),play:i(async({canvasElement:t})=>{y=!1,t.querySelector('ul[role="menu"]').focus(),await a(()=>e(s(t)).toContain("Alpha")),await n.keyboard("{ArrowDown}"),await a(()=>e(s(t)).toContain("Omega")),e(s(t)).not.toContain("Påkjørt Elg AS"),await n.keyboard("{ArrowDown}"),await a(()=>e(s(t)).toContain("Alpha")),[...t.querySelectorAll('[role="menuitemradio"]')].find(r=>r.textContent?.includes("Påkjørt Elg AS")).click(),e(y).toBe(!1)},"play")};let w=[];const d={parameters:{screenshot:{skip:!0}},render:i(()=>c.jsxs(c.Fragment,{children:[c.jsx("button",{type:"button",children:"Outside"}),c.jsx(m,{id:"scoped",open:!0,keyboardEvents:!0,keyboardScope:"focus",a11yMode:"listbox","aria-label":"Bokstaver",items:["Alpha","Beta","Gamma","Beta to"].map(t=>({title:t,onClick:i(()=>{w.push(t)},"onClick")}))})]}),"render"),play:i(async({canvasElement:t})=>{w=[];const o=t.querySelector('ul[role="listbox"]'),l=t.querySelector("button"),r=i(()=>t.querySelector('[data-active="true"]'),"active");e(o.id).toBe("scoped-listbox"),e(o).toHaveAccessibleName("Bokstaver"),l.focus(),await a(()=>e(r()).toHaveTextContent("Alpha")),await n.keyboard("{ArrowDown}{End}g{Enter}"),e(r()).toHaveTextContent("Alpha"),e(w).toEqual([]),o.focus(),await a(()=>e(r()).toHaveFocus()),await n.keyboard("{ArrowDown}"),await a(()=>e(r()).toHaveTextContent("Beta")),await n.keyboard("{End}"),await a(()=>e(r()).toHaveTextContent("Beta to")),await a(()=>e(r()).toHaveFocus()),await n.keyboard("{Home}"),await a(()=>e(r()).toHaveTextContent("Alpha")),await n.keyboard("b"),await a(()=>e(r()?.textContent?.trim()).toBe("Beta")),await n.keyboard("b"),await a(()=>e(r()?.textContent?.trim()).toBe("Beta to")),await n.keyboard("b"),await a(()=>e(r()?.textContent?.trim()).toBe("Beta")),await n.keyboard(" "),await n.keyboard("{Enter}"),e(w).toEqual(["Beta","Beta"])},"play")},u={parameters:{screenshot:{skip:!0}},render:i(()=>c.jsx(m,{id:"hidden-items",open:!0,keyboardEvents:!0,keyboardScope:"focus","aria-label":"Handlinger",groups:{c:{hidden:!0}},items:[{groupId:"a",title:"Flytt til arkiv"},{groupId:"a",title:"Flytt til papirkurv"},{groupId:"a",title:"Sett av",hidden:!0},{groupId:"a",title:"Aktivitetslogg"},{groupId:"c",title:"I skjult gruppe"}]}),"render"),play:i(async({canvasElement:t})=>{t.querySelector('ul[role="menu"]').focus(),await a(()=>e(s(t)).toContain("Flytt til arkiv")),await n.keyboard("{ArrowDown}"),await a(()=>e(s(t)).toContain("Flytt til papirkurv")),await n.keyboard("{ArrowDown}"),await a(()=>e(s(t)).toContain("Aktivitetslogg")),await a(()=>e(t.querySelector('[data-active="true"]')).toHaveFocus()),await n.keyboard("{End}"),await a(()=>e(s(t)).toContain("Aktivitetslogg")),await n.keyboard("{ArrowDown}"),await a(()=>e(s(t)).toContain("Flytt til arkiv"))},"play")},x=Array.from({length:300},(t,o)=>({id:`n-${o}`,title:`Nummer ${o+1}`})),p={parameters:{screenshot:{skip:!0}},render:i(()=>c.jsx(m,{id:"many",open:!0,virtualized:!0,keyboardEvents:!0,keyboardScope:"focus",a11yMode:"listbox","aria-label":"Nummer",items:x}),"render"),play:i(async({canvasElement:t})=>{const o=t.ownerDocument,l=t.querySelector('ul[role="listbox"]');l.focus(),await a(()=>e(o.activeElement).toHaveAttribute("role","option")),e(o.activeElement).toHaveTextContent("Nummer 1"),await n.keyboard("{End}"),await a(()=>e(o.activeElement?.textContent?.trim()).toBe("Nummer 300")),e(o.activeElement).toHaveAttribute("role","option"),e(o.activeElement).toHaveAttribute("aria-posinset","300"),e(o.activeElement).toHaveAttribute("aria-setsize","300");const r=o.activeElement;l.scrollTop=0,await new Promise(b=>setTimeout(b,200)),e(r.isConnected).toBe(!0),e(r).toHaveFocus(),await n.keyboard("{ArrowUp}"),await a(()=>e(o.activeElement?.textContent?.trim()).toBe("Nummer 299")),await n.keyboard("{Home}"),await a(()=>e(o.activeElement?.textContent?.trim()).toBe("Nummer 1"))},"play")},Y=["SkipsDisabledReachesLast","ScopedKeys","SkipsHiddenItems","VirtualizedRovingFocus"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source},description:{story:'With `keyboardScope="focus"` the keys only act while focus is on the list.',...d.parameters?.docs?.description}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source},description:{story:"Keys only move through items that are shown. A hidden item, or one in a hidden group, is skipped.",...u.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source},description:{story:"Real focus in a virtualized list, also on rows that are not rendered yet or scrolled out of view.",...p.parameters?.docs?.description}}};export{d as ScopedKeys,v as SkipsDisabledReachesLast,u as SkipsHiddenItems,p as VirtualizedRovingFocus,Y as __namedExportsOrder,W as default};
