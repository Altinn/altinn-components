var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-Dco0di1j.js";import{u as c}from"./useActivityLogToolbar-hfn1Yzer.js";import{M as v,b as x,a as f}from"./ModalBody-B5lpp93Y.js";import{A as d}from"./ActivityLogItem-C0BQtqGH.js";import{T as A}from"./Toolbar-CD6x6nhN.js";import{S as M}from"./Section-CAtzw-eF.js";import{u as L}from"./useProfile-BtPux6oX.js";import{L as C}from"./Layout-BJnrPbaf.js";import{P as B}from"./PageBase-BfyxzEOF.js";import{H as h}from"./Heading-B4iGsUnd.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BaAkznwy.js";import"./AvatarGroup-BNEp9dZs.js";import"./Flex--o8rF4Wy.js";import"./TimelineSegment-BfqUN3R9.js";import"./TimelineBase-CpJu2XL3.js";import"./TimelineIcon-BBrW4bPD.js";import"./CircleFill-C1KVoyb5.js";import"./Byline-9c8dIH92.js";import"./Typography-DA2g1LY9.js";import"./useHighlightedText-Dqx4j-wQ.js";import"./Timeline-CEYB5Qre.js";import"./TimelineActivity-BbD4pT3S.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DDmAB5Xt.js";import"./useIsDesktop-DrXvhhH2.js";import"./Dropdown-BbAv445k.js";import"./SearchField-GFcZj_cK.js";import"./MagnifyingGlass-CAQ62fkx.js";import"./MenuListItem-Cx0h3iSu.js";import"./MenuListDivider-CJq5udc5.js";import"./MenuItem-C1LnkklH.js";import"./CheckboxUncheckedIcon-BFGR-mNA.js";import"./RadioUncheckedIcon-BR7qKZO8.js";import"./ItemMedia-Dwmmd4DH.js";import"./ItemLabel-CYYo2SKR.js";import"./ItemControls-BNlFsRCI.js";import"./Badge-hVJTyXCt.js";import"./Tooltip-CLBX-XdA.js";import"./ChevronRight-ZMrYTcry.js";import"./FieldBase-D2mj6boJ.js";import"./Field-BOJQ2Tg0.js";import"./Label-BDdVlm45.js";import"./Input-zsGNk5_W.js";import"./useMenu-DJbmm7ym.js";import"./InformationSquare-D06BZeVJ.js";import"./Plus-BupiRwJK.js";import"./ButtonGroup-B8XGl0tX.js";import"./ButtonGroupDivider-B11lozuJ.js";import"./ChevronUpDown-76QUd5og.js";import"./ToolbarMenu-zLQrB0Ap.js";import"./ToolbarSearch-GZ3llMT9.js";import"./useProfileLayout-iBcbDVov.js";import"./HeartFill-Daw-wiev.js";import"./Bell-BrlILFrh.js";import"./Bookmark-2bMcYmf2.js";import"./ClockDashed-BQHoBtmK.js";import"./globalMenu-CbaDZA21.js";import"./PersonCircle-CehItmSl.js";import"./Buildings2-B08nF7ef.js";import"./InboxFill-CdiXVYkt.js";import"./MenuGrid-tMZUNGii.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DoGzDwRi.js";import"./Trash-cJmIrt6v.js";import"./useLayout-BzeiQK9V.js";import"./useLocale-Bx4yTFpv.js";import"./useAccountMenu-C7X1bNJF.js";import"./header-jNBzqVl2.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-U4gp_gJ6.js";import"./CookieBanner-ChfJpvlc.js";import"./Link-CF5maJ3h.js";import"./Banner-ec1Ojee1.js";import"./GlobalHeader-DKp8M4uK.js";import"./GlobalAccountButton-Dx_ZER1w.js";import"./ChevronDown-Bqxr3HzE.js";import"./Enter-CrVtgg7S.js";import"./GlobalMenuButton-DGxYSieZ.js";import"./MenuHamburger-Dl2muLH_.js";import"./ChevronUp-DciDSstV.js";import"./AccountSelector-DJ8uRGXj.js";import"./Switch-BawVjACs.js";import"./AccountMenu-euj6s7dv.js";import"./GlobalMenu-B1PuFHNM.js";import"./Checkmark-DsOGHkCi.js";import"./ArrowUndo-1ccb-Kh3.js";import"./Globe-DWkOD1Pq.js";import"./BreadcrumbsLink-Hz76DpLb.js";import"./ArrowRight-BjAj7ti7.js";import"./Footer-Ddkpauw4.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
