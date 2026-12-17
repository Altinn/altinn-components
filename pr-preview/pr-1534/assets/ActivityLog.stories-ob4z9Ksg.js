var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-CAAaziJe.js";import{u as c}from"./useActivityLogToolbar-xMjKJ-Ch.js";import{M as v,b as f,a as A}from"./ModalBody-Sv0HOMoR.js";import{A as d}from"./ActivityLogItem-CvuiljPD.js";import{T as x}from"./Toolbar-Co7gCwuO.js";import{S as M}from"./Section-ChOBpPNu.js";import{u as j}from"./useProfile-DKeu3_nj.js";import{L as h}from"./Layout-C5BDw6fu.js";import{P as C}from"./PageBase-hVf-Ouq5.js";import{H as k}from"./Heading-B6yUICpu.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DcxqhCqt.js";import"./AvatarGroup-B4M1xFOS.js";import"./Flex-D3V8aRtO.js";import"./TimelineSegment-BMazTkie.js";import"./TimelineBase-C8ZWkbt1.js";import"./TimelineIcon-5H9hwG5O.js";import"./CircleFill-C2nIgMAI.js";import"./Byline-DEVGhC9c.js";import"./Typography-LRbnna7P.js";import"./useHighlightedText-D_pgxdaO.js";import"./Timeline-BqhQUCAf.js";import"./TimelineActivity-CQkSZVl2.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-hnRK2Z9i.js";import"./useIsDesktop-D3SRciC_.js";import"./Dropdown-czOnSJbd.js";import"./SearchField-DvcktV41.js";import"./MagnifyingGlass-xW4qx__m.js";import"./MenuListItem-BpPaYnXa.js";import"./MenuListDivider-BvNs-fgq.js";import"./MenuItem-DcmANMN0.js";import"./CheckboxUncheckedIcon-BQUgemmo.js";import"./RadioUncheckedIcon-ZVOQGOJ9.js";import"./ItemMedia-BHQcFyS6.js";import"./ItemLabel-CgK4yhQs.js";import"./ItemControls-CxL0FHMI.js";import"./Badge-CgkfBtxH.js";import"./Tooltip-BodCEiSC.js";import"./ChevronRight-BD6CsJFs.js";import"./FieldBase-Df3ldyKe.js";import"./Field-BYw4vKO6.js";import"./Label-Bt85vxI4.js";import"./Input-dwLRjzZg.js";import"./useMenu-Bub3arbl.js";import"./InformationSquare-8hDusxul.js";import"./Plus-Dzx8gj6F.js";import"./ButtonGroup-D1JW3iB3.js";import"./ButtonGroupDivider-BbRoEitj.js";import"./ChevronUpDown-BDHbFg9l.js";import"./ToolbarMenu-Cx_OElAF.js";import"./ToolbarSearch-CQJOUG9Y.js";import"./useProfileLayout-CH0Z-v8J.js";import"./Heart-DyJ-z-cp.js";import"./Bell-Bejwj_Ta.js";import"./Bookmark-CfpliSFm.js";import"./ClockDashed-DCDVpFk_.js";import"./localeSwitcher-Whmz-jjL.js";import"./InboxFill-D0gZEM4V.js";import"./PersonCircle-hPibDKd4.js";import"./MenuGrid-D6kKs8jb.js";import"./Buildings2-BOVRtpYe.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CglQomeG.js";import"./Trash-CHNCdqQ-.js";import"./useLayout-Ddg1NDoU.js";import"./useLocale-CWnSlaJX.js";import"./useAccountMenu-CJX740DT.js";import"./HeartFill-C2KC06N2.js";import"./header-BZYXKiB2.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-bR3-xAdf.js";import"./CookieBanner-B7GPINYT.js";import"./Link-C-vu4GDn.js";import"./Banner-DUgrpfJH.js";import"./GlobalHeader-BOsRcUnH.js";import"./GlobalAccountButton-CQdOkbxI.js";import"./ChevronDown-CsEChLqM.js";import"./Enter-BZAbbfEW.js";import"./GlobalMenuButton-BOkINF4U.js";import"./MenuHamburger-mLXbQ_bp.js";import"./ChevronUp-DldFxaOh.js";import"./AccountSelector-B22c5nvX.js";import"./Switch-CZNWt5sq.js";import"./AccountMenu-CG_byMOq.js";import"./GlobalMenu-DuFrjGqD.js";import"./Checkmark-SKjaRZnH.js";import"./ArrowUndo-BkhdMw09.js";import"./Globe-DjqACdl9.js";import"./BreadcrumbsLink-CT9G7-iu.js";import"./ArrowRight-CuTyGej0.js";import"./Footer-Dn59xdv4.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
