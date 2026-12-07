var I=Object.defineProperty;var c=(i,l)=>I(i,"name",{value:l,configurable:!0});import{a7 as r}from"./iframe-BNOeOh78.js";import{S as E}from"./ArrowRedo-Dx9UD1mU.js";import{S as H}from"./EyeClosed-JNBgnWS4.js";import{S as T}from"./Archive-CehpgkJt.js";import{S as D}from"./Trash-CHAUBo2s.js";import{S as f}from"./ClockDashed-BwEwvzxz.js";import{C as u}from"./ContextMenu-CLZyCpz4.js";import{i as v}from"./inboxSearchResults-BT-J-Cxh.js";import{S as y}from"./TeddyBear-CTfu_15j.js";import{L as k}from"./List-Cw-tbkcl.js";import{D as x}from"./DialogListItem-DOZjMLkq.js";import{L as b}from"./ListItem-DgO7G_hM.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-B8Vf-kDw.js";import"./useIsDesktop-xfr2oU5D.js";import"./Dropdown-CZ81h98v.js";import"./SearchField-BEiaQISt.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-B9ROce7O.js";import"./MenuListItem-Cff8NVPi.js";import"./MenuListDivider-D03-Eqs2.js";import"./MenuItem-DInoaT8d.js";import"./CheckboxUncheckedIcon-D-aCxmxL.js";import"./RadioUncheckedIcon-DHMxbvQQ.js";import"./ItemMedia-S1NQe1f5.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./ItemLabel-B7pdxep6.js";import"./Heading-BErIlZmX.js";import"./useHighlightedText-CsaUQIH0.js";import"./ItemControls-Dx3dH7IQ.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./ChevronRight-BCM_Z1ra.js";import"./FieldBase-BIsakKL-.js";import"./Typography-BLs5c8nR.js";import"./Field-CM0Dczib.js";import"./Label-CwC2S4wO.js";import"./Input-CSo2fHRf.js";import"./useMenu-Dl9kYrtG.js";import"./InformationSquare-Ca04FoCH.js";import"./dialogs-DRGgICI5.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-wiheEOV4.js";import"./AttachmentList-BNbwFgct.js";import"./File-HGNcr04E.js";import"./HiddenItems-CcD0cyr5.js";import"./Section-CbSifW_U.js";import"./Flex-CL8_e7DT.js";import"./TransmissionList-C-s4Yz7j.js";import"./Transmission-CtmC7mZc.js";import"./SeenByLog-Cv7oxfn9.js";import"./SeenByLogItem-CZGnlLXB.js";import"./Byline-C4Ce4C72.js";import"./SeenByLogButton-BW8UBpXb.js";import"./Divider-BQiprCxT.js";import"./DialogActions-DxE8rT3u.js";import"./ButtonGroup-D2gCAdmZ.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-Cw1k7C0r.js";import"./ItemLink-D7hiCXhF.js";import"./DialogByline-Cdki4Cud.js";import"./DialogMetadata-BJf5nyRz.js";import"./DialogStatus-BbAoWty0.js";import"./Paperclip-HGd4crDl.js";import"./Files-BNXYjgzD.js";import"./Checkmark-D9ri0wos.js";import"./MetaBase-XMYYWoco.js";import"./MetaItem-BTVZ6iw6.js";import"./ProgressIcon-BhtIQjhD.js";import"./ChevronUp-CtUsy1Od.js";import"./ChevronDown-zL1wx2Nt.js";const{expect:t,userEvent:e,waitFor:o,within:B}=__STORYBOOK_MODULE_TEST__,Wt={title:"Menu/ContextMenu",component:u,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:E,title:"Del og gi tilgang",onClick:c(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:H,title:"Marker som ny"},{id:"3",groupId:"2",icon:T,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:D,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:f,title:"Aktivitetslogg"}]}},p={args:{id:"context-menu-default"},play:c(async({canvasElement:i})=>{const l=B(i),a=B(document.body),n=c(()=>l.getByRole("button"),"getButton");await e.click(n());const s=await a.findByRole("menu");await t(document.querySelectorAll('[role="menu"]')).toHaveLength(1),await t(s.closest('[role="dialog"]')).toBeNull();const g=s.closest("[popover]");await t(g.matches(":popover-open")).toBe(!0),await t(g.matches(":modal")).toBe(!1),await t(n()).toHaveAttribute("aria-haspopup","menu"),await t(n()).toHaveAttribute("aria-expanded","true"),await t(n()).toHaveAttribute("aria-controls",s.id),await t(s).toHaveAttribute("aria-labelledby",n().id);const m=c(()=>document.activeElement,"activeItem");await o(()=>t(s.contains(document.activeElement)).toBe(!0)),await t(s).not.toHaveAttribute("aria-activedescendant"),await o(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await t(m()).toHaveAttribute("role","menuitem"),await e.keyboard("{ArrowDown}"),await o(()=>t(m()).toHaveTextContent("Marker som ny")),await e.keyboard("{End}"),await o(()=>t(m()).toHaveTextContent("Aktivitetslogg")),await e.keyboard("{Home}"),await o(()=>t(m()).toHaveTextContent("Del og gi tilgang")),await e.keyboard("f"),await o(()=>t(m()).toHaveTextContent("Flytt til arkiv")),await e.keyboard("f"),await o(()=>t(m()).toHaveTextContent("Flytt til papirkurv")),await e.tab(),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(n()).toHaveFocus()),await e.click(n()),await a.findByRole("menu"),await e.keyboard("{Escape}"),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await o(()=>t(n()).toHaveFocus()),await e.click(n()),await o(()=>t(a.getByRole("menu").contains(document.activeElement)).toBe(!0)),await e.keyboard(" "),await o(()=>t(a.queryByRole("menu")).not.toBeInTheDocument()),await e.click(n()),await e.click(i),await t(a.queryByRole("menu")).not.toBeInTheDocument(),await e.click(n());const h=a.getByText("Flytt til arkiv");await e.click(h),await t(a.queryByRole("menu")).not.toBeInTheDocument()},"play")},d={render:c(i=>r.jsxs(k,{children:[r.jsx(b,{title:"As badge",icon:y,linkIcon:!0,badge:r.jsx(u,{...i,placement:"right",id:"menu-1"})}),r.jsx(b,{title:"As controls",icon:y,controls:r.jsx(u,{...i,placement:"right",id:"menu-2"})})]}),"render")},w={render:c(i=>{const l=v.items[0],a=v.items[1];return r.jsxs(k,{children:[r.jsx(x,{...l,controls:r.jsx(u,{...i,placement:"right",id:"menu-1"})}),r.jsx(x,{...a,controls:r.jsx(u,{...i,placement:"right",id:"menu-2"})})]})},"render")},Xt=["Default","ListControls","DialogControls"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...p.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...d.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...w.parameters?.docs?.source}}};export{p as Default,w as DialogControls,d as ListControls,Xt as __namedExportsOrder,Wt as default};
