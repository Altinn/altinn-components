var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-BTWir5IU.js";import{u as c}from"./useActivityLogToolbar-_5xEf1qn.js";import{M as v,b as f,a as A}from"./ModalBody-D8bV1IlC.js";import{A as d}from"./ActivityLogItem-DZYr56vT.js";import{T as x}from"./Toolbar-CmP3AM-F.js";import{S as M}from"./Section-JigtI2pL.js";import{u as j}from"./useProfile-CG2wFJan.js";import{L as h}from"./Layout-BOUA2QbT.js";import{P as C}from"./PageBase-3DdxAMAV.js";import{H as k}from"./Heading-BYAitL4A.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DPg1SabW.js";import"./AvatarGroup-DwNjxdz3.js";import"./Flex-BGE8J0yZ.js";import"./TimelineSegment-DKOg5wg9.js";import"./TimelineBase-DhqETQIO.js";import"./TimelineIcon-BoDlY93g.js";import"./CircleFill-xfsr1mfl.js";import"./Byline-DGUEAqzh.js";import"./Typography-D5YFZi7K.js";import"./useHighlightedText-Di8H32Nj.js";import"./Timeline-BSfXtvr9.js";import"./TimelineActivity-BvXQmz8y.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-bxLcQX5h.js";import"./useIsDesktop-BZbe81hB.js";import"./Dropdown-C51b3wBN.js";import"./SearchField-C11ztSZT.js";import"./MagnifyingGlass-CQYHff5R.js";import"./MenuListItem-05w-OoJX.js";import"./MenuListDivider-DCf5Fx7c.js";import"./MenuItem-BDG3wSDi.js";import"./CheckboxUncheckedIcon-B52L1R46.js";import"./RadioUncheckedIcon-BtuCqLJr.js";import"./ItemMedia-tzO42QIl.js";import"./ItemLabel-CVFqvSsq.js";import"./ItemControls-3BsU5SL9.js";import"./Badge-z0xijDXB.js";import"./Tooltip-iMNIGniE.js";import"./ChevronRight-BTJafNW-.js";import"./FieldBase-tYeUXriI.js";import"./Field-BMnR9MT2.js";import"./Label-D_unGAQg.js";import"./Input-BrzBtY8k.js";import"./useMenu-bhKsPFib.js";import"./InformationSquare-D48Mi6zu.js";import"./Plus-CTQl04OC.js";import"./ButtonGroup-BL1QDkQZ.js";import"./ButtonGroupDivider-BzcRSCs6.js";import"./ChevronUpDown-BnLGel-K.js";import"./ToolbarMenu-Dz1r0P1W.js";import"./ToolbarSearch-BlohF_sW.js";import"./useProfileLayout-Tb5gkWyG.js";import"./Heart-AXvBFDAN.js";import"./Bell-DCU8vCTk.js";import"./Bookmark-B3PXIp0Q.js";import"./ClockDashed-BDeOGgRZ.js";import"./localeSwitcher-gMWgNTMW.js";import"./InboxFill-Bo_X_JHg.js";import"./PersonCircle-Dnkzs0yo.js";import"./MenuGrid-Ces2mNTA.js";import"./Buildings2-B76HL8z7.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DCyUcnBO.js";import"./Trash-BGCgGCNc.js";import"./useLayout-1amIf46t.js";import"./useLocale-C9Fj_TjC.js";import"./useAccountMenu-Dy4qZsap.js";import"./HeartFill-BXHoBiBz.js";import"./header-B0tb1ZEq.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CQgypkjl.js";import"./CookieBanner-FNmgn8Ob.js";import"./Link-CJawrxqk.js";import"./Banner-DkmC0vno.js";import"./GlobalHeader-BroizwB5.js";import"./GlobalAccountButton-DqyeV0Qc.js";import"./ChevronDown-DnhCE_5V.js";import"./Enter-DRkDv4rG.js";import"./GlobalMenuButton-Cr6-wn4v.js";import"./MenuHamburger-DWICWmJH.js";import"./ChevronUp-DHcNaLQA.js";import"./AccountSelector-CoLhhAOq.js";import"./Switch-Cd_pYlOO.js";import"./AccountMenu-BD-ifgF_.js";import"./GlobalMenu-C9td7Gd7.js";import"./Checkmark-D4eVuuxE.js";import"./ArrowUndo-DVhlwO9l.js";import"./Globe-Dd61XiML.js";import"./BreadcrumbsLink-BIAkziKj.js";import"./ArrowRight-DTAjPZo7.js";import"./Footer-DJPCONYE.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
