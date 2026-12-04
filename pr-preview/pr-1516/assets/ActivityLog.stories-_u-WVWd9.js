var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-D8hOO0dM.js";import{u as c}from"./useActivityLogToolbar-C1GX9aIr.js";import{M as v,b as x,a as f}from"./ModalBody-rqDes4zH.js";import{A as d}from"./ActivityLogItem-rzAKwk0F.js";import{T as A}from"./Toolbar-BxLsESfZ.js";import{S as M}from"./Section-DzjSW4sl.js";import{u as L}from"./useProfile-BLl-XU22.js";import{L as C}from"./Layout-CzuRVry-.js";import{P as B}from"./PageBase-ANilqcpG.js";import{H as h}from"./Heading-DSlenZS3.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-288Ghe-k.js";import"./AvatarGroup-BNEz0P1g.js";import"./Flex-BCXfFWh6.js";import"./TimelineSegment-DM_XnKR8.js";import"./TimelineBase-CiAiJrq8.js";import"./TimelineIcon-B-NDVl75.js";import"./CircleFill-BzYz5oIC.js";import"./Byline-izei_Iwi.js";import"./Typography-ShrJiowu.js";import"./useHighlightedText-CvJWWShj.js";import"./Timeline-1IT3hBTa.js";import"./TimelineActivity-BdKtIsj7.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-BUeMZTIk.js";import"./useIsDesktop-CJU8wvIA.js";import"./Dropdown-BlGL5mdE.js";import"./SearchField-DnHWSxYO.js";import"./MagnifyingGlass-CXQasNT1.js";import"./MenuListItem-Ce6ckdSA.js";import"./MenuListDivider-Czcr1oCp.js";import"./MenuItem-DT_tHNSg.js";import"./CheckboxUncheckedIcon-BE1FUHGX.js";import"./RadioUncheckedIcon-CllgaUm1.js";import"./ItemMedia-B2vHy052.js";import"./ItemLabel-DTeXh9_m.js";import"./ItemControls-CnysG8hR.js";import"./Badge-C4UlujNp.js";import"./Tooltip-BqpqMCAr.js";import"./ChevronRight-CDKpWj79.js";import"./FieldBase--bai6zx2.js";import"./Field-B2dg-tvG.js";import"./Label-_S0zVM2n.js";import"./Input-o-jMmMi3.js";import"./useMenu-L_7W9HDC.js";import"./InformationSquare-Vg6ogPBb.js";import"./Plus-B1XYmlzR.js";import"./ButtonGroup-BPzZqfA9.js";import"./ButtonGroupDivider-Bn9CCBjj.js";import"./ChevronUpDown-DA-Ymmb-.js";import"./ToolbarMenu-DaK5AUK9.js";import"./ToolbarSearch-ryxedepd.js";import"./useProfileLayout-1EJIrGi4.js";import"./HeartFill-BgxkwpOc.js";import"./Bell-Dgk_mPtQ.js";import"./Bookmark-DEtb4wx6.js";import"./ClockDashed-COS_Sr5T.js";import"./globalMenu-Bs2du4PF.js";import"./PersonCircle-D8SWMuSA.js";import"./Buildings2-B1OQXEkp.js";import"./InboxFill-ByHPrjoX.js";import"./MenuGrid-BMbTAnW4.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-Bvlu4uMJ.js";import"./Trash-qRu4gja3.js";import"./useLayout-Cn7b1VD0.js";import"./useLocale-7PD4Bcz1.js";import"./useAccountMenu-BrTSQuKj.js";import"./header-CJhIv85p.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-DG_RhjGN.js";import"./CookieBanner-IfWoFlA3.js";import"./Link-Cgst0iSC.js";import"./Banner-BNLSsCAL.js";import"./GlobalHeader-CSl4infR.js";import"./GlobalAccountButton-o7yxPtqW.js";import"./ChevronDown-nz_79_j9.js";import"./Enter-YbmaYad1.js";import"./GlobalMenuButton-C31xG8Og.js";import"./MenuHamburger-jTyNhzEv.js";import"./ChevronUp-BBawrnfq.js";import"./AccountSelector-DmPoYIHR.js";import"./Switch-D--OGg27.js";import"./AccountMenu-B2l9Du3r.js";import"./GlobalMenu-he1OUk_n.js";import"./Checkmark-CsWUz8Sk.js";import"./ArrowUndo-BCcLBmbm.js";import"./Globe-BPRAcKbn.js";import"./BreadcrumbsLink-CU0UUY6R.js";import"./ArrowRight-CS30Fzwf.js";import"./Footer-BEUDkAZP.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
