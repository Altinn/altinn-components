var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-BNOeOh78.js";import{u as c}from"./useActivityLogToolbar-CS8BwzpY.js";import{M as y,b as f,a as x}from"./ModalBody-D3JsUT3Y.js";import{A as d}from"./ActivityLogItem-x4TpNgla.js";import{T as A}from"./Toolbar-Ct1GeDiF.js";import{S as M}from"./Section-CbSifW_U.js";import{u as L}from"./useProfile-DPdOI1hp.js";import{L as C}from"./Layout-D-lzEV2z.js";import{P as k}from"./PageBase-xernk2D0.js";import{H as B}from"./Heading-BErIlZmX.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BPO6N3F-.js";import"./AvatarGroup-DNmjudL0.js";import"./Flex-CL8_e7DT.js";import"./TimelineSegment-s5DZXmyt.js";import"./TimelineBase-BF0EeTO9.js";import"./TimelineIcon-BHHFQ1Bj.js";import"./CircleFill-D31OyW4c.js";import"./Byline-C4Ce4C72.js";import"./Typography-BLs5c8nR.js";import"./useHighlightedText-CsaUQIH0.js";import"./Timeline-DKEL5NRg.js";import"./TimelineActivity-e_S93MDQ.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-B8Vf-kDw.js";import"./useIsDesktop-xfr2oU5D.js";import"./Dropdown-CZ81h98v.js";import"./SearchField-BEiaQISt.js";import"./MagnifyingGlass-B9ROce7O.js";import"./MenuListItem-Cff8NVPi.js";import"./MenuListDivider-D03-Eqs2.js";import"./MenuItem-DInoaT8d.js";import"./CheckboxUncheckedIcon-D-aCxmxL.js";import"./RadioUncheckedIcon-DHMxbvQQ.js";import"./ItemMedia-S1NQe1f5.js";import"./ItemLabel-B7pdxep6.js";import"./ItemControls-Dx3dH7IQ.js";import"./Badge-hfPD6Vnd.js";import"./Tooltip-BlAwg2U9.js";import"./ChevronRight-BCM_Z1ra.js";import"./FieldBase-BIsakKL-.js";import"./Field-CM0Dczib.js";import"./Label-CwC2S4wO.js";import"./Input-CSo2fHRf.js";import"./useMenu-Dl9kYrtG.js";import"./InformationSquare-Ca04FoCH.js";import"./Plus-pL7jnNEo.js";import"./ButtonGroup-D2gCAdmZ.js";import"./ButtonGroupDivider-BA8Y9QUh.js";import"./ChevronUpDown-HWLvja21.js";import"./ToolbarMenu-BVnWgOsr.js";import"./ToolbarSearch-DRqWOw0I.js";import"./useProfileLayout-Bn-su5RI.js";import"./HeartFill-BuyqF7N7.js";import"./Bell-tSxvv-DT.js";import"./Bookmark-iyvTLRn1.js";import"./ClockDashed-BwEwvzxz.js";import"./globalMenu-CJVtaHYf.js";import"./PersonCircle-D1N_Zkll.js";import"./Buildings2-CiElihRQ.js";import"./InboxFill-DdQzQf3V.js";import"./MenuGrid-BBaBRPnl.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CehpgkJt.js";import"./Trash-CHAUBo2s.js";import"./useLayout-UHkRtp7j.js";import"./useLocale-C3N3Z8dH.js";import"./useAccountMenu-DH_uDlvw.js";import"./header-DbU6MXHE.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CXMXoC49.js";import"./CookieBanner-fPIwNqD2.js";import"./Link-D_6DCMDk.js";import"./Banner-DrR_pL8Q.js";import"./GlobalHeader-1fBySME6.js";import"./GlobalAccountButton-CqK6BwCi.js";import"./ChevronDown-zL1wx2Nt.js";import"./Enter-C5WBQ_M6.js";import"./GlobalMenuButton-Cu7v_HvH.js";import"./MenuHamburger-Bnu-_vmX.js";import"./ChevronUp-CtUsy1Od.js";import"./AccountSelector-CdVywCMg.js";import"./Switch-cLwQQ6no.js";import"./AccountMenu-eguA7SrS.js";import"./GlobalMenu-DUcvY2Qi.js";import"./Checkmark-D9ri0wos.js";import"./ArrowUndo-BorxTMM7.js";import"./Globe-M8GEbKVB.js";import"./BreadcrumbsLink-DxLcUjYY.js";import"./ArrowRight-BuQErtRv.js";import"./Footer-DWg7o9Sj.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
