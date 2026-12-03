var f=Object.defineProperty;var m=(e,c)=>f(e,"name",{value:c,configurable:!0});import{a7 as a}from"./iframe-DE3weNsq.js";import{S as T}from"./ArrowRedo-r_nk3dus.js";import{S as R}from"./EyeClosed-CJfIRr6C.js";import{S as A}from"./Archive-BOfXA3mZ.js";import{S as C}from"./Trash-DnMN0oUL.js";import{S as I}from"./ClockDashed-BEan1ehN.js";import{C as l}from"./ContextMenu-CqFejv4o.js";import{i as x}from"./inboxSearchResults-jOFjQ143.js";import{S as h}from"./TeddyBear-CF6hyMX3.js";import{L as H}from"./List-ChyqcQgX.js";import{D as B}from"./DialogListItem-DkNHzo-K.js";import{L as k}from"./ListItem-D-kUsFxj.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-3KXcoxqO.js";import"./useIsDesktop-BS8obDYG.js";import"./Dropdown-BprWOT_6.js";import"./SearchField-Dg7isE39.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./MenuListItem-V0OKf2R2.js";import"./MenuListDivider-0ula68mm.js";import"./MenuItem-CLWIbR5R.js";import"./CheckboxUncheckedIcon-Eu9Jlwmt.js";import"./RadioUncheckedIcon-CuJ_ctOw.js";import"./ItemMedia-S1C1-pF3.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./ItemLabel-Bbca2Ii_.js";import"./Heading-zLtUPi2J.js";import"./useHighlightedText-qT0c7sgl.js";import"./ItemControls-0DSDpvJA.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./ChevronRight-CSIQk79Y.js";import"./FieldBase-DwH3rFVH.js";import"./Typography-BkwdneDT.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./Input-fUqQbCkm.js";import"./useMenu-CVt8vmOd.js";import"./InformationSquare-WRPWp7dH.js";import"./dialogs-BF-pb3hF.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-D1ifSgx0.js";import"./AttachmentList-C1GmIlvn.js";import"./File-ByoIz01J.js";import"./HiddenItems-Dfc2v9yN.js";import"./Section-BCqd4nPP.js";import"./Flex-CkyGYmDm.js";import"./TransmissionList-Cy5Grx9K.js";import"./Transmission-D9z_aJKv.js";import"./SeenByLog-DuYudpD8.js";import"./SeenByLogItem-D2NxnOa0.js";import"./Byline-DrwCyyl6.js";import"./SeenByLogButton-CuZnIk7t.js";import"./Divider-BBEiFm4z.js";import"./DialogActions-BOCXwIsg.js";import"./ButtonGroup-BNIdqlLQ.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-CNNJQeku.js";import"./ItemLink-DbBlsqPk.js";import"./DialogByline-BkdKz7-W.js";import"./DialogMetadata-DJ1Wjoe9.js";import"./DialogStatus-CmSpf2NU.js";import"./Paperclip-BfRNSzKw.js";import"./Files-CCWJdnDK.js";import"./Checkmark-VIhMJz8h.js";import"./MetaBase-vHaqdWQI.js";import"./MetaItem-DTdK6I9_.js";import"./ProgressIcon-Bdu-W2nX.js";import"./ChevronUp-C4UOaxRZ.js";import"./ChevronDown-CvL1u-l_.js";const{expect:t,userEvent:n,waitFor:o,within:d}=__STORYBOOK_MODULE_TEST__,Xt={title:"Menu/ContextMenu",component:l,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:T,title:"Del og gi tilgang",onClick:m(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:R,title:"Marker som ny"},{id:"3",groupId:"2",icon:A,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:C,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:I,title:"Aktivitetslogg"}]}},v={args:{id:"context-menu-default"},play:m(async({canvasElement:e})=>{const c=d(e),i=d(document.body),r=m(()=>c.getByRole("button"),"getButton");await n.click(r());const s=await i.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(s.closest('[role="dialog"]')).toBeNull();const p=s.closest("[popover]");await t(p.matches(":popover-open")).toBe(!0),await t(p.matches(":modal")).toBe(!1),await t(r()).toHaveAttribute("aria-haspopup","menu"),await t(r()).toHaveAttribute("aria-expanded","true"),await t(r()).toHaveAttribute("aria-controls",s.id),await t(s).toHaveAttribute("aria-labelledby",r().id);const u=m(()=>document.activeElement,"activeItem");await o(()=>t(s.contains(document.activeElement)).toBe(!0)),await t(s).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(u()).toHaveTextContent("Del og gi tilgang")),await t(u()).toHaveAttribute("role","menuitem"),await n.keyboard("{ArrowDown}"),await o(()=>t(u()).toHaveTextContent("Marker som ny")),await n.keyboard("{End}"),await o(()=>t(u()).toHaveTextContent("Aktivitetslogg")),await n.keyboard("{Home}"),await o(()=>t(u()).toHaveTextContent("Del og gi tilgang")),await n.keyboard("f"),await o(()=>t(u()).toHaveTextContent("Flytt til arkiv")),await n.keyboard("f"),await o(()=>t(u()).toHaveTextContent("Flytt til papirkurv")),await n.tab(),await o(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await n.click(r()),await i.findByRole("menu"),await n.keyboard("{Escape}"),await o(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await n.click(r()),await o(()=>t(i.getByRole("menu").contains(document.activeElement)).toBe(!0)),await n.keyboard(" "),await o(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await n.click(r()),await n.click(e),await t(i.queryByRole("menu")).not.toBeInTheDocument(),await n.click(r());const E=i.getByText("Flytt til arkiv");await n.click(E),await t(i.queryByRole("menu")).not.toBeInTheDocument()},"play")},w={parameters:{screenshot:{skip:!0}},render:m(e=>a.jsxs(a.Fragment,{children:[a.jsx(l,{...e,id:"cm-a",label:"Skattemelding 2024"}),a.jsx(l,{...e,id:"cm-b",label:"Søknad om barnehageplass"}),a.jsx(l,{...e,id:"cm-c","aria-label":"Handlinger for kladden"}),a.jsx(l,{...e,id:"cm-d"})]}),"render"),play:m(async({canvasElement:e})=>{const c=d(e);await new Promise(s=>requestAnimationFrame(s));for(const s of["Skattemelding 2024","Søknad om barnehageplass"]){const p=c.getByRole("button",{name:`Åpne meny: ${s}`});await t(p).not.toHaveAttribute("aria-description"),await t(p).toHaveAccessibleDescription(""),await t(p).toHaveAttribute("data-tooltip","Åpne meny")}const i=c.getByRole("button",{name:"Åpne meny"});await t(i).not.toHaveAttribute("aria-description"),await t(i).toHaveAttribute("data-tooltip","Åpne meny"),await n.click(c.getByRole("button",{name:"Handlinger for kladden"}));const r=await d(document.body).findByRole("menu");await t(c.getByRole("button",{name:"Handlinger for kladden"})).toHaveAttribute("aria-expanded","true"),await t(r).toHaveAccessibleName("Handlinger for kladden"),await n.keyboard("{Escape}"),await o(()=>t(d(document.body).queryByRole("menu")).not.toBeInTheDocument())},"play")},g={parameters:{screenshot:{skip:!0}},render:m(e=>a.jsx("div",{style:{height:"300vh",paddingTop:"40vh"},children:a.jsx(l,{...e,id:"cm-scroll",placement:"right"})}),"render"),play:m(async({canvasElement:e})=>{const c=m(()=>d(e).getByRole("button"),"button");await n.click(c());const r=(await d(document.body).findByRole("menu")).closest("[popover]"),s=m(()=>r.getBoundingClientRect().top-c().getBoundingClientRect().bottom,"gap");await o(()=>t(Math.abs(s())).toBeLessThan(20));const p=s();window.scrollBy(0,200),await o(()=>t(Math.abs(s()-p)).toBeLessThan(2)),await n.keyboard("{Escape}"),window.scrollTo(0,0)},"play")},y={render:m(e=>a.jsxs(H,{children:[a.jsx(k,{title:"As badge",icon:h,linkIcon:!0,badge:a.jsx(l,{...e,placement:"right",id:"menu-1"})}),a.jsx(k,{title:"As controls",icon:h,controls:a.jsx(l,{...e,placement:"right",id:"menu-2"})})]}),"render")},b={render:m(e=>{const c=x.items[0],i=x.items[1];return a.jsxs(H,{children:[a.jsx(B,{...c,controls:a.jsx(l,{...e,placement:"right",id:"menu-1"})}),a.jsx(B,{...i,controls:a.jsx(l,{...e,placement:"right",id:"menu-2"})})]})},"render")},Zt=["Default","NamedAfterItem","FollowsButtonOnScroll","ListControls","DialogControls"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'context-menu-default'
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    // open the context menu
    const canvas = within(canvasElement);
    // menu items are rendered via a React portal into document.body
    const body = within(document.body);
    // the button is rendered anew when the menu opens and closes, so look it up each time
    const getButton = () => canvas.getByRole('button');
    await userEvent.click(getButton());
    const menu = await body.findByRole('menu');
    await expect(document.querySelectorAll('[role="menu"]')).toHaveLength(1);
    await expect(menu.closest('[role="dialog"]')).toBeNull();
    const panel = menu.closest('[popover]') as HTMLElement;
    await expect(panel.matches(':popover-open')).toBe(true);
    await expect(panel.matches(':modal')).toBe(false);
    await expect(getButton()).toHaveAttribute('aria-haspopup', 'menu');
    await expect(getButton()).toHaveAttribute('aria-expanded', 'true');
    await expect(getButton()).toHaveAttribute('aria-controls', menu.id);
    await expect(menu).toHaveAttribute('aria-labelledby', getButton().id);
    const activeItem = () => document.activeElement as HTMLElement;
    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
    await expect(menu).not.toHaveAttribute('aria-activedescendant');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await expect(activeItem()).toHaveAttribute('role', 'menuitem');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Marker som ny'));
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Aktivitetslogg'));
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til arkiv'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til papirkurv'));
    await userEvent.tab();
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());
    await userEvent.click(getButton());
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());
    await userEvent.click(getButton());
    await waitFor(() => expect(body.getByRole('menu').contains(document.activeElement)).toBe(true));
    await userEvent.keyboard(' ');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());

    // open the context menu again and close by clicking outside
    await userEvent.click(getButton());
    await userEvent.click(canvasElement);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and select an item
    await userEvent.click(getButton());
    const item = body.getByText('Flytt til arkiv');
    await userEvent.click(item);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  }
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: (args: ContextMenuProps) => <>
      <ContextMenu {...args} id="cm-a" label="Skattemelding 2024" />
      <ContextMenu {...args} id="cm-b" label="Søknad om barnehageplass" />
      <ContextMenu {...args} id="cm-c" aria-label="Handlinger for kladden" />
      <ContextMenu {...args} id="cm-d" />
    </>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    // Let the tooltip script react to the new buttons.
    await new Promise(resolve => requestAnimationFrame(resolve));
    for (const label of ['Skattemelding 2024', 'Søknad om barnehageplass']) {
      const button = canvas.getByRole('button', {
        name: \`Åpne meny: \${label}\`
      });
      await expect(button).not.toHaveAttribute('aria-description');
      await expect(button).toHaveAccessibleDescription('');
      await expect(button).toHaveAttribute('data-tooltip', 'Åpne meny');
    }
    const plain = canvas.getByRole('button', {
      name: 'Åpne meny'
    });
    await expect(plain).not.toHaveAttribute('aria-description');
    await expect(plain).toHaveAttribute('data-tooltip', 'Åpne meny');
    await userEvent.click(canvas.getByRole('button', {
      name: 'Handlinger for kladden'
    }));
    const menu = await within(document.body).findByRole('menu');
    await expect(canvas.getByRole('button', {
      name: 'Handlinger for kladden'
    })).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toHaveAccessibleName('Handlinger for kladden');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(within(document.body).queryByRole('menu')).not.toBeInTheDocument());
  }
}`,...w.parameters?.docs?.source},description:{story:"In a list every item has its own menu button, so each button says what it belongs to.",...w.parameters?.docs?.description}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: (args: ContextMenuProps) => <div style={{
    height: '300vh',
    paddingTop: '40vh'
  }}>
      <ContextMenu {...args} id="cm-scroll" placement="right" />
    </div>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    // The button is rendered anew when the menu opens, so look it up each time.
    const button = () => within(canvasElement).getByRole('button');
    await userEvent.click(button());
    const menu = await within(document.body).findByRole('menu');
    const panel = menu.closest('[popover]') as HTMLElement;
    const gap = () => panel.getBoundingClientRect().top - button().getBoundingClientRect().bottom;
    await waitFor(() => expect(Math.abs(gap())).toBeLessThan(20));
    const before = gap();
    window.scrollBy(0, 200);
    await waitFor(() => expect(Math.abs(gap() - before)).toBeLessThan(2));
    await userEvent.keyboard('{Escape}');
    window.scrollTo(0, 0);
  }
}`,...g.parameters?.docs?.source},description:{story:"The open menu follows its button when the page scrolls.",...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...b.parameters?.docs?.source}}};export{v as Default,b as DialogControls,g as FollowsButtonOnScroll,y as ListControls,w as NamedAfterItem,Zt as __namedExportsOrder,Xt as default};
