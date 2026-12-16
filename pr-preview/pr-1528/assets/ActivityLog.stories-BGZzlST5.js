var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-CcLz7zh4.js";import{u as c}from"./useActivityLogToolbar-Br4gmriP.js";import{M as v,b as f,a as A}from"./ModalBody-Bpb_TWyS.js";import{A as d}from"./ActivityLogItem-Br-eJ4x5.js";import{T as x}from"./Toolbar-D0Rdh6ej.js";import{S as M}from"./Section-Dyso8U06.js";import{u as j}from"./useProfile-CHh1QDYd.js";import{L as h}from"./Layout-CHqz9Hzr.js";import{P as C}from"./PageBase-CWRegqgi.js";import{H as k}from"./Heading-W20scA0X.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./Flex-BuxRmiXb.js";import"./TimelineSegment-wcPd7SK2.js";import"./TimelineBase-DXFbFJLl.js";import"./TimelineIcon-C2Lhbdzi.js";import"./CircleFill-BK777G9H.js";import"./Byline-BwQ4Qubi.js";import"./Typography-Bt_mcOPF.js";import"./useHighlightedText-BkpfoeSv.js";import"./Timeline-Jcw0_3xJ.js";import"./TimelineActivity-DCNnrzvK.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-Ct9H3C70.js";import"./useIsDesktop-BB1HbD6K.js";import"./Dropdown-CP7Z2Akm.js";import"./SearchField-Rhah3bzo.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./ItemLabel-BfoOP4Wy.js";import"./ItemControls-CHXKCUxj.js";import"./Badge-GoIxUXVX.js";import"./Tooltip-DoemaGlC.js";import"./ChevronRight-DpwNIDq0.js";import"./FieldBase-CogQoM8T.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./Input-Bwdn0dDJ.js";import"./useMenu-DothR7_q.js";import"./InformationSquare-iA2jjxTV.js";import"./Plus--NHeYPAE.js";import"./ButtonGroup-DdVyUcjf.js";import"./ButtonGroupDivider-CztJ2oiD.js";import"./ChevronUpDown-tXtR22Dv.js";import"./ToolbarMenu-bLYmFtc6.js";import"./ToolbarSearch-BZgf6TLY.js";import"./useProfileLayout-Bk42-K_E.js";import"./Heart-ChIoYvab.js";import"./Bell-CepmnPNJ.js";import"./Bookmark-BDPWaECS.js";import"./ClockDashed-B4Y5VwZo.js";import"./localeSwitcher-BClqpPa7.js";import"./InboxFill-BxR9Ta_9.js";import"./PersonCircle-d9EWeaE5.js";import"./MenuGrid-BXurrtYY.js";import"./Buildings2-DmE7-vx-.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-pmCba61_.js";import"./Trash-C90xfYAi.js";import"./useLayout-CuSt2rka.js";import"./useLocale-Davyw_06.js";import"./useAccountMenu-hQvYp_2N.js";import"./HeartFill-CbteVT6p.js";import"./header-CCYxrt41.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-kIxWskKC.js";import"./CookieBanner-DtjTsLRB.js";import"./Link-CdKhc0QR.js";import"./Banner-Cslw5ZgE.js";import"./GlobalHeader-jexk61F9.js";import"./GlobalAccountButton-Sh2BYyI5.js";import"./ChevronDown-DZBxhdh_.js";import"./Enter-DqI01K-O.js";import"./GlobalMenuButton-Brgza-ZK.js";import"./MenuHamburger-hwGsHZdl.js";import"./ChevronUp-BEMfF444.js";import"./AccountSelector-D3jK4oZ8.js";import"./Switch-BsgTWQDo.js";import"./AccountMenu-B-MO6dNP.js";import"./GlobalMenu-CfGFcnaP.js";import"./Checkmark-BkUDC7gA.js";import"./ArrowUndo-iMXLf2NH.js";import"./Globe-BvjebhSf.js";import"./BreadcrumbsLink-BtnqlRUg.js";import"./ArrowRight-hcKWtfZA.js";import"./Footer-B_WKB2lT.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
