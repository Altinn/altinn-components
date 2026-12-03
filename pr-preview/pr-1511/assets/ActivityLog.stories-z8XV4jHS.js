var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-C0g3yyJY.js";import{u as c}from"./useActivityLogToolbar-C-19Zi5q.js";import{M as v,b as x,a as f}from"./ModalBody-9SXvUCEb.js";import{A as d}from"./ActivityLogItem-BVeKjB14.js";import{T as A}from"./Toolbar-DTmE5xzz.js";import{S as M}from"./Section-8MYidCvG.js";import{u as L}from"./useProfile-CoumMjhh.js";import{L as C}from"./Layout-DvOrl3YF.js";import{P as B}from"./PageBase-BMWSnSo-.js";import{H as h}from"./Heading-EmJHD7KZ.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BZj6OKCf.js";import"./AvatarGroup-CQRpyszK.js";import"./Flex-4fr_bvzq.js";import"./TimelineSegment-B-hhaNMv.js";import"./TimelineBase-BOlMqpR-.js";import"./TimelineIcon-C0XUMWqg.js";import"./CircleFill-nX-Rn7lq.js";import"./Byline-BjrKRZcz.js";import"./Typography-CRCUaZsp.js";import"./useHighlightedText-DmV_LBN0.js";import"./Timeline-BBhv-V8J.js";import"./TimelineActivity-C3HweDEL.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CTLc2ApI.js";import"./useIsDesktop-indukYTH.js";import"./Dropdown-CZPNtmfq.js";import"./SearchField-C1H6kYAq.js";import"./MagnifyingGlass-CznzZg91.js";import"./MenuListItem-DMIJgrAb.js";import"./MenuListDivider-xz8nhWVl.js";import"./MenuItem-DWCLT24n.js";import"./CheckboxUncheckedIcon-CFMrPv7l.js";import"./RadioUncheckedIcon-DLJrNRsI.js";import"./ItemMedia-y-JI1NF9.js";import"./ItemLabel-ClCtqWpm.js";import"./ItemControls-Cy_VZib6.js";import"./Badge-t2XuBl6-.js";import"./Tooltip-BdLfWnHT.js";import"./ChevronRight-C5zDYvyu.js";import"./FieldBase-DkPK7AH-.js";import"./Field-D3WaWWNI.js";import"./Label-CsI_ug-H.js";import"./Input-B-hdicoe.js";import"./useMenu-JEcjqG4d.js";import"./InformationSquare-D6bptfw_.js";import"./Plus-p0qkybVb.js";import"./ButtonGroup-BRnOBqHX.js";import"./ButtonGroupDivider-m301HKaM.js";import"./ChevronUpDown-CUnMxfdN.js";import"./ToolbarMenu-C4bSBAWH.js";import"./ToolbarSearch-DEpJwgWc.js";import"./useProfileLayout-ByB0FYly.js";import"./HeartFill-CDomjiER.js";import"./Bell-AfeYIfsL.js";import"./Bookmark-tAM6gocq.js";import"./ClockDashed-Du5Fs4pQ.js";import"./globalMenu-Bkcly1w9.js";import"./PersonCircle-Ce-0A8MJ.js";import"./Buildings2-BAeTM7ex.js";import"./InboxFill-BBuYHThB.js";import"./MenuGrid-BGEFYftv.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BOn5OZvx.js";import"./Trash--TM542JE.js";import"./useLayout-B6zvb939.js";import"./useLocale-CK7KH67-.js";import"./useAccountMenu-BJ_dP1gH.js";import"./header-O0Hp1LR-.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BJj-41cR.js";import"./CookieBanner-D2sEmC8A.js";import"./Link-B_gpUf3J.js";import"./Banner-BtZurhDH.js";import"./GlobalHeader-Cmq-_rJG.js";import"./GlobalAccountButton-i-7h_1IT.js";import"./ChevronDown-CfHysUkm.js";import"./Enter-DPKo7E9J.js";import"./GlobalMenuButton-CfOQb8NS.js";import"./MenuHamburger-Qo_Qcf1W.js";import"./ChevronUp-phTNh0VM.js";import"./AccountSelector-Ch3DY-OH.js";import"./Switch-riAAWKpM.js";import"./AccountMenu-C2xBjoHK.js";import"./GlobalMenu-BlDmBp0r.js";import"./Checkmark-BrBcdidS.js";import"./ArrowUndo-BGvWqM_h.js";import"./Globe-BHuAinYk.js";import"./BreadcrumbsLink-Dh79TffF.js";import"./ArrowRight-CtQGU4Rw.js";import"./Footer-Exagqiqb.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
