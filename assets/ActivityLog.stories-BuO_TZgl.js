var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-k5EFpjK1.js";import{u as c}from"./useActivityLogToolbar-CakK6Cg_.js";import{M as v,b as f,a as A}from"./ModalBody-Co9YMSte.js";import{A as d}from"./ActivityLogItem-DNGpQzQS.js";import{T as x}from"./Toolbar-B9nJ_Zax.js";import{S as M}from"./Section-DuHFHZ3h.js";import{u as j}from"./useProfile-BIjvZ8uG.js";import{L as h}from"./Layout-ByacNGrG.js";import{P as C}from"./PageBase-gXffCpJd.js";import{H as k}from"./Heading-jZpdfNY8.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DKaGLKir.js";import"./AvatarGroup-C1Fyem9_.js";import"./Flex-B27rCANn.js";import"./TimelineSegment-MLohYTX8.js";import"./TimelineBase-DDI9bq8Y.js";import"./TimelineIcon-je_BT_Na.js";import"./CircleFill-CceUqMci.js";import"./Byline-Cav7b1Y6.js";import"./Typography-BaJrv4Pd.js";import"./useHighlightedText-BFCAckf1.js";import"./Timeline-37gHCmmu.js";import"./TimelineActivity-6bk7Al3B.js";import"./commonTexts-BUARaScG.js";import"./useIsDesktop-CWGo5r5H.js";import"./useDropdownMenuController-Bn5MR7oH.js";import"./Dropdown-J0FGP4XU.js";import"./SearchField-8REXsHxa.js";import"./MagnifyingGlass-0aqtlrvP.js";import"./MenuListItem-BJlQ8eDm.js";import"./MenuListDivider-Di250V8h.js";import"./MenuItem-CuzxwhsI.js";import"./CheckboxUncheckedIcon-HRIgWtsd.js";import"./RadioUncheckedIcon-CATV5ZnJ.js";import"./ItemMedia-Cwj4zDK5.js";import"./ItemLabel-Bm1mqieS.js";import"./ItemControls-BJ0dn1B5.js";import"./Badge-DilXyUO9.js";import"./Tooltip-hAUsN-Z5.js";import"./ChevronRight-BfESjAU-.js";import"./FieldBase-CE36pDHc.js";import"./Field-DeC8Naf-.js";import"./Label-CmmrZ1z_.js";import"./Input-Vc4fSVYy.js";import"./useMenu-vNw-nrFK.js";import"./InformationSquare-4KOtyGJv.js";import"./Plus-ATCYMnCm.js";import"./ButtonGroup-AE_2UI7_.js";import"./ButtonGroupDivider-DTxUjFxm.js";import"./ChevronUpDown-idG6d0vb.js";import"./ToolbarMenu-CWX41zX8.js";import"./ToolbarSearch-CA9qxcVZ.js";import"./useProfileLayout-9CPS8y0u.js";import"./Heart-DtKuCbq1.js";import"./Bell-CcZlMEEw.js";import"./Bookmark-C73hGvce.js";import"./ClockDashed-wkjmgHop.js";import"./localeSwitcher-BAJH5Qlj.js";import"./InboxFill-CAUO9YST.js";import"./PersonCircle-KOioSFjI.js";import"./MenuGrid-D9YkpP-6.js";import"./Buildings2-CmW7B6rx.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CVVP8urp.js";import"./Trash-BelMXk3u.js";import"./useLayout-Bq7Ln-SJ.js";import"./useLocale-DmezaXyx.js";import"./useAccountMenu-B0ApxJV2.js";import"./HeartFill-CDjAQTqs.js";import"./header-Ba7G3VBF.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BOEQsfZx.js";import"./CookieBanner-DPHLPEa3.js";import"./Link-CHHPw_cs.js";import"./Banner-9GOCoee_.js";import"./GlobalHeader-DH939C0b.js";import"./GlobalAccountButton-D156KhwW.js";import"./ChevronDown-DsXWHUeF.js";import"./Enter-By5l5mWX.js";import"./GlobalMenuButton-Bi_OCvmi.js";import"./MenuHamburger-C4rcicuH.js";import"./ChevronUp-LGrxZgFV.js";import"./AccountSelector-B6-ESARw.js";import"./Switch-L2yhxao-.js";import"./AccountMenu-64LmvIIW.js";import"./GlobalMenu-BzYj5Y9G.js";import"./Checkmark-R5ILSOzo.js";import"./ArrowUndo-BTRfyz-p.js";import"./Globe-B9_KZf2r.js";import"./BreadcrumbsLink-OsLqGnZG.js";import"./ArrowRight-CCq5JtW2.js";import"./Footer-DQPteu4N.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
