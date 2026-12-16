var T=Object.defineProperty;var l=(o,c)=>T(o,"name",{value:c,configurable:!0});import{a8 as n}from"./iframe-C2Q_LPYE.js";import{S as D}from"./ArrowRedo-CqOkehH-.js";import{S as R}from"./EyeClosed-CVNctZxn.js";import{S as A}from"./Archive-CmsKnJhp.js";import{S as L}from"./Trash-QP_GSeRk.js";import{S as C}from"./ClockDashed-ZVo17nqf.js";import{C as p}from"./ContextMenu-D5nxrQd0.js";import{i as f}from"./inboxSearchResults-hTabCJiw.js";import{S as E}from"./TeddyBear-oOXaM7To.js";import{L as B}from"./List-D3AqlrQs.js";import{D as H}from"./DialogListItem-BwLfJ-Uw.js";import{L as w}from"./ListItem-z8Ku6Fwc.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-Dpe8Tluq.js";import"./useIsDesktop-DTBTz6bQ.js";import"./Dropdown-CDHmSCAm.js";import"./SearchField-BR1d-ZAt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-DKc3cXeZ.js";import"./MenuListItem-CfxghX8W.js";import"./MenuListDivider-HcAqsnL5.js";import"./MenuItem-BLxol1_t.js";import"./CheckboxUncheckedIcon-pdzJSB-x.js";import"./RadioUncheckedIcon-BPAV7j2w.js";import"./ItemMedia-CuHxQThG.js";import"./Avatar-BYZtQsms.js";import"./AvatarGroup-B1Ncu5np.js";import"./ItemLabel-Dgfu3sdN.js";import"./Heading-BDUMQEC5.js";import"./useHighlightedText-ByuTSiup.js";import"./ItemControls-T0Bic9HU.js";import"./Badge-Cf97-GMa.js";import"./Tooltip-CrV-juEC.js";import"./ChevronRight-DYTi8OSu.js";import"./FieldBase-CsDqjFV-.js";import"./Typography-DsqxghWf.js";import"./Field-B4n1d1Le.js";import"./Label-mCY3HHH5.js";import"./Input-DSYzzJrp.js";import"./useMenu-C_wwKOmU.js";import"./InformationSquare-Cg9-DvHn.js";import"./dialogs-qxoWm1Sq.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-D3tUTqem.js";import"./AttachmentList-DbvCyfou.js";import"./File-DCzJ0RLp.js";import"./HiddenItems-L2tRfGFu.js";import"./Section-DWpB2xV3.js";import"./Flex-Bza4r2_t.js";import"./TransmissionList-Com5WzC6.js";import"./Transmission-D_hGvonm.js";import"./SeenByLog-CUXNG_et.js";import"./SeenByLogItem-DlEN0-by.js";import"./Byline-C282CqBb.js";import"./SeenByLogButton-MrVqsaMr.js";import"./Divider-Byp5nrDZ.js";import"./DialogActions-CFpywL22.js";import"./ButtonGroup-pk9klUdd.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-D5oWTTZf.js";import"./ItemLink-BskJ6wCr.js";import"./DialogByline-W1HSPsNz.js";import"./DialogMetadata-BrA-xA-a.js";import"./DialogStatus-nmJ4r2PS.js";import"./Paperclip-B61XkbTB.js";import"./Files-CyPHZaec.js";import"./Checkmark-DOGDN15V.js";import"./MetaBase-dzqvPciN.js";import"./MetaItem-DL8ThuR_.js";import"./ProgressIcon-CT2FK0n0.js";import"./ChevronUp-bzlUQkg2.js";import"./ChevronDown-rBlSH3ld.js";const{expect:t,userEvent:e,waitFor:a,within:u}=__STORYBOOK_MODULE_TEST__,ee={title:"Menu/ContextMenu",component:p,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:D,title:"Del og gi tilgang",onClick:l(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:R,title:"Marker som ny"},{id:"3",groupId:"2",icon:A,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:L,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:C,title:"Aktivitetslogg"}]}},b={args:{id:"context-menu-default"},play:l(async({canvasElement:o})=>{const c=u(o),i=u(document.body),r=l(()=>c.getByRole("button"),"getButton");await e.click(r());const s=await i.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(s.closest('[role="dialog"]')).toBeNull();const m=s.closest("[popover]");await t(m.matches(":popover-open")).toBe(!0),await t(m.matches(":modal")).toBe(!1),await t(r()).toHaveAttribute("aria-haspopup","menu"),await t(r()).toHaveAttribute("aria-expanded","true"),await t(r()).toHaveAttribute("aria-controls",s.id),await t(s).toHaveAttribute("aria-labelledby",r().id);const d=l(()=>document.activeElement,"activeItem");await a(()=>t(s.contains(document.activeElement)).toBe(!0)),await t(s).not.toHaveAttribute("aria-activedescendant"),await a(()=>t(d()).toHaveTextContent("Del og gi tilgang")),await t(d()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await a(()=>t(d()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await a(()=>t(d()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await a(()=>t(d()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await a(()=>t(d()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await a(()=>t(d()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await a(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await a(()=>t(r()).toHaveFocus()),await e.click(r()),await i.findByRole("menu"),await e.keyboard("{Escape}"),await a(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await a(()=>t(r()).toHaveFocus()),await e.click(r()),await a(()=>t(i.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await a(()=>t(i.queryByRole("menu")).not.toBeInTheDocument()),await e.click(r()),await e.click(o),await t(i.queryByRole("menu")).not.toBeInTheDocument(),await e.click(r());const v=i.getByText("Flytt til arkiv");await e.click(v),await t(i.queryByRole("menu")).not.toBeInTheDocument()},"play")},g={globals:{viewport:{value:"mobile1"}},parameters:{screenshot:{skip:!0}},render:l(o=>n.jsxs(B,{children:[n.jsx(w,{title:"Heading from label",controls:n.jsx(p,{...o,id:"menu-label",label:"Skattemelding 2024"})}),n.jsx(w,{title:"Heading from heading",controls:n.jsx(p,{...o,id:"menu-heading",label:"Skattemelding 2024",heading:"Valg for meldingen"})}),n.jsx(w,{title:"Fallback heading",controls:n.jsx(p,{...o,id:"menu-fallback"})})]}),"render"),play:l(async({canvasElement:o})=>{const c=o.ownerDocument,i=u(c.body),r=l(F=>c.getElementById(`${F}-trigger`),"getButton");await t(window.innerWidth).toBeLessThan(1024);const s=l(()=>r("menu-label"),"button");await t(s()).toHaveAttribute("aria-haspopup","dialog"),await e.click(s());const m=await i.findByRole("dialog",{name:"Skattemelding 2024"});await t(m.tagName).toBe("DIALOG"),await t(m.matches(":modal")).toBe(!0),await t(s()).toHaveAttribute("aria-controls",m.id),await t(u(m).getByRole("heading",{name:"Skattemelding 2024"})).toBeVisible();const d=u(m).getByRole("menu");await a(()=>t(d.contains(c.activeElement)).toBe(!0)),await e.click(u(m).getByRole("button",{name:/Lukk|Close/})),await a(()=>t(s()).toHaveAttribute("aria-expanded","false")),await t(m.matches(":modal")).toBe(!1),await a(()=>t(s()).toHaveFocus());const v=l(()=>r("menu-heading"),"overridden");await e.click(v());const k=await i.findByRole("dialog",{name:"Valg for meldingen"});await e.click(u(k).getByText("Flytt til arkiv")),await a(()=>t(v()).toHaveAttribute("aria-expanded","false")),await t(k.matches(":modal")).toBe(!1);const h=l(()=>r("menu-fallback"),"fallback");await e.click(h());const I=await i.findByRole("dialog",{name:/^(Meny|Menu)$/});await a(()=>t(u(I).getByRole("menu").contains(c.activeElement)).toBe(!0)),await e.keyboard("{Escape}"),await a(()=>t(h()).toHaveAttribute("aria-expanded","false")),await a(()=>t(h()).toHaveFocus())},"play")},y={render:l(o=>n.jsxs(B,{children:[n.jsx(w,{title:"As badge",icon:E,linkIcon:!0,badge:n.jsx(p,{...o,placement:"right",id:"menu-1"})}),n.jsx(w,{title:"As controls",icon:E,controls:n.jsx(p,{...o,placement:"right",id:"menu-2"})})]}),"render")},x={render:l(o=>{const c=f.items[0],i=f.items[1];return n.jsxs(B,{children:[n.jsx(H,{...c,controls:n.jsx(p,{...o,placement:"right",id:"menu-1"})}),n.jsx(H,{...i,controls:n.jsx(p,{...o,placement:"right",id:"menu-2"})})]})},"render")},ae=["Default","FullscreenOnMobile","ListControls","DialogControls"];b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: (args: ContextMenuProps) => <List>
      <ListItem title="Heading from label" controls={<ContextMenu {...args} id="menu-label" label="Skattemelding 2024" />} />
      <ListItem title="Heading from heading" controls={<ContextMenu {...args} id="menu-heading" label="Skattemelding 2024" heading="Valg for meldingen" />} />
      <ListItem title="Fallback heading" controls={<ContextMenu {...args} id="menu-fallback" />} />
    </List>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    const getButton = (id: string) => doc.getElementById(\`\${id}-trigger\`) as HTMLElement;
    await expect(window.innerWidth).toBeLessThan(1024);

    // The heading is the label, and the close button closes the menu.
    // The button is rendered anew when the menu opens and closes, so it is looked up each time.
    const button = () => getButton('menu-label');
    await expect(button()).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button());
    const dialog = await body.findByRole('dialog', {
      name: 'Skattemelding 2024'
    });
    await expect(dialog.tagName).toBe('DIALOG');
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(button()).toHaveAttribute('aria-controls', dialog.id);
    await expect(within(dialog).getByRole('heading', {
      name: 'Skattemelding 2024'
    })).toBeVisible();
    const menu = within(dialog).getByRole('menu');
    await waitFor(() => expect(menu.contains(doc.activeElement)).toBe(true));
    await userEvent.click(within(dialog).getByRole('button', {
      name: /Lukk|Close/
    }));
    await waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'false'));
    await expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(button()).toHaveFocus());

    // \`heading\` overrides the label, and choosing an item closes the menu.
    const overridden = () => getButton('menu-heading');
    await userEvent.click(overridden());
    const overriddenDialog = await body.findByRole('dialog', {
      name: 'Valg for meldingen'
    });
    await userEvent.click(within(overriddenDialog).getByText('Flytt til arkiv'));
    await waitFor(() => expect(overridden()).toHaveAttribute('aria-expanded', 'false'));
    await expect(overriddenDialog.matches(':modal')).toBe(false);

    // Without a label or heading, the heading is «Meny», and Escape closes the menu.
    const fallback = () => getButton('menu-fallback');
    await userEvent.click(fallback());
    const fallbackDialog = await body.findByRole('dialog', {
      name: /^(Meny|Menu)$/
    });
    await waitFor(() => expect(within(fallbackDialog).getByRole('menu').contains(doc.activeElement)).toBe(true));
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(fallback()).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(fallback()).toHaveFocus());
  }
}`,...g.parameters?.docs?.source},description:{story:"Below desktop width the menu opens full screen, with a heading and a close button, like the toolbar filters.",...g.parameters?.docs?.description}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...y.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...x.parameters?.docs?.source}}};export{b as Default,x as DialogControls,g as FullscreenOnMobile,y as ListControls,ae as __namedExportsOrder,ee as default};
