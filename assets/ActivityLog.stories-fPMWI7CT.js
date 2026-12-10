var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{ab as u,a8 as o,c as v}from"./iframe-4-R9Uchc.js";import{u as c}from"./useActivityLogToolbar-DJ5hy1Lh.js";import{M as y,b as f,a as x}from"./ModalBody-Bdgw6skE.js";import{A as d}from"./ActivityLogItem-D9Bg2jiE.js";import{T as A}from"./Toolbar-CXtJ5l97.js";import{S as M}from"./Section-BOM3xlIu.js";import{u as L}from"./useProfile-DrSyEPII.js";import{L as C}from"./Layout-1VWwHSYw.js";import{P as k}from"./PageBase-DNTK19Tq.js";import{H as B}from"./Heading-2J_OT7ek.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DTc2m-L-.js";import"./AvatarGroup-CSIX7Hq2.js";import"./Flex-DGtox-id.js";import"./TimelineSegment-6cbLs-eB.js";import"./TimelineBase-r42rjcdw.js";import"./TimelineIcon-DQ_Fu_uY.js";import"./CircleFill-BhsolR0a.js";import"./Byline-DhoaaHlw.js";import"./Typography-DERsI-Nh.js";import"./useHighlightedText-Dubxt6b6.js";import"./Timeline-BATNAI12.js";import"./TimelineActivity-B2lj9nv0.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CiczIT0Z.js";import"./useIsDesktop-Dez4UwX9.js";import"./Dropdown-tOuoUgip.js";import"./SearchField-CDtKptCg.js";import"./MagnifyingGlass-sJL0GpTE.js";import"./MenuListItem-BdKSq-uF.js";import"./MenuListDivider-D3SIYYLM.js";import"./MenuItem-D7ip5vpv.js";import"./CheckboxUncheckedIcon-6Z7Pn0e4.js";import"./RadioUncheckedIcon-D4UnTj59.js";import"./ItemMedia-C9pcVHNa.js";import"./ItemLabel-DIL21vQO.js";import"./ItemControls-CQdmyyKC.js";import"./Badge-DB6BSYpD.js";import"./Tooltip-CSapaPkU.js";import"./ChevronRight-PFHj0LpJ.js";import"./FieldBase-EoyQcpHv.js";import"./Field-CcQSziIe.js";import"./Label-DVe5uzq5.js";import"./Input-5pdyh51B.js";import"./useMenu-Bd5CGlE5.js";import"./InformationSquare-DIZVbH8L.js";import"./Plus-DJEN562l.js";import"./ButtonGroup-DnWr-CVx.js";import"./ButtonGroupDivider-D24mJsUN.js";import"./ChevronUpDown-DJ9Nvt3n.js";import"./ToolbarMenu--XzuK37w.js";import"./ToolbarSearch-Dxtzz6kM.js";import"./useProfileLayout-bg_LlmyN.js";import"./Heart-ClOneH9x.js";import"./Bell-BaAmBXYo.js";import"./Bookmark-BvUlG3Yk.js";import"./ClockDashed-BNWGyDEo.js";import"./localeSwitcher-Cbgj8_b0.js";import"./InboxFill-CJspsMeo.js";import"./PersonCircle-CSS1K69Z.js";import"./MenuGrid-MQaCUnjl.js";import"./Buildings2-C2bKFpve.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DjuxWNFg.js";import"./Trash-Cu13Svtt.js";import"./useLayout-DROM_8JA.js";import"./useLocale-BUmkIKYJ.js";import"./useAccountMenu-S-Ho3zxn.js";import"./HeartFill-bhsn82Xs.js";import"./header-B83sQiZT.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-B4_ljb_j.js";import"./CookieBanner-C4SevrMV.js";import"./Link-BaP1-hir.js";import"./Banner-DkgGUnhK.js";import"./GlobalHeader-BSIQKWST.js";import"./GlobalAccountButton-zV9UvqPT.js";import"./ChevronDown-eTmEI2jd.js";import"./Enter-CYCAkqZq.js";import"./GlobalMenuButton-DhhepJJd.js";import"./MenuHamburger-C-4eCCat.js";import"./ChevronUp-xumTmmV-.js";import"./AccountSelector-ZCBW5cfz.js";import"./Switch-DvYuBKUN.js";import"./AccountMenu-CiqWrS-3.js";import"./GlobalMenu-BXzgH49U.js";import"./Checkmark-CUE9hiue.js";import"./ArrowUndo-DZyvTgHD.js";import"./Globe-C9bkbMEx.js";import"./BreadcrumbsLink-BreRdtSZ.js";import"./ArrowRight-QmDd_L8W.js";import"./Footer-Cb9kigM7.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),vt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,vt as __namedExportsOrder,ut as default};
