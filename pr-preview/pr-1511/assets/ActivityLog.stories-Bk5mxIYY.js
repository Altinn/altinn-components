var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-DE3weNsq.js";import{u as c}from"./useActivityLogToolbar-BKc9on4p.js";import{M as v,b as x,a as f}from"./ModalBody-CG9KvqNG.js";import{A as d}from"./ActivityLogItem-zYgGELPB.js";import{T as A}from"./Toolbar-DN0-N8FA.js";import{S as M}from"./Section-BCqd4nPP.js";import{u as L}from"./useProfile-cWW8270U.js";import{L as C}from"./Layout-BHUHhoCm.js";import{P as B}from"./PageBase-DufkiSH0.js";import{H as h}from"./Heading-zLtUPi2J.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-uDpqu9cc.js";import"./AvatarGroup-BuRR-Dp6.js";import"./Flex-CkyGYmDm.js";import"./TimelineSegment-DfWZI4t5.js";import"./TimelineBase-CMi-g4jP.js";import"./TimelineIcon-BHYzEByR.js";import"./CircleFill-k9B4cSt3.js";import"./Byline-DrwCyyl6.js";import"./Typography-BkwdneDT.js";import"./useHighlightedText-qT0c7sgl.js";import"./Timeline-Cz0L6AYF.js";import"./TimelineActivity-DMpe8w2P.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-3KXcoxqO.js";import"./useIsDesktop-BS8obDYG.js";import"./Dropdown-BprWOT_6.js";import"./SearchField-Dg7isE39.js";import"./MagnifyingGlass-C0zvfZgq.js";import"./MenuListItem-V0OKf2R2.js";import"./MenuListDivider-0ula68mm.js";import"./MenuItem-CLWIbR5R.js";import"./CheckboxUncheckedIcon-Eu9Jlwmt.js";import"./RadioUncheckedIcon-CuJ_ctOw.js";import"./ItemMedia-S1C1-pF3.js";import"./ItemLabel-Bbca2Ii_.js";import"./ItemControls-0DSDpvJA.js";import"./Badge-DY_rRxpo.js";import"./Tooltip-C7SBaYw0.js";import"./ChevronRight-CSIQk79Y.js";import"./FieldBase-DwH3rFVH.js";import"./Field-C7uxgCv-.js";import"./Label-DXLgP04D.js";import"./Input-fUqQbCkm.js";import"./useMenu-CVt8vmOd.js";import"./InformationSquare-WRPWp7dH.js";import"./Plus-Dt2DUbQi.js";import"./ButtonGroup-BNIdqlLQ.js";import"./ButtonGroupDivider-CmXTu_u4.js";import"./ChevronUpDown-T8JlnX_O.js";import"./ToolbarMenu-Bb5ww8co.js";import"./ToolbarSearch-BbliLRMO.js";import"./useProfileLayout-BibZKrUa.js";import"./HeartFill-B_sXYP3D.js";import"./Bell-HRf296ku.js";import"./Bookmark-D77739h9.js";import"./ClockDashed-BEan1ehN.js";import"./globalMenu-FAjMqqIl.js";import"./PersonCircle-CfQxzFbe.js";import"./Buildings2-DTJtkzVY.js";import"./InboxFill-DlZ7FrYF.js";import"./MenuGrid-D-gvcA9u.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BOfXA3mZ.js";import"./Trash-DnMN0oUL.js";import"./useLayout-S32HNyLK.js";import"./useLocale-o9Hf3VN5.js";import"./useAccountMenu-BRnydF2j.js";import"./header-C8cnYqJp.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BDtIIdh4.js";import"./CookieBanner-D3wORu-v.js";import"./Link-DRNSe2T4.js";import"./Banner-B03zitMT.js";import"./GlobalHeader-q-gJAIlN.js";import"./GlobalAccountButton-DYKN0BNt.js";import"./ChevronDown-CvL1u-l_.js";import"./Enter-D1NPKwDU.js";import"./GlobalMenuButton-7EhX-Ndi.js";import"./MenuHamburger-CjAMKKTM.js";import"./ChevronUp-C4UOaxRZ.js";import"./AccountSelector-yqCpKYYH.js";import"./Switch-vL5xq_yz.js";import"./AccountMenu--KhY8ewH.js";import"./GlobalMenu-B3HqWE8V.js";import"./Checkmark-VIhMJz8h.js";import"./ArrowUndo-DuVZYU2l.js";import"./Globe-VfV8mpXE.js";import"./BreadcrumbsLink-D9jg5Nks.js";import"./ArrowRight--_M8on4Q.js";import"./Footer-I12P0J_g.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
