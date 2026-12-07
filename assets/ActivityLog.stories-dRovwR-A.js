var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-ECh6I65M.js";import{u as c}from"./useActivityLogToolbar-CEMceU42.js";import{M as y,b as f,a as x}from"./ModalBody-BrMstPzf.js";import{A as d}from"./ActivityLogItem-DJdg7OF8.js";import{T as A}from"./Toolbar-Bs8qHEpR.js";import{S as M}from"./Section-CwZw6SXP.js";import{u as L}from"./useProfile-CZmxNha2.js";import{L as C}from"./Layout-B32pxloS.js";import{P as k}from"./PageBase-Dc9C8fuW.js";import{H as B}from"./Heading-lWNBrLrt.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./Flex-Bi05-Rf6.js";import"./TimelineSegment-BgLiw7qe.js";import"./TimelineBase-BvfY41Of.js";import"./TimelineIcon-CaHbQ0SO.js";import"./CircleFill-DtN2ZHe0.js";import"./Byline-DFCZ3dzp.js";import"./Typography-B5fIEvsu.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./Timeline-BRukWmcz.js";import"./TimelineActivity-zLD_9hKK.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-8zO2mhaY.js";import"./useIsDesktop-C0ADKRyu.js";import"./Dropdown-BisUZhJB.js";import"./SearchField-qwcJV716.js";import"./MagnifyingGlass-Cb-jR0gY.js";import"./MenuListItem-Bvt3xHGD.js";import"./MenuListDivider-Ds28Qy3C.js";import"./MenuItem-CKTrW2Xp.js";import"./CheckboxUncheckedIcon-l7DBa43o.js";import"./RadioUncheckedIcon-kDxYPAps.js";import"./ItemMedia-5BF0NOYS.js";import"./ItemLabel-B6_-4FO9.js";import"./ItemControls-CFTXq8QA.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ChevronRight-CJJwH2do.js";import"./FieldBase-B5WtmU8r.js";import"./Field-C7eCcFzP.js";import"./Label-B5mqGHVC.js";import"./Input-DOv10o5l.js";import"./useMenu-C6fE-NuO.js";import"./InformationSquare-x_Jk96M-.js";import"./Plus-k1MPPpWE.js";import"./ButtonGroup-kSBwwl0f.js";import"./ButtonGroupDivider-ULWliXEb.js";import"./ChevronUpDown-BJNC6hdp.js";import"./ToolbarMenu-CP4ejPLq.js";import"./ToolbarSearch-DTYfvaCD.js";import"./useProfileLayout-DyBDOTLO.js";import"./HeartFill-Cq4B7ucR.js";import"./Bell-DYTP1GV1.js";import"./Bookmark-CIcB3RxV.js";import"./ClockDashed-C8Fh6mMt.js";import"./localeSwitcher-BKCFPkxQ.js";import"./InboxFill-Dnh1NSKH.js";import"./PersonGroup-DCCNsqLC.js";import"./MenuGrid-DAngnliv.js";import"./Buildings2-BajXO9B_.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D9nrJusy.js";import"./Trash-CqiiQaqC.js";import"./useLayout-BQQKqftf.js";import"./useLocale-CSMDYHqS.js";import"./useAccountMenu-DEFVOgrp.js";import"./header-DUTZQqHo.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BPHuCWQt.js";import"./CookieBanner-Cp-_dQId.js";import"./Link-v7aVlIGm.js";import"./Banner-CCt6FRoH.js";import"./GlobalHeader-CNtLQl3v.js";import"./GlobalAccountButton-BD87ubt0.js";import"./ChevronDown-XO8U9x7M.js";import"./Enter-Bfw42iaB.js";import"./GlobalMenuButton-DTMooA0e.js";import"./MenuHamburger-eJcBkGmU.js";import"./ChevronUp-DQmK1GAk.js";import"./AccountSelector-DooWmuGS.js";import"./Switch-n60vmCfG.js";import"./AccountMenu-CE12UGWe.js";import"./GlobalMenu-D4kzLcrJ.js";import"./Checkmark-Db2eR7N5.js";import"./ArrowUndo-BVO1NfPB.js";import"./Globe-LXXpkIQE.js";import"./BreadcrumbsLink-BuNXWVtu.js";import"./ArrowRight-B-juwkjh.js";import"./Footer-CQkICZbm.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
