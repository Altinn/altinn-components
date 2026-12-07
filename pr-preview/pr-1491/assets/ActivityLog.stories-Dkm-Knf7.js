var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-DihyAqWX.js";import{u as c}from"./useActivityLogToolbar-BSspq7qU.js";import{M as y,b as f,a as x}from"./ModalBody-DQ3Psk4W.js";import{A as d}from"./ActivityLogItem-BMQZ_yVa.js";import{T as A}from"./Toolbar-Bwkj_Iib.js";import{S as M}from"./Section-CUivDdgJ.js";import{u as L}from"./useProfile-K5PiyFmm.js";import{L as C}from"./Layout-B2u7mkTZ.js";import{P as k}from"./PageBase-BRZBYfGW.js";import{H as B}from"./Heading-D_1Tn1SN.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DB9DNQAt.js";import"./AvatarGroup-DckDfP1g.js";import"./Flex-Wj_cjTuc.js";import"./TimelineSegment-BGjOXE0n.js";import"./TimelineBase-CdNyblqe.js";import"./TimelineIcon-CRFbiLJq.js";import"./CircleFill-iDpPuu_Y.js";import"./Byline-DezuTL9t.js";import"./Typography-Bk23k_1J.js";import"./useHighlightedText-DID1XEzP.js";import"./Timeline-CH_-D0Xl.js";import"./TimelineActivity-BXbnwGIw.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CC3-2dU8.js";import"./useIsDesktop-LM_py2lr.js";import"./Dropdown-Y_xshAVR.js";import"./SearchField-Cuc7WkFD.js";import"./MagnifyingGlass-DHUD4Vo8.js";import"./MenuListItem-BE67jGEV.js";import"./MenuListDivider-BiwZMeKw.js";import"./MenuItem-D5DULfCz.js";import"./CheckboxUncheckedIcon-UPnnsFrZ.js";import"./RadioUncheckedIcon-B_ukpwze.js";import"./ItemMedia-sfZQjtmf.js";import"./ItemLabel-Bx-AmqLg.js";import"./ItemControls-O-PahTe7.js";import"./Badge-yIh9SUDr.js";import"./Tooltip-Dkc2oL6s.js";import"./ChevronRight-CiG2nsUe.js";import"./FieldBase-DIG_rA8b.js";import"./Field-CIF0_d9C.js";import"./Label-DRG2RCpC.js";import"./Input-C91v5KXB.js";import"./useMenu-4TzedGa1.js";import"./InformationSquare-DRLl7I6M.js";import"./Plus-CQ-x7YfO.js";import"./ButtonGroup-C-bICK7_.js";import"./ButtonGroupDivider-CUtLIeFx.js";import"./ChevronUpDown-B0fwYeba.js";import"./ToolbarMenu-COTFZ1Ka.js";import"./ToolbarSearch-CZ1YFlkX.js";import"./useProfileLayout-BRYOkIrm.js";import"./HeartFill-lWAgSXUn.js";import"./Bell-KYYBdbJj.js";import"./Bookmark-D5xac9pc.js";import"./ClockDashed-Cr0zJbHf.js";import"./localeSwitcher-Bt1Lehwe.js";import"./InboxFill-DI_wx3IQ.js";import"./PersonGroup-Z_ltJuOB.js";import"./MenuGrid-DKwwtpzC.js";import"./Buildings2-BN6ogb9L.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-ClFujsZA.js";import"./Trash-BlzOilLP.js";import"./useLayout-CyLXDQ0f.js";import"./useLocale-BPaNrfXw.js";import"./useAccountMenu-Drg1HOoy.js";import"./header-yAITgAbc.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-DHugh9oV.js";import"./CookieBanner-BTT7kl-u.js";import"./Link-uC7vQigT.js";import"./Banner-BpT3SDKa.js";import"./GlobalHeader-BDwQIFaC.js";import"./GlobalAccountButton-CwgItehV.js";import"./ChevronDown-D7xqfhqs.js";import"./Enter-Dw1sWy5C.js";import"./GlobalMenuButton-tTweWTfQ.js";import"./MenuHamburger-CB-V57CA.js";import"./ChevronUp-DgeEv4nK.js";import"./AccountSelector-CNHmBcbW.js";import"./Switch-DCEr235h.js";import"./AccountMenu-2MECFbAd.js";import"./GlobalMenu-BPIT15H0.js";import"./Checkmark-B9iLR0nO.js";import"./ArrowUndo-DM9FjWSN.js";import"./Globe-k1nkd2-e.js";import"./BreadcrumbsLink-B5STu3wH.js";import"./ArrowRight-CqCoVgcD.js";import"./Footer-DzAG3PWy.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
      <ModalBase aria-label="Aktivitetslogg for dialog" open={open} onClose={onClose} variant="content">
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
      <ModalBase aria-label="Aktivitetslogg for dialog" open={open} onClose={onClose} variant="content">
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,ut as __namedExportsOrder,gt as default};
