var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-CXSTY4GO.js";import{u as c}from"./useActivityLogToolbar-DIrGKMAy.js";import{M as v,b as f,a as A}from"./ModalBody-Bzhgt0oD.js";import{A as d}from"./ActivityLogItem-DBQAn7mG.js";import{T as x}from"./Toolbar-eRhxWnLl.js";import{S as M}from"./Section-UjCOGCi1.js";import{u as j}from"./useProfile-BZg4bOuD.js";import{L as h}from"./Layout-B3TxpLo4.js";import{P as C}from"./PageBase-DzXmY1ns.js";import{H as k}from"./Heading-J3v0ddBB.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BsPasXAg.js";import"./AvatarGroup-BHUPgvzn.js";import"./Flex-SE6cyl0R.js";import"./TimelineSegment-C8EkfgFn.js";import"./TimelineBase-BlKz5UAm.js";import"./TimelineIcon-ChXEsLok.js";import"./CircleFill-LIH4O9Xm.js";import"./Byline-CscJKl1N.js";import"./Typography-Domm4JoP.js";import"./useHighlightedText-DnEQ-6Xk.js";import"./Timeline-BwAW68Ak.js";import"./TimelineActivity-HDMTMizf.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-BUYTvkVM.js";import"./useIsDesktop-BwH1CXJ2.js";import"./Dropdown-Df5PcAFj.js";import"./SearchField-Bo-Fkifi.js";import"./MagnifyingGlass-FpbBNwO-.js";import"./MenuListItem-EMPSJ93W.js";import"./MenuListDivider-BTI4_pAi.js";import"./MenuItem-C-i-Xj0n.js";import"./CheckboxUncheckedIcon-J2Ngmh_Z.js";import"./RadioUncheckedIcon-o_FUBgxZ.js";import"./ItemMedia-DZQpd6Zi.js";import"./ItemLabel-DBXSYi53.js";import"./ItemControls-C-u8W0D8.js";import"./Badge-BUHgBHff.js";import"./Tooltip-jIhXyOsp.js";import"./ChevronRight-DNV60ifM.js";import"./FieldBase-CVemBh0X.js";import"./Field-CSEXIIXk.js";import"./Label-Dm5t9MNB.js";import"./Input-D70xpeYy.js";import"./useMenu-BQEAYqG9.js";import"./InformationSquare-B0wuiw1o.js";import"./Plus-CI68wbPt.js";import"./ButtonGroup-D5c3OPgb.js";import"./ButtonGroupDivider-vNNU_t8R.js";import"./ChevronUpDown-DTbyP_oO.js";import"./ToolbarMenu-Bq2Cl9l9.js";import"./ToolbarSearch-CQVPaFSD.js";import"./useProfileLayout-D1fldf6b.js";import"./Heart-F2uQBcc_.js";import"./Bell-BncMgsOR.js";import"./Bookmark-DX-54YbO.js";import"./ClockDashed-CzUDmXmP.js";import"./localeSwitcher-C7Wf7_LH.js";import"./InboxFill-CPaJ9qpe.js";import"./PersonCircle-4oWarHjN.js";import"./MenuGrid-DY52ug9g.js";import"./Buildings2-CREFkXGd.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DYnTIrWq.js";import"./Trash-_xrySjAw.js";import"./useLayout-E8rpb0gd.js";import"./useLocale-B-p8JSOh.js";import"./useAccountMenu-C7eEr2p9.js";import"./HeartFill-DaKoBgft.js";import"./header-31Y1ut2Z.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BwjX9ErZ.js";import"./CookieBanner-CS2_oBBV.js";import"./Link-BkNjH6la.js";import"./Banner-4JTZNeIQ.js";import"./GlobalHeader-DSEx4zm3.js";import"./GlobalAccountButton-CR14bE4a.js";import"./ChevronDown-D_S8fS_S.js";import"./Enter-DLB5JLwj.js";import"./GlobalMenuButton-ZbPlhmE_.js";import"./MenuHamburger-dRP6MpHb.js";import"./ChevronUp-DzEnaFut.js";import"./AccountSelector-DkcKlGlm.js";import"./Switch-BSHkAB2m.js";import"./AccountMenu-7AbQZNL2.js";import"./GlobalMenu-CCkJZNKj.js";import"./Checkmark-CVQRgDtH.js";import"./ArrowUndo-D2T0lI2W.js";import"./Globe-Dz230vgs.js";import"./BreadcrumbsLink-D1GHIbBA.js";import"./ArrowRight-Cw1amM8g.js";import"./Footer-Dgg87wnt.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
