var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-B6iwKedt.js";import{u as c}from"./useActivityLogToolbar-RXoOw9Mr.js";import{M as y,b as f,a as x}from"./ModalBody-DY09ZBl_.js";import{A as d}from"./ActivityLogItem-BtE2IlTq.js";import{T as A}from"./Toolbar-C7D7SSHe.js";import{S as M}from"./Section-DoMk1D1b.js";import{u as L}from"./useProfile-CKfzC7ie.js";import{L as C}from"./Layout-Bpa11Nmr.js";import{P as k}from"./PageBase-DktBXNCt.js";import{H as B}from"./Heading-BebmQBgg.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-5ivDjl-K.js";import"./AvatarGroup-dqyCW4BS.js";import"./Flex-y3-eMD-G.js";import"./TimelineSegment-Du_fUfeT.js";import"./TimelineBase-DNNwJKJ9.js";import"./TimelineIcon-D2vX2LAt.js";import"./CircleFill-CAUiELXS.js";import"./Byline-Dslk9Hei.js";import"./Typography-BHUkz2b-.js";import"./useHighlightedText-BHdvJxgd.js";import"./Timeline-DIA7rKCG.js";import"./TimelineActivity-DTuQ7Kov.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CZAYwR-D.js";import"./useIsDesktop-D7Cs0yoo.js";import"./Dropdown-BFfJqTmu.js";import"./SearchField-dRxBYohk.js";import"./MagnifyingGlass-BIlR2xci.js";import"./MenuListItem-CMmRee70.js";import"./MenuListDivider-BsXKLt7q.js";import"./MenuItem-B-sB76nL.js";import"./CheckboxUncheckedIcon-Circa_tP.js";import"./RadioUncheckedIcon-DItC03dI.js";import"./ItemMedia-BWEUuc1i.js";import"./ItemLabel-qWQOuqYj.js";import"./ItemControls-DH1Ow-iH.js";import"./Badge-CIk8bY_6.js";import"./Tooltip-DGGcDpA_.js";import"./ChevronRight-Cdc7z9z8.js";import"./FieldBase-DMZKi0Lq.js";import"./Field-DfoZn5zL.js";import"./Label-CqCTJGli.js";import"./Input-bLCZsqVX.js";import"./useMenu-BQk-oRNT.js";import"./InformationSquare-uNX7EDFk.js";import"./Plus-CoTz8FZC.js";import"./ButtonGroup-n7dNRCUp.js";import"./ButtonGroupDivider-7XaE_PTg.js";import"./ChevronUpDown-uYvnZVVl.js";import"./ToolbarMenu-CMIZ8iiR.js";import"./ToolbarSearch-CDaLXPED.js";import"./useProfileLayout-BvayBa0i.js";import"./HeartFill-DkBsRG6Z.js";import"./Bell-BR23vDQj.js";import"./Bookmark-DPK4VMOX.js";import"./ClockDashed-Bbl6g8Pp.js";import"./globalMenu-ysUwDSv6.js";import"./PersonCircle-Ix0yht09.js";import"./Buildings2-CDYYocNU.js";import"./InboxFill-DVL-BwEG.js";import"./MenuGrid-OqbjgQMx.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-eu862iXM.js";import"./Trash-El968SM3.js";import"./useLayout-Cbf3Fx6P.js";import"./useLocale-ClatqRGD.js";import"./useAccountMenu-Di91G1MO.js";import"./header-Cr4woWq8.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-JJwGYzuR.js";import"./CookieBanner-SaGQ6J0i.js";import"./Link-KvPHahzh.js";import"./Banner-W9EY5kMJ.js";import"./GlobalHeader-CKDOVuQg.js";import"./GlobalAccountButton-DhJ-RBoF.js";import"./ChevronDown-BaHsEhD6.js";import"./Enter-CWMD_-HT.js";import"./GlobalMenuButton-DVSobF7R.js";import"./MenuHamburger-X3XlPjFr.js";import"./ChevronUp-BQ9DcBr2.js";import"./AccountSelector-DR7gnYKo.js";import"./Switch-DDuKAw-P.js";import"./AccountMenu-CdLF_px2.js";import"./GlobalMenu-BsJOTM1z.js";import"./Checkmark-DVod6IiR.js";import"./ArrowUndo-CuQf8zo3.js";import"./Globe-CfOuLKi4.js";import"./BreadcrumbsLink-swE0O2Ba.js";import"./ArrowRight-CbG3UiBr.js";import"./Footer-CWYXlIa_.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
