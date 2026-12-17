var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-NUgjkEfS.js";import{u as c}from"./useActivityLogToolbar-BMyxkEfZ.js";import{M as v,b as f,a as A}from"./ModalBody-CLsYMzVF.js";import{A as d}from"./ActivityLogItem-DJkeaKKe.js";import{T as x}from"./Toolbar-CGpBgpkP.js";import{S as M}from"./Section-BHP2dbef.js";import{u as j}from"./useProfile-ClJihjsy.js";import{L as h}from"./Layout-Dxh3XkP8.js";import{P as C}from"./PageBase-BYmpm4Uu.js";import{H as k}from"./Heading-d3RSuiX9.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-C8SwabH6.js";import"./AvatarGroup-hrZLGGEc.js";import"./Flex-DqLYSz6W.js";import"./TimelineSegment-CwVgIe5V.js";import"./TimelineBase-D_u1ephy.js";import"./TimelineIcon-5kHBgYlh.js";import"./CircleFill-DDPWwBVK.js";import"./Byline-DOZG_Iq4.js";import"./Typography-CSSXHaNh.js";import"./useHighlightedText-ByNGSwkh.js";import"./Timeline-CtXW4_Bx.js";import"./TimelineActivity-CrXGGU_q.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-CBBPGkCB.js";import"./useIsDesktop-MlK0qqo3.js";import"./Dropdown-BJTSejfG.js";import"./SearchField-N1D3Iu2r.js";import"./MagnifyingGlass-BC4jF4Uc.js";import"./MenuListItem-DpiwruIN.js";import"./MenuListDivider-DZl0tQTO.js";import"./MenuItem-DrCtN3b1.js";import"./CheckboxUncheckedIcon-DmFbE4M3.js";import"./RadioUncheckedIcon-D58afQv-.js";import"./ItemMedia-Bgabe5ON.js";import"./ItemLabel-WgSgMnLb.js";import"./ItemControls-B8MrLqtS.js";import"./Badge-DW7koyh7.js";import"./Tooltip-bKI3Umme.js";import"./ChevronRight-Cg1PahcP.js";import"./FieldBase-CzMX2mGZ.js";import"./Field-D7-sn36u.js";import"./Label-BJkq0EFz.js";import"./Input-Cg0dN_Xx.js";import"./useMenu-C7mSJ7lv.js";import"./InformationSquare-BCQfDW--.js";import"./Plus-BYzZVr1U.js";import"./ButtonGroup-BfDfW5XL.js";import"./ButtonGroupDivider-IseHpXSa.js";import"./ChevronUpDown-DBQzMJqp.js";import"./ToolbarMenu-BTI3gZW7.js";import"./ToolbarSearch-DCV6rRwy.js";import"./useProfileLayout-DXAezqJB.js";import"./Heart-CaJSd1aV.js";import"./Bell-Bo_TnSUq.js";import"./Bookmark-BtuCAKcH.js";import"./ClockDashed-D6tnqDWs.js";import"./localeSwitcher-BchSFRwE.js";import"./InboxFill--qUFturv.js";import"./PersonCircle-BhMFsPyQ.js";import"./MenuGrid-D_dz7j0g.js";import"./Buildings2-DJouzgi2.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-BQT9-s8T.js";import"./Trash-BldQHMtN.js";import"./useLayout-D7Tt1jIJ.js";import"./useLocale-JlLX36gl.js";import"./useAccountMenu-CFgyV6gC.js";import"./HeartFill-DJU-Qvdg.js";import"./header-CeyVrWSz.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-D02Q7Ka3.js";import"./CookieBanner-DBcBFyDF.js";import"./Link-Bez7RvHQ.js";import"./Banner-BjoKuOPt.js";import"./GlobalHeader-DZ4YznHp.js";import"./GlobalAccountButton-Z-LtGK_J.js";import"./ChevronDown-CEg4yjmw.js";import"./Enter-CokcuBsr.js";import"./GlobalMenuButton-DOzbOno2.js";import"./MenuHamburger-BC5k5otd.js";import"./ChevronUp-Dn08ugOT.js";import"./AccountSelector-Bq-1IGBV.js";import"./Switch-BlgXKCG5.js";import"./AccountMenu-D0X8Bh1G.js";import"./GlobalMenu-yquoLmux.js";import"./Checkmark-Cy4k1I6v.js";import"./ArrowUndo-CqLv9w3I.js";import"./Globe-DyIrMOeX.js";import"./BreadcrumbsLink-BXfUheq_.js";import"./ArrowRight-BnaPkrv3.js";import"./Footer-Cy_CtihW.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
