var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-CkqiMQsv.js";import{u as c}from"./useActivityLogToolbar-a5JThf_y.js";import{M as y,b as f,a as x}from"./ModalBody-wOoKBJui.js";import{A as d}from"./ActivityLogItem-Dq1Ywv3m.js";import{T as A}from"./Toolbar-Bi3joRsJ.js";import{S as M}from"./Section-D4ehU9d6.js";import{u as L}from"./useProfile-DVrq7Kr3.js";import{L as C}from"./Layout-DEjN0tsD.js";import{P as k}from"./PageBase-Cnz73VbH.js";import{H as B}from"./Heading-DwvmWq88.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./Flex-BPUfJbvq.js";import"./TimelineSegment-BMp0tfKz.js";import"./TimelineBase-BSLg0Mz5.js";import"./TimelineIcon-D8cVFwSV.js";import"./CircleFill-UuUTFe3M.js";import"./Byline-hf5c5sGX.js";import"./Typography-7epzFWZS.js";import"./useHighlightedText-CF_je7cw.js";import"./Timeline-D4acvQog.js";import"./TimelineActivity-DfTxxBGP.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CaMtMQbm.js";import"./useIsDesktop-DVBb-A1H.js";import"./Dropdown-CsJi7u9B.js";import"./SearchField-DSYMQU3Q.js";import"./MagnifyingGlass-Bshvr8IZ.js";import"./MenuListItem-pQV393xO.js";import"./MenuListDivider-BUodrDDz.js";import"./MenuItem-CXsZ53oR.js";import"./CheckboxUncheckedIcon-CtmeitPf.js";import"./RadioUncheckedIcon-BI-IHeMh.js";import"./ItemMedia--1Jj_rai.js";import"./ItemLabel-B4WFaZZx.js";import"./ItemControls-CAAVfzkF.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./ChevronRight-Jp6UhnEM.js";import"./FieldBase-B7WAWfiy.js";import"./Field-jowCmO7C.js";import"./Label-CVdzzY85.js";import"./Input-DExISFx0.js";import"./useMenu-QWMPawDe.js";import"./InformationSquare-DQkLJ9QQ.js";import"./Plus-D6nFeqgP.js";import"./ButtonGroup-D3Pa3EBd.js";import"./ButtonGroupDivider-CHrSCbut.js";import"./ChevronUpDown-D_hQAh0X.js";import"./ToolbarMenu-COQMYq4e.js";import"./ToolbarSearch-BmDTVoRi.js";import"./useProfileLayout-ClEFIi3D.js";import"./Heart-BapdbkTe.js";import"./Bell-B5sYgFiE.js";import"./Bookmark-DLgBM-O5.js";import"./ClockDashed-WBip1EzS.js";import"./localeSwitcher-B8wvU9xC.js";import"./InboxFill-Dw2Lg_Oh.js";import"./PersonCircle-YyxtOc6c.js";import"./MenuGrid-Do_UXXV9.js";import"./Buildings2-By0tVerA.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DnqC9zVk.js";import"./Trash-IWdnEFiH.js";import"./useLayout-GkH43isU.js";import"./useLocale-CBttvocc.js";import"./useAccountMenu-BWRS6KnI.js";import"./HeartFill-661mVyCj.js";import"./header-Cxd4UFbz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BnZO355t.js";import"./CookieBanner-DMghVJwZ.js";import"./Link-Co_4jYrf.js";import"./Banner-y2F4wG8n.js";import"./GlobalHeader-B0eEMjsv.js";import"./GlobalAccountButton-IenBl6sO.js";import"./ChevronDown-do-xdBL7.js";import"./Enter-B-GUgg-G.js";import"./GlobalMenuButton-BAcRlvEz.js";import"./MenuHamburger-BDxXyer8.js";import"./ChevronUp-DRst_cf3.js";import"./AccountSelector-CSFtD3oP.js";import"./Switch-gUVlQRk8.js";import"./AccountMenu-4VF0d2Hf.js";import"./GlobalMenu-CNFFEuyT.js";import"./Checkmark-DjmCXQij.js";import"./ArrowUndo-D4hEP4LQ.js";import"./Globe-CswUHMd6.js";import"./BreadcrumbsLink-CfS0prpz.js";import"./ArrowRight-BGRxLMYg.js";import"./Footer-DVojsCro.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),vt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
