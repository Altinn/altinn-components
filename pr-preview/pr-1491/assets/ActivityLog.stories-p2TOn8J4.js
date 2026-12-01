var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-gBb7SvVZ.js";import{u as c}from"./useActivityLogToolbar-4EvKNLIs.js";import{M as v,b as x,a as f}from"./ModalBody-7fCWGKHx.js";import{A as d}from"./ActivityLogItem-DUaUnRn0.js";import{T as A}from"./Toolbar-DEF9rYCb.js";import{S as M}from"./Section-3lGM3SJh.js";import{u as L}from"./useProfile-CIpV-G0_.js";import{L as C}from"./Layout-CYd9qTIt.js";import{P as B}from"./PageBase-SsXR66lv.js";import{H as h}from"./Heading-CfeHhzT8.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DVZOBGWt.js";import"./AvatarGroup-BcBZegHS.js";import"./Flex-KeFZ3m2G.js";import"./TimelineSegment-lV8uwRG9.js";import"./TimelineBase-CXyJhPg1.js";import"./TimelineIcon-DSn0q3D8.js";import"./CircleFill-CTu0EZ83.js";import"./Byline-cvLpJMvl.js";import"./Typography-B6OxEua6.js";import"./useHighlightedText-DVjhMGgU.js";import"./Timeline-DcUSRWYY.js";import"./TimelineActivity-Dhz5VsG0.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CWCxiMYh.js";import"./useIsDesktop-C0DuHpd2.js";import"./Dropdown-NvlEZ_2n.js";import"./SearchField-1aQcExU6.js";import"./MagnifyingGlass-B4hoj0if.js";import"./MenuListItem-2DKjYMLC.js";import"./MenuListDivider-Dk2dgDOr.js";import"./MenuItem-DgPQbBHK.js";import"./CheckboxUncheckedIcon-Chd0qL4I.js";import"./RadioUncheckedIcon-BoMxDrIb.js";import"./ItemMedia-cuVCZBQu.js";import"./ItemLabel-rX6TMdca.js";import"./ItemControls-CxBwRPmj.js";import"./Badge-BD5MkZEJ.js";import"./Tooltip-DU6waSLX.js";import"./ChevronRight-DBjTZtqt.js";import"./FieldBase-DH0e8zYg.js";import"./Field-Cir2Hjex.js";import"./Label-C14Hyjf1.js";import"./Input-Bi6jbGKN.js";import"./useMenu-CyKiI9VU.js";import"./InformationSquare-BaYI_bPo.js";import"./Plus-CZ6jhnDu.js";import"./ButtonGroup-BhaIxi3x.js";import"./ButtonGroupDivider-DTKOO0El.js";import"./ChevronUpDown-JAbAXrXt.js";import"./ToolbarMenu-C5RA5QYv.js";import"./ToolbarSearch-BKpIgLeL.js";import"./useProfileLayout-IzHdF7sd.js";import"./HeartFill-BHbZjDK8.js";import"./Bell-D9qrkS7o.js";import"./Bookmark-BmDum9Vf.js";import"./ClockDashed-D7Q_kP1j.js";import"./localeSwitcher-CPOLw1Pe.js";import"./InboxFill-CKog4CWt.js";import"./PersonGroup-9Lf4Gtah.js";import"./MenuGrid-eXFw3XMr.js";import"./Buildings2-BmZ1f6YN.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-Bf0F_KQi.js";import"./Trash-DxTpDjEn.js";import"./useLayout-CzrY0CTT.js";import"./useLocale-C7WnHKkP.js";import"./useAccountMenu-C82_JwhJ.js";import"./header-oHn2lyWS.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-1Zgtb6K3.js";import"./CookieBanner-BTvlFwKf.js";import"./Link-BCuj4Ug2.js";import"./Banner-OMunViy8.js";import"./GlobalHeader-Bx-phkY6.js";import"./GlobalAccountButton-Ds2epvWn.js";import"./ChevronDown-QK6vfRyn.js";import"./Enter-DmkzDZov.js";import"./GlobalMenuButton-CkEOwGaX.js";import"./MenuHamburger-CuC25vCH.js";import"./ChevronUp-7sJYnfVX.js";import"./AccountSelector-BHW2Pzmj.js";import"./Switch-CEF1wAqA.js";import"./AccountMenu-DLTeBm_C.js";import"./GlobalMenu-DBrgQdy6.js";import"./Checkmark-BjcpOpRd.js";import"./ArrowUndo-DvgaaQwF.js";import"./Globe-CReHKETE.js";import"./BreadcrumbsLink-AYbfNG8n.js";import"./ArrowRight-XzJ4z0tL.js";import"./Footer-BivAgHa3.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
