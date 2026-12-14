var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-BzTadBdq.js";import{u as c}from"./useActivityLogToolbar-D-aYubJS.js";import{M as v,b as f,a as A}from"./ModalBody-CkNsrklp.js";import{A as d}from"./ActivityLogItem-CMIbNXfl.js";import{T as x}from"./Toolbar-1g94Brma.js";import{S as M}from"./Section-DakZot5m.js";import{u as j}from"./useProfile-DpbKaSO5.js";import{L as h}from"./Layout-D9SI13wA.js";import{P as C}from"./PageBase-CbU31YQ3.js";import{H as k}from"./Heading-BITdvUGz.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-B1bjREnU.js";import"./AvatarGroup-Cvx3p0Il.js";import"./Flex-B7J249iH.js";import"./TimelineSegment-ANiwWvSC.js";import"./TimelineBase-D9qcSlDm.js";import"./TimelineIcon-iFyUo_PK.js";import"./CircleFill-DpexVPgk.js";import"./Byline-e8EKdB-x.js";import"./Typography-BuGsEQwU.js";import"./useHighlightedText-BLLPlp4i.js";import"./Timeline-C3YdZ0Ep.js";import"./TimelineActivity-C5py71HL.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-D3OpFsVF.js";import"./useIsDesktop-Deb3ax5o.js";import"./Dropdown-DHRmFiqW.js";import"./SearchField-nWw5PXzq.js";import"./MagnifyingGlass-C0b0fYnc.js";import"./MenuListItem-S9Ob5Z_V.js";import"./MenuListDivider-Ctffnw_r.js";import"./MenuItem-Dok3SMMS.js";import"./CheckboxUncheckedIcon-CaZ75IHu.js";import"./RadioUncheckedIcon-D2az9edA.js";import"./ItemMedia-KpN8XAMp.js";import"./ItemLabel-BUzchRbU.js";import"./ItemControls-DBUVt_su.js";import"./Badge-CcmRIB2k.js";import"./Tooltip-BZdShAYi.js";import"./ChevronRight-CX1ZbGgp.js";import"./FieldBase-BESwz8DA.js";import"./Field-BdhKfOzO.js";import"./Label-JBktm_6N.js";import"./Input-BEaeByHB.js";import"./useMenu-BEgBWHZn.js";import"./InformationSquare-BkO1UQvQ.js";import"./Plus-CeEIA42K.js";import"./ButtonGroup-FoJ9ZU9J.js";import"./ButtonGroupDivider-DcV6WXeQ.js";import"./ChevronUpDown-B7MDAN0T.js";import"./ToolbarMenu-BMdfUpWH.js";import"./ToolbarSearch-BhQIxkdI.js";import"./useProfileLayout-BzhIgqTf.js";import"./Heart-P-ahVE2s.js";import"./Bell-UK_DaHxU.js";import"./Bookmark-Do37yB6F.js";import"./ClockDashed-DDiTluts.js";import"./localeSwitcher-DNAc7RbJ.js";import"./InboxFill-BbKu7Z3F.js";import"./PersonCircle-BL8PKgmc.js";import"./MenuGrid-5BnBDgi7.js";import"./Buildings2-BDJ97IiU.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BNQmnO5o.js";import"./Trash-BLOrMhGD.js";import"./useLayout-DyNqcbTw.js";import"./useLocale-HzZ4QX19.js";import"./useAccountMenu-Z9ZdHd-O.js";import"./HeartFill-DffLMbwG.js";import"./header-gYIdWjsD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-C2CsQ6tS.js";import"./CookieBanner-CEl3UjYQ.js";import"./Link-C8clj52M.js";import"./Banner-DE9_q0G2.js";import"./GlobalHeader-B7rvIb94.js";import"./GlobalAccountButton-BQ3gFY0c.js";import"./ChevronDown-CQTTc4jo.js";import"./Enter-Df_H0HF6.js";import"./GlobalMenuButton-BEmfUxo2.js";import"./MenuHamburger-BV_fX_de.js";import"./ChevronUp--cSDqQKb.js";import"./AccountSelector-CuYFG4UD.js";import"./Switch-Ce1CAQ3n.js";import"./AccountMenu-DEURSQ1V.js";import"./GlobalMenu-C81RBog4.js";import"./Checkmark-BWELYfU0.js";import"./ArrowUndo-bmpp6L-2.js";import"./Globe-BrW_Xr8C.js";import"./BreadcrumbsLink-C_Uj9OXr.js";import"./ArrowRight-DMS12S8a.js";import"./Footer-BmmkeVO9.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
