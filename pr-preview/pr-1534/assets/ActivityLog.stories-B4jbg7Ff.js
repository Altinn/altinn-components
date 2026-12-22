var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-BxCoyIs_.js";import{u as c}from"./useActivityLogToolbar-DUX4Cr_C.js";import{M as v,b as f,a as A}from"./ModalBody-C06MeJQQ.js";import{A as d}from"./ActivityLogItem-Cikq2OOg.js";import{T as x}from"./Toolbar-DC0jnzZu.js";import{S as M}from"./Section-DQdsCZWC.js";import{u as j}from"./useProfile-WxKOZtCi.js";import{L as h}from"./Layout-BuExO0OH.js";import{P as C}from"./PageBase-GYjvKAav.js";import{H as k}from"./Heading-DfmWh6wM.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-B9LY_EYt.js";import"./AvatarGroup-DGXCFp-b.js";import"./Flex-B5PwQ_Hx.js";import"./TimelineSegment-C8aasTFL.js";import"./TimelineBase-D-RgoOWr.js";import"./TimelineIcon-Cf1IHCgD.js";import"./CircleFill-D0Tq_bW-.js";import"./Byline-ChShR44s.js";import"./Typography-Bj0Txfqu.js";import"./useHighlightedText-Qh0BUsG-.js";import"./Timeline-Bqb-j1q7.js";import"./TimelineActivity-DOluLwy5.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CKoWE0OF.js";import"./useIsDesktop-BFkgQPbY.js";import"./Dropdown-CryxYq4e.js";import"./SearchField-Ds2uNgy9.js";import"./MagnifyingGlass-2-Zrn1Q1.js";import"./MenuListItem-CC3SIzxm.js";import"./MenuListDivider-DtyMISI_.js";import"./MenuItem-BbWwZaBH.js";import"./CheckboxUncheckedIcon-CjuPy8PH.js";import"./RadioUncheckedIcon-BqtOxfQS.js";import"./ItemMedia-CKSKVAgQ.js";import"./ItemLabel-BitCzs0t.js";import"./ItemControls-CaDfuafy.js";import"./Badge-CO6Ai-nU.js";import"./Tooltip-CpzW5bfS.js";import"./ChevronRight-wZzul9rX.js";import"./FieldBase-C0bAuMr5.js";import"./Field-Cwjek9b9.js";import"./Label-BqAjkkMF.js";import"./Input-DA5jXNk5.js";import"./useMenu-CLc_5E8k.js";import"./InformationSquare-C8OVTauH.js";import"./Plus-Cn2wM7b-.js";import"./ButtonGroup-CJoG3ITf.js";import"./ButtonGroupDivider-B8QMdP5o.js";import"./ChevronUpDown-Bs4OQRf7.js";import"./ToolbarMenu-CHSzZctR.js";import"./ToolbarSearch-CG1DtDLL.js";import"./useProfileLayout-yx07YNQR.js";import"./Heart-DM_h43ac.js";import"./Bell-Zmq5I3M_.js";import"./Bookmark-CXw1G0Ry.js";import"./ClockDashed-rF2lrQBN.js";import"./localeSwitcher-BcckrO6W.js";import"./InboxFill-CRKSViMP.js";import"./PersonCircle-CkqS9zv1.js";import"./MenuGrid-DcFg-CP6.js";import"./Buildings2-DmoAmu3Z.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DH5dOZ4A.js";import"./Trash-DUyzJppA.js";import"./useLayout-h84q_Y3l.js";import"./useLocale-BLO0LNUJ.js";import"./useAccountMenu-BTTfrQzo.js";import"./HeartFill-B1YgOM0Y.js";import"./header-CbQ0glNv.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-PCQdnC6g.js";import"./CookieBanner-Ibir6Cxa.js";import"./Link-ByEJxg2t.js";import"./Banner-BWxTuGDU.js";import"./GlobalHeader-D2Aav4uy.js";import"./GlobalAccountButton-FW4aZUi1.js";import"./ChevronDown-DQl_8smq.js";import"./Enter-CASVeBNk.js";import"./GlobalMenuButton-HXOjNvL0.js";import"./MenuHamburger-B4krsPFd.js";import"./ChevronUp-CZOlLW5l.js";import"./AccountSelector-CsiAjCiv.js";import"./Switch-DQg2_oCy.js";import"./AccountMenu-1eQP7J-B.js";import"./GlobalMenu-CK36loR-.js";import"./Checkmark-DrP3FXiG.js";import"./ArrowUndo-DPyhDz3z.js";import"./Globe-uMvCflxN.js";import"./BreadcrumbsLink-BVLM7fqu.js";import"./ArrowRight-D1ZtNrLx.js";import"./Footer-BRBy-8tD.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
