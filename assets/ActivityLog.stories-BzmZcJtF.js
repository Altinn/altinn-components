var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-BzcUUwto.js";import{u as c}from"./useActivityLogToolbar-BCDY2YQR.js";import{M as y,b as f,a as x}from"./ModalBody-CdAgIbNk.js";import{A as d}from"./ActivityLogItem-CV4fv9wh.js";import{T as A}from"./Toolbar-CjGsLzu9.js";import{S as M}from"./Section-B6G-lkEd.js";import{u as L}from"./useProfile-yy_452Gw.js";import{L as C}from"./Layout-DLaOt1k-.js";import{P as k}from"./PageBase-ByBWngip.js";import{H as B}from"./Heading-CXyqxiQZ.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./Flex-Bs_vm4Hn.js";import"./TimelineSegment-BMt0ttbS.js";import"./TimelineBase-Dwr5Kcwq.js";import"./TimelineIcon-3YMG-cT2.js";import"./CircleFill-CfPUw6Uz.js";import"./Byline-BWR9J-M7.js";import"./Typography-BM0wOCHE.js";import"./useHighlightedText-DwwRnJS3.js";import"./Timeline-BBZr1Hew.js";import"./TimelineActivity-Cp2R5qHj.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DX1iFbeW.js";import"./useIsDesktop-B9TMNZz0.js";import"./Dropdown-BS8fpJNG.js";import"./SearchField-X_fIncPy.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemMedia-DA5PUXxx.js";import"./ItemLabel-B5qCtns1.js";import"./ItemControls-pIpdIdSL.js";import"./Badge-Di-LCXde.js";import"./Tooltip-BwsxdHcQ.js";import"./ChevronRight-DVYoaSTg.js";import"./FieldBase-CDTU3pkl.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./Input-BHKhPwjq.js";import"./useMenu-BNU9-_2e.js";import"./InformationSquare-BfcgpWfS.js";import"./Plus-_moDutbX.js";import"./ButtonGroup-8FlY1Cwo.js";import"./ButtonGroupDivider-S1TJ49hI.js";import"./ChevronUpDown-CSQScU1F.js";import"./ToolbarMenu-B2S6KR8f.js";import"./ToolbarSearch-D9AEf2SV.js";import"./useProfileLayout-D7t0fu4s.js";import"./HeartFill-CB8h8HYp.js";import"./Bell-DPobKO9V.js";import"./Bookmark-CG-Kwda9.js";import"./ClockDashed-CIvnbpDx.js";import"./globalMenu-Q1_qaUVP.js";import"./PersonCircle-Xllvx8LN.js";import"./Buildings2-CDULn_Bb.js";import"./InboxFill-D9gXF8Ek.js";import"./MenuGrid-Crk4G_LE.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-B9qnIp82.js";import"./Trash-BonSRoW6.js";import"./useLayout-Bs_T5gvW.js";import"./useLocale-DW5mFTtF.js";import"./useAccountMenu-CJUalA80.js";import"./header-D6M27Rsx.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-B53nXBGX.js";import"./CookieBanner-DECi8jzD.js";import"./Link-BGKAfp9n.js";import"./Banner-B3TcTBFI.js";import"./GlobalHeader-D4dcD8vZ.js";import"./GlobalAccountButton-BH5EtS0Y.js";import"./ChevronDown-Cet_AaC4.js";import"./Enter-lQoiSxNp.js";import"./GlobalMenuButton-Bl7SPHzk.js";import"./MenuHamburger-DFnq3bLm.js";import"./ChevronUp-BoBTzbmv.js";import"./AccountSelector-i-IWhdDw.js";import"./Switch-BiVQGpN3.js";import"./AccountMenu-Bfkzij9P.js";import"./GlobalMenu-D1GQCYWF.js";import"./Checkmark-C2fWu3cj.js";import"./ArrowUndo-DnR6aMQh.js";import"./Globe-C_890UU7.js";import"./BreadcrumbsLink-DwTn-0ym.js";import"./ArrowRight-DeOLXJ3g.js";import"./Footer-Zkjegxbc.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
