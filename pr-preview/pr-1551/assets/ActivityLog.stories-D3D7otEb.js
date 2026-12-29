var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-JXjuslO6.js";import{u as c}from"./useActivityLogToolbar-B4XNWtfe.js";import{M as v,b as f,a as A}from"./ModalBody-G2QScI-h.js";import{A as d}from"./ActivityLogItem-BF7mGK9d.js";import{T as x}from"./Toolbar-DSm4Fn7s.js";import{S as M}from"./Section-BhxivztD.js";import{u as j}from"./useProfile-DadJ0UZH.js";import{L as h}from"./Layout-Bmg6fpul.js";import{P as C}from"./PageBase-CsBmP37r.js";import{H as k}from"./Heading-D3a_4i8V.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-C9p6tSQ6.js";import"./AvatarGroup-FW6nVCDc.js";import"./Flex-C37N_O5k.js";import"./TimelineSegment-BYypDhXk.js";import"./TimelineBase-i-6ndlAn.js";import"./TimelineIcon-B-Xn_9a6.js";import"./CircleFill-BFEqX41W.js";import"./Byline-DM2DNZlU.js";import"./Typography-JGGV451W.js";import"./useHighlightedText-D6WNaydW.js";import"./Timeline-CrorfI8C.js";import"./TimelineActivity-Qej-bMG9.js";import"./commonTexts-BUARaScG.js";import"./useIsDesktop-Bce6JmOo.js";import"./useDropdownMenuController-BcmrWzF7.js";import"./Dropdown-DR668DZI.js";import"./SearchField-Xq5gtN97.js";import"./MagnifyingGlass-DBle2dXn.js";import"./MenuListItem-DA7uA8Ss.js";import"./MenuListDivider-V3rUubFg.js";import"./MenuItem-DKGeMo2I.js";import"./CheckboxUncheckedIcon-B5VU4pxW.js";import"./RadioUncheckedIcon-CcE5aUYM.js";import"./ItemMedia-DEvg5-Jn.js";import"./ItemLabel-9kK1hOeM.js";import"./ItemControls-DqFrv48F.js";import"./Badge-NuUoPkqU.js";import"./Tooltip-BgIsr9PA.js";import"./ChevronRight-DoLJ3KTI.js";import"./FieldBase-B5Q1vyIU.js";import"./Field-BDczon56.js";import"./Label-D-P0z4oY.js";import"./Input-DeNiUCHa.js";import"./useMenu-BMMDuDj9.js";import"./InformationSquare-D2dqly8P.js";import"./Plus-ClLCNCPE.js";import"./ButtonGroup-C94HiW8A.js";import"./ButtonGroupDivider-BbRE0oQU.js";import"./ChevronUpDown-C2HbbWsx.js";import"./ToolbarMenu-CZat_Dve.js";import"./ToolbarSearch-CcT8w_8D.js";import"./useProfileLayout-B_5MmYqu.js";import"./Heart-DROBoUpm.js";import"./Bell-CZSXRtEg.js";import"./Bookmark-D7_BBsvq.js";import"./ClockDashed-7syg_ZLi.js";import"./localeSwitcher-a7zKiJcG.js";import"./InboxFill-bMjWcETc.js";import"./PersonCircle-BcmGvCP5.js";import"./MenuGrid-ICqAEk_7.js";import"./Buildings2-0YKYX0im.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-P4L_HFFX.js";import"./Trash-DXHPdOqO.js";import"./useLayout-k-7hmzBp.js";import"./useLocale-DGDmbnq0.js";import"./useAccountMenu-CFP7Z2FD.js";import"./HeartFill-LcDeCpYq.js";import"./header-ChDB730D.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BA29U24H.js";import"./CookieBanner-DmxxukDb.js";import"./Link-DTCxgTyo.js";import"./Banner-CVh88kW1.js";import"./GlobalHeader-BS0sEb8S.js";import"./GlobalAccountButton-BkiOLyV3.js";import"./ChevronDown-uEuwFtvR.js";import"./Enter-DBpeFFLe.js";import"./GlobalMenuButton-156kzifm.js";import"./MenuHamburger-CvW5YFXG.js";import"./ChevronUp-CKJ6CasO.js";import"./AccountSelector-BGE2rRfg.js";import"./Switch-CuEPR-Qw.js";import"./AccountMenu-ynuETer9.js";import"./GlobalMenu-BqFY_5BU.js";import"./Checkmark-pxF418J8.js";import"./ArrowUndo-CfO72vUg.js";import"./Globe-BoW0p9EU.js";import"./BreadcrumbsLink-Cp6DS22e.js";import"./ArrowRight-CjSakjNN.js";import"./Footer-BpYQGrID.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
