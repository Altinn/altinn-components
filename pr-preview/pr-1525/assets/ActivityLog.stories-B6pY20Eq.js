var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{ab as u,a8 as o,c as v}from"./iframe-CKI-OX2s.js";import{u as c}from"./useActivityLogToolbar-CIvYpeik.js";import{M as y,b as f,a as x}from"./ModalBody-z-FrfCKW.js";import{A as d}from"./ActivityLogItem-M8qUftt_.js";import{T as A}from"./Toolbar-CyNQUp4m.js";import{S as M}from"./Section-D9xhBcz7.js";import{u as L}from"./useProfile-_YNd5PSq.js";import{L as C}from"./Layout-Wv8nhEcY.js";import{P as k}from"./PageBase-BvbbWy4E.js";import{H as B}from"./Heading-V6MiKGZq.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BqTjEelF.js";import"./AvatarGroup-BVfQcsJT.js";import"./Flex-BiYkMix8.js";import"./TimelineSegment-B7pUzPIz.js";import"./TimelineBase-C1-x9FQC.js";import"./TimelineIcon-vSLKnHOX.js";import"./CircleFill-ckSuq3eM.js";import"./Byline-Dgqj5RK9.js";import"./Typography-DRzNNwHe.js";import"./useHighlightedText-DF5ZKAxQ.js";import"./Timeline-W00Darz_.js";import"./TimelineActivity-qnDVOWkC.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-mUjSgD74.js";import"./useIsDesktop-BeECfYmu.js";import"./Dropdown-BiLHAYPa.js";import"./SearchField-BFppGNn9.js";import"./MagnifyingGlass-CtIKN9j2.js";import"./MenuListItem-BX06yNfe.js";import"./MenuListDivider-Dd6lPlvj.js";import"./MenuItem-DPcZrOXB.js";import"./CheckboxUncheckedIcon-KnZ8oly4.js";import"./RadioUncheckedIcon-CN500Swl.js";import"./ItemMedia-Al-3C92r.js";import"./ItemLabel-ByTDXDYP.js";import"./ItemControls-DEFzT1Hd.js";import"./Badge-DbM_nK8I.js";import"./Tooltip-D1UOAZhd.js";import"./ChevronRight-DVH7aVaa.js";import"./FieldBase-DyV6g92Z.js";import"./Field-CAtpJ6Dd.js";import"./Label-BjuzHmaO.js";import"./Input-DHbXH0x7.js";import"./useMenu-C910i1Kj.js";import"./InformationSquare-aCo3-Nmq.js";import"./Plus-_j5cjys7.js";import"./ButtonGroup-CdPSOuJj.js";import"./ButtonGroupDivider-Hf2uOdDn.js";import"./ChevronUpDown-Dl2EePno.js";import"./ToolbarMenu-CUt31PpG.js";import"./ToolbarSearch-DTSHuldl.js";import"./useProfileLayout-Cwnjy1Rn.js";import"./Heart-CvsNClum.js";import"./Bell-BcJcj0wC.js";import"./Bookmark-DnfKaKhf.js";import"./ClockDashed-DtjPh2f3.js";import"./localeSwitcher-C_Pwpdo0.js";import"./InboxFill-CtaSjt54.js";import"./PersonCircle-BzrkS53C.js";import"./MenuGrid-B7q8iq9l.js";import"./Buildings2-CLc2pPlf.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CuSCxJrm.js";import"./Trash-D6vXwPhU.js";import"./useLayout-9pPQx_Fh.js";import"./useLocale-fKmBzPlV.js";import"./useAccountMenu-myUi6Rcn.js";import"./HeartFill-Bw0x0Zn1.js";import"./header-DaZ38WvW.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-DysbGyTI.js";import"./CookieBanner-ChLdpPi0.js";import"./Link-DefRQXwg.js";import"./Banner-CEaPYakR.js";import"./GlobalHeader-D4Tdh_Pp.js";import"./GlobalAccountButton-DDXfO9D4.js";import"./ChevronDown-_d1l42R-.js";import"./Enter-8tGvro5v.js";import"./GlobalMenuButton-BNmTrHDl.js";import"./MenuHamburger-S9ZpIF9R.js";import"./ChevronUp-CC7IMpU8.js";import"./AccountSelector-B2BdEyRj.js";import"./Switch-ChdrClKn.js";import"./AccountMenu-DrcPpo1x.js";import"./GlobalMenu-Demz_QQr.js";import"./Checkmark-2_tF6AYj.js";import"./ArrowUndo-CS8vJmjb.js";import"./Globe-MC1q8nIH.js";import"./BreadcrumbsLink-8QR3yaO4.js";import"./ArrowRight-DxQ14R5E.js";import"./Footer-CC48Q_iL.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),vt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
