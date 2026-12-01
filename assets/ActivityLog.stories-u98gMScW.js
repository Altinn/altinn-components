var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-X8MDJgdP.js";import{u as c}from"./useActivityLogToolbar-Cbo3-onk.js";import{M as v,b as x,a as f}from"./ModalBody-BtltqjTI.js";import{A as d}from"./ActivityLogItem-OlbnY3qF.js";import{T as A}from"./Toolbar-pvSo8HJx.js";import{S as M}from"./Section-UddZoUWs.js";import{u as L}from"./useProfile-VmuUJU9S.js";import{L as C}from"./Layout-DP8xyLb-.js";import{P as B}from"./PageBase-B1eUqkUL.js";import{H as h}from"./Heading-Di-_S6CK.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-D8mJ0EyW.js";import"./AvatarGroup-AO7ZTHMV.js";import"./Flex-Bww53x6J.js";import"./TimelineSegment-CAFwnujZ.js";import"./TimelineBase-lzler5j3.js";import"./TimelineIcon-BbNQR67Y.js";import"./CircleFill-C7AIskgv.js";import"./Byline-Cc60DbS2.js";import"./Typography-XJ-i_00H.js";import"./useHighlightedText-CChPacHo.js";import"./Timeline-C0LUMHLL.js";import"./TimelineActivity-Bq_8lyBj.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DKDPBpRu.js";import"./useIsDesktop-CRxMKBLx.js";import"./Dropdown-BHqPDNxw.js";import"./SearchField-BvV1HwPB.js";import"./MagnifyingGlass-xvd-AQNI.js";import"./MenuListItem-DjRGTmX5.js";import"./MenuListDivider-Bd4kG9gQ.js";import"./MenuItem-CpwZhRtM.js";import"./CheckboxUncheckedIcon-C2jsqPDQ.js";import"./RadioUncheckedIcon-vrROYxiL.js";import"./ItemMedia-B3s9dgYi.js";import"./ItemLabel-BtkCvDaY.js";import"./ItemControls-OvPNRcoe.js";import"./Badge-DH3uT9NW.js";import"./Tooltip-RwQQBcDL.js";import"./ChevronRight-CUG81kIm.js";import"./FieldBase-BRs6UoTy.js";import"./Field-D-aeTecj.js";import"./Label-CukGX9Ts.js";import"./Input-Dhj8An05.js";import"./useMenu-dFakA9Bt.js";import"./InformationSquare-KpKeSCGM.js";import"./Plus-D_HGlOaV.js";import"./ButtonGroup-CjLsgJyE.js";import"./ButtonGroupDivider-CYVoSrCI.js";import"./ChevronUpDown-Dt66WoJg.js";import"./ToolbarMenu-Dm7vNs65.js";import"./ToolbarSearch-BGapjEOs.js";import"./useProfileLayout-ChiTVBwL.js";import"./HeartFill-C7urhEIw.js";import"./Bell-Gu3IU0uz.js";import"./Bookmark-Co9h4qKz.js";import"./ClockDashed-B6ePoZ1F.js";import"./globalMenu-B8J258wO.js";import"./PersonCircle-CgCDluV6.js";import"./Buildings2-jQz8d2Uo.js";import"./InboxFill-DcxUAQ0d.js";import"./MenuGrid-Cy20iIRw.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-YWnxExvq.js";import"./Trash-C1HN6RyX.js";import"./useLayout-CsWEY_BI.js";import"./useLocale-CeeR-Eh_.js";import"./useAccountMenu-BqDNkXOn.js";import"./header-ClY6rV0k.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-N8CknssC.js";import"./CookieBanner-BC3gwr1H.js";import"./Link-BPAX0wit.js";import"./Banner-BxMCh1zc.js";import"./GlobalHeader-6PRMa9Ew.js";import"./GlobalAccountButton-DDzBqNKm.js";import"./ChevronDown-CsyhxCi3.js";import"./Enter-tga-MyJ9.js";import"./GlobalMenuButton-D3jSPrfE.js";import"./MenuHamburger-C8ov4Kpj.js";import"./ChevronUp-zXQwZ-zb.js";import"./AccountSelector-DhfkIQXd.js";import"./Switch-6PYFMwNV.js";import"./AccountMenu-ENtg6f_x.js";import"./GlobalMenu-qEB43_VQ.js";import"./Checkmark-ZA8bhFUm.js";import"./ArrowUndo-BU448E0y.js";import"./Globe-FGLOKWSB.js";import"./BreadcrumbsLink-DVqLCNZR.js";import"./ArrowRight-B87reNW9.js";import"./Footer-DhQ4RauD.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
