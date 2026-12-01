var v=Object.defineProperty;var r=(t,i)=>v(t,"name",{value:i,configurable:!0});import{a6 as e}from"./iframe-CHrIw2La.js";import{S as I}from"./ArrowRedo-BaBITeXW.js";import{S as k}from"./EyeClosed-CFHUu9Uq.js";import{S as w}from"./Archive-ByX1YQa3.js";import{S as B}from"./Trash-I13srgRH.js";import{S as D}from"./ClockDashed-DLuadqka.js";import{C as a}from"./ContextMenu-xp7ByWmS.js";import{i as u}from"./inboxSearchResults-DamyLTZc.js";import{S as d}from"./TeddyBear-JESg64F3.js";import{L as h}from"./List-hL2xEqzk.js";import{D as g}from"./DialogListItem-ytfUSCCO.js";import{L as y}from"./ListItem-CoCOt6Md.js";import"./preload-helper-Cc2_yIPf.js";import"./useDropdownMenuController-C3VNAAow.js";import"./Dropdown-BoDvFAz7.js";import"./SearchField-DsfxNW9V.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuListDivider-BN4NekVA.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemMedia-ChVL488S.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./ItemLabel-wm5NzTU4.js";import"./Heading-CQfghn16.js";import"./useHighlightedText-DRlhhBgP.js";import"./ItemControls-BDRo-FHD.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./ChevronRight-CR30_9Wu.js";import"./FieldBase-P7yogLuD.js";import"./Typography-BaLs3PTx.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";import"./useMenu-C8dV6tP7.js";import"./InformationSquare-KW4NQtQO.js";import"./dialogs-DtrRVfHF.js";import"./seenByLog-9sbnLyZl.js";import"./brreg-2IRVVnCD.js";import"./DialogAttachments-1UHo1e-v.js";import"./AttachmentList-BcEefQwj.js";import"./File-poOGSxqk.js";import"./HiddenItems-Bh2vg_-A.js";import"./Section-SCYS785P.js";import"./Flex-D3C0HXvY.js";import"./TransmissionList-u46tJ4TA.js";import"./Transmission-tcTELB2d.js";import"./SeenByLog-C_xe2XAC.js";import"./SeenByLogItem-CudF4Cl0.js";import"./Byline-DOupVQPX.js";import"./SeenByLogButton-B4fBkBbL.js";import"./Divider-D84HXsoZ.js";import"./DialogActions-DL8Lcd8Z.js";import"./ButtonGroup-CjG7aV2R.js";import"./skatt-Eb53q4vT.js";import"./ssb-CoS4w7-G.js";import"./ItemBase-8JGDRUoN.js";import"./ItemLink-CGwrcvFy.js";import"./DialogByline-DJI9zLTv.js";import"./DialogMetadata-BhMz1aBr.js";import"./DialogStatus-DP_RaX0x.js";import"./Paperclip-3NHYRNWc.js";import"./Files-D5JZef1D.js";import"./Checkmark-V7K3XRjr.js";import"./MetaBase-CLuHawkm.js";import"./MetaItem-BnkcGbLA.js";import"./ProgressIcon-DlveIv1_.js";import"./ChevronUp-D5u10vAr.js";import"./ChevronDown-LTyKGgxn.js";const{expect:s,userEvent:n,within:x}=__STORYBOOK_MODULE_TEST__,zt={title:"Menu/ContextMenu",component:a,tags:["autodocs"],parameters:{},args:{placement:"left",color:"person",items:[{id:"1",groupId:"1",icon:I,title:"Del og gi tilgang",onClick:r(()=>console.log("Del og gi tilgang clicked"),"onClick")},{id:"2",groupId:"1",icon:k,title:"Marker som ny"},{id:"3",groupId:"2",icon:w,title:"Flytt til arkiv"},{id:"4",groupId:"2",icon:B,title:"Flytt til papirkurv"},{id:"5",groupId:"3",icon:D,title:"Aktivitetslogg"}]}},m={args:{id:"context-menu-default"},play:r(async({canvasElement:t})=>{const i=x(t),o=x(document.body),l=i.getByRole("button");await n.click(l),await s(o.getAllByRole("menu")[0]).toBeInTheDocument(),await n.keyboard("{Escape}"),await s(o.queryByRole("menu")).not.toBeInTheDocument(),await n.click(l),await n.click(t),await s(o.queryByRole("menu")).not.toBeInTheDocument(),await n.click(l);const b=o.getByText("Flytt til arkiv");await n.click(b),await s(o.queryByRole("menu")).not.toBeInTheDocument()},"play")},c={render:r(t=>e.jsxs(h,{children:[e.jsx(y,{title:"As badge",icon:d,linkIcon:!0,badge:e.jsx(a,{...t,placement:"right",id:"menu-1"})}),e.jsx(y,{title:"As controls",icon:d,controls:e.jsx(a,{...t,placement:"right",id:"menu-2"})})]}),"render")},p={render:r(t=>{const i=u.items[0],o=u.items[1];return e.jsxs(h,{children:[e.jsx(g,{...i,controls:e.jsx(a,{...t,placement:"right",id:"menu-1"})}),e.jsx(g,{...o,controls:e.jsx(a,{...t,placement:"right",id:"menu-2"})})]})},"render")},Gt=["Default","ListControls","DialogControls"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
    const button = canvas.getByRole('button');
    await userEvent.click(button);

    // ensure that the context menu is visible
    await expect(body.getAllByRole('menu')[0]).toBeInTheDocument();

    // close the context menu by pressing escape key
    await userEvent.keyboard('{Escape}');
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and close by clicking outside
    await userEvent.click(button);
    await userEvent.click(canvasElement);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and select an item
    await userEvent.click(button);
    const item = body.getByText('Flytt til arkiv');
    await userEvent.click(item);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  }
}`,...m.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...c.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...p.parameters?.docs?.source}}};export{m as Default,p as DialogControls,c as ListControls,Gt as __namedExportsOrder,zt as default};
