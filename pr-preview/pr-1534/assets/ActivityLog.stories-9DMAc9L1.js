var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-5yZXLsCU.js";import{u as c}from"./useActivityLogToolbar-DLLi1XZp.js";import{M as v,b as f,a as A}from"./ModalBody-C80FUd2g.js";import{A as d}from"./ActivityLogItem-EpANVX5a.js";import{T as x}from"./Toolbar-B3NuzCRx.js";import{S as M}from"./Section-BymQuMuL.js";import{u as j}from"./useProfile-Crl2w1OR.js";import{L as h}from"./Layout-C2zQIU5i.js";import{P as C}from"./PageBase-C0gIJXd_.js";import{H as k}from"./Heading-Dn2N-Adq.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-NMm3MqV9.js";import"./AvatarGroup-CQjVLjEX.js";import"./Flex-BeCcJi57.js";import"./TimelineSegment-SaOZ-XUc.js";import"./TimelineBase-DQh34Iy3.js";import"./TimelineIcon-DxE7QzlP.js";import"./CircleFill-D05qPP_O.js";import"./Byline-D0NZ0Y2u.js";import"./Typography-biBoiuDU.js";import"./useHighlightedText-B44OQ3yR.js";import"./Timeline-BeoxUsuB.js";import"./TimelineActivity-D0FssEq_.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-DIwAbigr.js";import"./useIsDesktop-DXEW7t5u.js";import"./Dropdown-CQacEozE.js";import"./SearchField-vNKW2N4-.js";import"./MagnifyingGlass-C1X3QZ4I.js";import"./MenuListItem-I9czK1bA.js";import"./MenuListDivider-rsWtrxQK.js";import"./MenuItem-C6shhSTl.js";import"./CheckboxUncheckedIcon-CVXZl9zj.js";import"./RadioUncheckedIcon-D8tTBzt1.js";import"./ItemMedia-Cdo595oZ.js";import"./ItemLabel-BiPW6C0I.js";import"./ItemControls-CKgypSVU.js";import"./Badge-DEzNzXo_.js";import"./Tooltip-gglAaqp1.js";import"./ChevronRight-C4lcAH7c.js";import"./FieldBase-CZgeNdkP.js";import"./Field-BCofbOvq.js";import"./Label-C__9-rRv.js";import"./Input-DbnvT-KQ.js";import"./useMenu-HAaFAGy9.js";import"./InformationSquare-ZM1GPCpz.js";import"./Plus-BUSdf2kE.js";import"./ButtonGroup-C7zQTMQe.js";import"./ButtonGroupDivider-JTXkeUTQ.js";import"./ChevronUpDown-DakZx1ER.js";import"./ToolbarMenu-CSIiY8oc.js";import"./ToolbarSearch-CMzTuuXP.js";import"./useProfileLayout-Ck4t0wCO.js";import"./Heart-Di3JBQZ2.js";import"./Bell-CFZyfK1S.js";import"./Bookmark-DJt3OTDL.js";import"./ClockDashed-DmoJbrTD.js";import"./localeSwitcher-CW3j5K58.js";import"./InboxFill-DC01zKRR.js";import"./PersonCircle-C-UPAEeg.js";import"./MenuGrid-BtwtKtb5.js";import"./Buildings2-Ds79e1Yp.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DIKYk-aR.js";import"./Trash-BAS-m6nX.js";import"./useLayout-PY9H6x7p.js";import"./useLocale-CBm6L_js.js";import"./useAccountMenu-DLcOizfs.js";import"./HeartFill-BGVm6nPY.js";import"./header-BZTY_2Yi.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-6UBy1k1-.js";import"./CookieBanner-B_OLS9eu.js";import"./Link-3ERpVWit.js";import"./Banner-D_-TeF6b.js";import"./GlobalHeader-DJ-ksCm-.js";import"./GlobalAccountButton-DdCUVm03.js";import"./ChevronDown-DLvSej3E.js";import"./Enter-CxNBryhB.js";import"./GlobalMenuButton-CslaQ3xV.js";import"./MenuHamburger-LpaQuImc.js";import"./ChevronUp-DNwqi_Ah.js";import"./AccountSelector-C6zqopw5.js";import"./Switch-DMJhoRiZ.js";import"./AccountMenu--tVeAyDX.js";import"./GlobalMenu-CvF61Zly.js";import"./Checkmark-libKK391.js";import"./ArrowUndo-DCzsEqM4.js";import"./Globe-DOVgU20j.js";import"./BreadcrumbsLink-TfU7q6gv.js";import"./ArrowRight-CI6lo24a.js";import"./Footer-DNzoID66.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  return <ActivityLog items={items} />;
}`,...n.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  return <Section spacing={6}>
      <Toolbar {...toolbar} />
      <ActivityLog items={items} />
    </Section>;
}`,...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
}`,...a.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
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
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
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
}`,...p.parameters?.docs?.source}}};export{m as ActivityLogModal,p as ActivityLogModalAdvanced,r as Controlled,n as Default,a as ProfileActivityLog,yt as __namedExportsOrder,ut as default};
