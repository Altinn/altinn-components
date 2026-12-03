var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-D0AVSsIM.js";import{u as c}from"./useActivityLogToolbar-Bzy108am.js";import{M as v,b as x,a as f}from"./ModalBody-BR5nPH8C.js";import{A as d}from"./ActivityLogItem-DGcDXPaJ.js";import{T as A}from"./Toolbar-n_IEPLJq.js";import{S as M}from"./Section-B_Hrbem9.js";import{u as L}from"./useProfile-CDjIFcFo.js";import{L as C}from"./Layout-Bhl1JQVX.js";import{P as B}from"./PageBase-DyDFeXLq.js";import{H as h}from"./Heading-DzNY6hRR.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BrHKixfg.js";import"./AvatarGroup-DBXe_5a3.js";import"./Flex-UNZ9vlnh.js";import"./TimelineSegment-0BofGjQ6.js";import"./TimelineBase-D8M7F1bR.js";import"./TimelineIcon-xmQzNdHm.js";import"./CircleFill-DmEqFMwA.js";import"./Byline-D-VF9fht.js";import"./Typography-Bg4MfwXH.js";import"./useHighlightedText-S41AchPC.js";import"./Timeline-D6TqNWx6.js";import"./TimelineActivity-BUwupV8c.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DdCk2Foo.js";import"./useIsDesktop-BgH5MKYX.js";import"./Dropdown-B5z3crhq.js";import"./SearchField-D3uBw2oe.js";import"./MagnifyingGlass-CPc5kIN1.js";import"./MenuListItem-BtapDzdC.js";import"./MenuListDivider-CzJLhTWM.js";import"./MenuItem-COEIlTu4.js";import"./CheckboxUncheckedIcon-Cm90Hh4s.js";import"./RadioUncheckedIcon-BmOe51uF.js";import"./ItemMedia-2Ju-ye6a.js";import"./ItemLabel-DlyOcro8.js";import"./ItemControls-Ce5s5cuG.js";import"./Badge-BfMQ_pNZ.js";import"./Tooltip-1CbRJbcx.js";import"./ChevronRight-Bsq0_UBG.js";import"./FieldBase-DYdly_pT.js";import"./Field-CDKd5Nzp.js";import"./Label-BBv5ubHY.js";import"./Input-CYXNDAge.js";import"./useMenu-B7wf7qUu.js";import"./InformationSquare-6ro7vjFy.js";import"./Plus-DhMS5JCw.js";import"./ButtonGroup-CmuOQBqc.js";import"./ButtonGroupDivider-B5RWgZWC.js";import"./ChevronUpDown-Bae5cZmT.js";import"./ToolbarMenu-CcRD50C1.js";import"./ToolbarSearch-BUbRDWjo.js";import"./useProfileLayout-BjIuGKcF.js";import"./HeartFill-YTit9dbP.js";import"./Bell-TyI_wn4s.js";import"./Bookmark-CaznkVWt.js";import"./ClockDashed-DvBuZnAW.js";import"./localeSwitcher-kgbhMKGJ.js";import"./InboxFill-CCxeGR73.js";import"./PersonGroup-DG8K0qnB.js";import"./MenuGrid-F5PoGjTY.js";import"./Buildings2-C1O-yBhq.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CxoYTapv.js";import"./Trash-B_BgNJxp.js";import"./useLayout-F9pb0wNS.js";import"./useLocale-DR8--olg.js";import"./useAccountMenu-Ba08AJrR.js";import"./header-DAlu4hHJ.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-D4AX_q2k.js";import"./CookieBanner-DHmwbsB8.js";import"./Link-B2vmwxD0.js";import"./Banner-CEWaHPhL.js";import"./GlobalHeader-DZlYEVmJ.js";import"./GlobalAccountButton-BHNfmgrM.js";import"./ChevronDown-B4wtr0Bl.js";import"./Enter-BMGMIOTK.js";import"./GlobalMenuButton-n1pUXdk8.js";import"./MenuHamburger-6iY_TySp.js";import"./ChevronUp-D7cQ_jlS.js";import"./AccountSelector-Dc2LdUMY.js";import"./Switch-BsREQKdF.js";import"./AccountMenu-C6hBUrhX.js";import"./GlobalMenu-BbeTMXwg.js";import"./Checkmark-D8PsyQlE.js";import"./ArrowUndo-DDYOT0Zw.js";import"./Globe-BORuI1QP.js";import"./BreadcrumbsLink-CrF354hp.js";import"./ArrowRight-DXei6--s.js";import"./Footer-DZ8WSNFq.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  return <ActivityLog items={items} />;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  return <Section spacing={6}>
      <Toolbar {...toolbar} />
      <ActivityLog items={items} />
    </Section>;
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
  const {
    layout
  } = useProfile({
    pageId: 'activity-log'
  });
  return <Layout {...layout}>
      <PageBase>
        <Heading size="xl" as="h1">
          Aktivitetslogg
        </Heading>
        <Controlled />
      </PageBase>
    </Layout>;
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  const [open, setOpen] = useState<boolean>(true);
  const onClose = () => {
    setOpen(false);
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ModalBase open={open} onClose={onClose} variant="content">
        <ModalHeader title="Aktivitetslogg for dialog" onClose={onClose} />
        <ModalBody>
          <ActivityLog items={items} />
        </ModalBody>
      </ModalBase>
    </>;
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  const [open, setOpen] = useState<boolean>(true);
  const onClose = () => {
    setOpen(false);
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ModalBase open={open} onClose={onClose} variant="content">
        <ModalHeader title="Aktivitetslogg for dialog" onClose={onClose} sticky={false} />
        <ModalBody>
          <div style={{
          position: 'sticky',
          top: '1.5em',
          zIndex: 2
        }}>
            <Toolbar {...toolbar} />
          </div>
          <ActivityLog items={items} />
        </ModalBody>
      </ModalBase>
    </>;
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,gt as __namedExportsOrder,ut as default};
