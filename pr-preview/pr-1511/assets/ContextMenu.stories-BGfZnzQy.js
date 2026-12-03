var f=Object.defineProperty;var m=(e,c)=>f(e,"name",{value:c,configurable:!0});import{a7 as a}from"./iframe-CS2a31VR.js";import{S as T}from"./ArrowRedo-CN9C9OSc.js";import{S as R}from"./EyeClosed-C89_mtOm.js";import{S as A}from"./Archive-DS_A1Cz7.js";import{S as C}from"./Trash-DROnZ0ky.js";import{S as I}from"./ClockDashed-DK0I8Hq2.js";import{C as l}from"./ContextMenu-oacGvjc-.js";import{i as x}from"./inboxSearchResults-CIw1yT9E.js";import{S as h}from"./TeddyBear-DEpbkk92.js";import{L as H}from"./List-uaelsIWs.js";import{D as B}from"./DialogListItem-BVx1mFVN.js";import{L as k}from"./ListItem-DKBMoHpe.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-DDcLAPx4.js";import"./useIsDesktop-5jh3v3no.js";import"./Dropdown-B27qmHm4.js";import"./SearchField-D6ewJEq_.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DyM0zQcd.js";import"./MenuListItem-C--FMvvO.js";import"./MenuListDivider-C5vk67JO.js";import"./MenuItem-Da6o3Lh-.js";import"./CheckboxUncheckedIcon-Xn3Phoo5.js";import"./RadioUncheckedIcon-BOpcVtGN.js";import"./ItemMedia-CXgNI3RQ.js";import"./Avatar-B7YTRPQT.js";import"./AvatarGroup-CtVgCRr4.js";import"./ItemLabel-DdXa5IgR.js";import"./Heading-1pDV3dSx.js";import"./useHighlightedText-r3TdoBh6.js";import"./ItemControls-BruSQbB7.js";import"./Badge-CB_RsKFM.js";import"./Tooltip-D78uT3uj.js";import"./ChevronRight-QIAe1ayV.js";import"./FieldBase-B2bx557g.js";import"./Typography-BLsyzTEk.js";import"./Field-VQIQBcxE.js";import"./Label-CPnyaMWI.js";import"./Input-Dn9WGicS.js";import"./useMenu-CCVX8wQh.js";import"./InformationSquare-CxRWPv8J.js";import"./dialogs-CQfNX6Dv.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-7OP4cthm.js";import"./AttachmentList-B2qIZ3Ep.js";import"./File-CPoYG9To.js";import"./HiddenItems-f2jVs-N9.js";import"./Section-BVrInjem.js";import"./Flex-ujql-u-R.js";import"./TransmissionList-BeQ5kH01.js";import"./Transmission-B6kFNe8i.js";import"./SeenByLog-B-R2EOMZ.js";import"./SeenByLogItem-Bgzpb1OQ.js";import"./Byline-BaN6Xc4e.js";import"./SeenByLogButton-3tGP75O8.js";import"./Divider-DU7htK3R.js";import"./DialogActions-By1rrRt3.js";import"./ButtonGroup-Dho5rxXI.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-Jq3hmsuI.js";import"./ItemLink-1SnQPWKs.js";import"./DialogByline-CuBhl2t1.js";import"./DialogMetadata-CiKv_c7T.js";import"./DialogStatus-DneQZb7d.js";import"./Paperclip-q9EaSFx6.js";import"./Files-GE3pfMYk.js";import"./Checkmark-BAET6CfA.js";import"./MetaBase-D25wQlyX.js";import"./MetaItem-D-4VzM91.js";import"./ProgressIcon-e67jSP9_.js";import"./ChevronUp-BN3PlSJL.js";import"./ChevronDown-O2uTkpgu.js";const{expect:t,userEvent:n,waitFor:o,within:d}=__STORYBOOK_MODULE_TEST__,Xt={title:"Menu/ContextMenu",component:l,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:T,title:"Del og gi tilgang",onClick:m(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:R,title:"Marker som ny"},{id:"3",groupId:"2",icon:A,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:C,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:I,title:"Aktivitetslogg"}]}},v={args:{id:"context-menu-default"},play:m(async({canvasElement:e})=>{const c=d(e),i=d(document.body),r=m(()=>c.getByRole("button"),"getButton");await n.click(r());const s=await i.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(s.closest('[role="dialog"]')).toBeNull();const p=s.closest("[popover]");await t(p.matches(":popover-open")).toBe(!0),await t(p.matches(":modal")).toBe(!1),await t(r()).toHaveAttribute("aria-haspopup","menu"),await t(r()).toHaveAttribute("aria-expanded","true"),await t(r()).toHaveAttribute("aria-controls",s.id),await t(s).toHaveAttribute("aria-labelledby",r().id);const u=m(()=>document.activeElement,"activeItem");await o(()=>t(s.contains(document.activeElement)).toBe(!0)),await t(s).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(u()).toHaveTextContent("Del og gi tilgang")),await t(u()).toHaveAttribute("role","menuitem"),await n.keyboard("{ArrowDown}"),await o(()=>t(u()).toHaveTextContent("Marker som ny")),await n.keyboard("{End}"),await o(()=>t(u()).toHaveTextContent("Aktivitetslogg")),await n.keyboard("{Home}"),await o(()=>t(u()).toHaveTextContent("Del og gi tilgang")),await n.keyboard("f"),await o(()=>t(u()).toHaveTextContent("Flytt til arkiv")),await n.keyboard("f"),await o(()=>t(u()).toHaveTextContent("Flytt til papirkurv")),await n.tab(),await o(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await n.click(r()),await i.findByRole("menu"),await n.keyboard("{Escape}"),await o(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(r()).toHaveFocus()),await n.click(r()),await o(()=>t(i.getByRole("menu").contains(document.activeElement)).toBe(!0)),await n.keyboard(" "),await o(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await n.click(r()),await n.click(e),await t(i.queryByRole("menu")).not.toBeInTheDocument(),await n.click(r());const E=i.getByText("Flytt til arkiv");await n.click(E),await t(i.queryByRole("menu")).not.toBeInTheDocument()},"play")},w={parameters:{screenshot:{skip:!0}},render:m(e=>a.jsxs(a.Fragment,{children:[a.jsx(l,{...e,id:"cm-a",label:"Skattemelding 2024"}),a.jsx(l,{...e,id:"cm-b",label:"Søknad om barnehageplass"}),a.jsx(l,{...e,id:"cm-c","aria-label":"Handlinger for kladden"}),a.jsx(l,{...e,id:"cm-d"})]}),"render"),play:m(async({canvasElement:e})=>{const c=d(e);await new Promise(s=>requestAnimationFrame(s));for(const s of["Skattemelding 2024","Søknad om barnehageplass"]){const p=c.getByRole("button",{name:`Åpne meny: ${s}`});await t(p).not.toHaveAttribute("aria-description"),await t(p).toHaveAccessibleDescription(""),await t(p).toHaveAttribute("data-tooltip","Åpne meny")}const i=c.getByRole("button",{name:"Åpne meny"});await t(i).not.toHaveAttribute("aria-description"),await t(i).toHaveAttribute("data-tooltip","Åpne meny"),await n.click(c.getByRole("button",{name:"Handlinger for kladden"}));const r=await d(document.body).findByRole("menu");await t(c.getByRole("button",{name:"Handlinger for kladden"})).toHaveAttribute("aria-expanded","true"),await t(r).toHaveAccessibleName("Handlinger for kladden"),await n.keyboard("{Escape}"),await o(()=>t(d(document.body).queryByRole("menu")).not.toBeInTheDocument())},"play")},g={parameters:{screenshot:{skip:!0}},render:m(e=>a.jsx("div",{style:{height:"300vh",paddingTop:"40vh"},children:a.jsx(l,{...e,id:"cm-scroll",placement:"right"})}),"render"),play:m(async({canvasElement:e})=>{const c=m(()=>d(e).getByRole("button"),"button");await n.click(c());const r=(await d(document.body).findByRole("menu")).closest("[popover]"),s=m(()=>r.getBoundingClientRect().top-c().getBoundingClientRect().bottom,"gap");await o(()=>t(Math.abs(s())).toBeLessThan(20));const p=s();window.scrollBy(0,200),await o(()=>t(Math.abs(s()-p)).toBeLessThan(2)),await n.keyboard("{Escape}"),window.scrollTo(0,0)},"play")},y={render:m(e=>a.jsxs(H,{children:[a.jsx(k,{title:"As badge",icon:h,linkIcon:!0,badge:a.jsx(l,{...e,placement:"right",id:"menu-1"})}),a.jsx(k,{title:"As controls",icon:h,controls:a.jsx(l,{...e,placement:"right",id:"menu-2"})})]}),"render")},b={render:m(e=>{const c=x.items[0],i=x.items[1];return a.jsxs(H,{children:[a.jsx(B,{...c,controls:a.jsx(l,{...e,placement:"right",id:"menu-1"})}),a.jsx(B,{...i,controls:a.jsx(l,{...e,placement:"right",id:"menu-2"})})]})},"render")},Zt=["Default","NamedAfterItem","FollowsButtonOnScroll","ListControls","DialogControls"];v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
