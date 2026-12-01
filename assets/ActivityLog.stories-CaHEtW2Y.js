var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{a9 as g,a6 as o,c as y}from"./iframe-CHrIw2La.js";import{u as c}from"./useActivityLogToolbar-CIhAInZv.js";import{M as v,b as x,a as f}from"./ModalBody-CqORVamM.js";import{A as d}from"./ActivityLogItem-C5TVeMbW.js";import{T as A}from"./Toolbar-ClGV75X9.js";import{S as M}from"./Section-SCYS785P.js";import{u as L}from"./useProfile-CmRegNK7.js";import{L as C}from"./Layout-CGqnhMQw.js";import{P as B}from"./PageBase-NCXb4wX5.js";import{H as k}from"./Heading-CQfghn16.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-OItirj4r.js";import"./AvatarGroup-C07UlIx1.js";import"./Flex-D3C0HXvY.js";import"./TimelineSegment-BAS-1Pbz.js";import"./TimelineBase-CXdZcvbm.js";import"./TimelineIcon-iEUjzhMC.js";import"./CircleFill-cuMovnm1.js";import"./Byline-DOupVQPX.js";import"./Typography-BaLs3PTx.js";import"./useHighlightedText-DRlhhBgP.js";import"./Timeline-jVzDXraL.js";import"./TimelineActivity-B_Ed9lfu.js";import"./useDropdownMenuController-C3VNAAow.js";import"./Dropdown-BoDvFAz7.js";import"./SearchField-DsfxNW9V.js";import"./MagnifyingGlass-nwRtFTFk.js";import"./MenuListItem-CoZ_26cf.js";import"./MenuListDivider-BN4NekVA.js";import"./MenuItem-CsrYzC_q.js";import"./CheckboxUncheckedIcon-DIURA0FV.js";import"./RadioUncheckedIcon-D4s0xYa3.js";import"./ItemMedia-ChVL488S.js";import"./ItemLabel-wm5NzTU4.js";import"./ItemControls-BDRo-FHD.js";import"./Badge-DszhADlS.js";import"./Tooltip-Csrn_JYi.js";import"./ChevronRight-CR30_9Wu.js";import"./FieldBase-P7yogLuD.js";import"./Field-D57s-_KJ.js";import"./Label-DKkWOr-F.js";import"./Input-DxWRXSmX.js";import"./useMenu-C8dV6tP7.js";import"./InformationSquare-KW4NQtQO.js";import"./Plus-Dd7vCpZJ.js";import"./ButtonGroup-CjG7aV2R.js";import"./ButtonGroupDivider-DHLV3PuI.js";import"./ChevronUpDown-Dj9OxQgA.js";import"./ToolbarMenu-Cm88S82O.js";import"./ToolbarSearch-CbkuftVP.js";import"./useProfileLayout-xqpofgxW.js";import"./HeartFill-ym9X3Yho.js";import"./Bell-s4qqosuq.js";import"./Bookmark-Bhqx6IL5.js";import"./ClockDashed-DLuadqka.js";import"./globalMenu-DwwA9-x_.js";import"./PersonCircle-B7AfG5HJ.js";import"./Buildings2-jtpx-q0d.js";import"./InboxFill-DcoUzy17.js";import"./MenuGrid-G0GVneN4.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-ByX1YQa3.js";import"./Trash-I13srgRH.js";import"./useLayout-x7uOgrwi.js";import"./useLocale-CrBESJAn.js";import"./useAccountMenu-BLk6zgn2.js";import"./header-wLklAaPT.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-ChysgerJ.js";import"./CookieBanner-weWlRYNz.js";import"./Link-CvliwsED.js";import"./Banner-CiptABPy.js";import"./GlobalHeader-BlA07TUI.js";import"./useIsDesktop-DmGvgLYb.js";import"./GlobalAccountButton-DvRPww56.js";import"./ChevronDown-LTyKGgxn.js";import"./Enter-DMEV-nSl.js";import"./GlobalMenuButton-DjywUOp7.js";import"./MenuHamburger-Y7e4-7lS.js";import"./ChevronUp-D5u10vAr.js";import"./AccountSelector-C6xvUZkz.js";import"./Switch-CjkarhJ7.js";import"./AccountMenu-BSsZGBQj.js";import"./GlobalMenu-YWM0KdBs.js";import"./Checkmark-V7K3XRjr.js";import"./ArrowUndo-BNQqEwSO.js";import"./Globe-BQxDPeA3.js";import"./BreadcrumbsLink-Du0SojZ1.js";import"./ArrowRight-DNhGNBMa.js";import"./Footer-DeLjV7wZ.js";const dt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(k,{size:"xl",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
        <Heading size="xl">Aktivitetslogg</Heading>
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,ut as __namedExportsOrder,dt as default};
