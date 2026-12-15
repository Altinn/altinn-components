var L=Object.defineProperty;var e=(t,i)=>L(t,"name",{value:i,configurable:!0});import{ab as u,a8 as o,c as y}from"./iframe-DqSyBMGT.js";import{u as c}from"./useActivityLogToolbar-CCwQyjhe.js";import{M as v,b as f,a as A}from"./ModalBody-A6qlA8Au.js";import{A as d}from"./ActivityLogItem-D1tu0Hg2.js";import{T as x}from"./Toolbar-DGc9u8lv.js";import{S as M}from"./Section-D6H9ew_u.js";import{u as j}from"./useProfile-BzeHbFyX.js";import{L as h}from"./Layout-BHnz5V94.js";import{P as C}from"./PageBase-CwQZLxnR.js";import{H as k}from"./Heading-HnyCx9kz.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DTTJ-Bd5.js";import"./AvatarGroup-DhAAxXsb.js";import"./Flex-CwAM5gie.js";import"./TimelineSegment-D5e8P1KN.js";import"./TimelineBase-D7Z8jSiY.js";import"./TimelineIcon-C8F_-On0.js";import"./CircleFill-RmUzBAJp.js";import"./Byline-fymSlODt.js";import"./Typography-DaLgICdB.js";import"./useHighlightedText-qSgGyv2z.js";import"./Timeline-OqRblPj6.js";import"./TimelineActivity-FsOpe3eM.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-B4F_QzsP.js";import"./useIsDesktop-BMxyWxNI.js";import"./Dropdown-CPhiQGv5.js";import"./SearchField-8f1qdIm9.js";import"./MagnifyingGlass-zOiRREI0.js";import"./MenuListItem-C6vACQvb.js";import"./MenuListDivider-D2yAu7uk.js";import"./MenuItem-XHu9ctfe.js";import"./CheckboxUncheckedIcon-AiB3BezT.js";import"./RadioUncheckedIcon-CeWM9V9x.js";import"./ItemMedia-BQvcgHPt.js";import"./ItemLabel-DoXNKUEy.js";import"./ItemControls-Eg0OR_Sx.js";import"./Badge-CIqwrVG2.js";import"./Tooltip-ClIXcbad.js";import"./ChevronRight-Duyu8k4p.js";import"./FieldBase-BtxgQ9_6.js";import"./Field-NEObCIEj.js";import"./Label-CVI4aP1N.js";import"./Input-BFZm6KaQ.js";import"./useMenu-CjqaLzf9.js";import"./InformationSquare-5YUyjLX7.js";import"./Plus-BQWcMV7y.js";import"./ButtonGroup-BndZKnha.js";import"./ButtonGroupDivider-suNUl72d.js";import"./ChevronUpDown-Dr3Gfakf.js";import"./ToolbarMenu-DHPkTx7m.js";import"./ToolbarSearch-Ui9RGiFa.js";import"./useProfileLayout-C6FjVNTF.js";import"./Heart-CE8_vc2z.js";import"./Bell-D2RHpPEx.js";import"./Bookmark-BEcA53AO.js";import"./ClockDashed-BN6X6bcX.js";import"./localeSwitcher-GJ6ktnM9.js";import"./InboxFill-MUJQDhtX.js";import"./PersonCircle-CA-PYSL0.js";import"./MenuGrid-CnGdyPn7.js";import"./Buildings2-DNLPm5Nf.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CnnZ5wCU.js";import"./Trash-DfUGjGp-.js";import"./useLayout-APhqKs8a.js";import"./useLocale-D1K1oa90.js";import"./useAccountMenu-BqLmS90A.js";import"./HeartFill-BzcPcgUL.js";import"./header-rP16c4N2.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-C3fcczia.js";import"./CookieBanner-DSQJ6lyf.js";import"./Link-BLOFE-xc.js";import"./Banner-CpmDzd58.js";import"./GlobalHeader-Df9VeAgG.js";import"./GlobalAccountButton-DKEnyFyS.js";import"./ChevronDown-D1-xfY59.js";import"./Enter-anYTlkkC.js";import"./GlobalMenuButton-CsCjWwUK.js";import"./MenuHamburger-UNCke96s.js";import"./ChevronUp-BtJ2hLSr.js";import"./AccountSelector-DdFWh_Hx.js";import"./Switch-BYlHTs9B.js";import"./AccountMenu-CSqaDBlb.js";import"./GlobalMenu-CSkp7Tyi.js";import"./Checkmark-CGMVfdrZ.js";import"./ArrowUndo-Aw8z-0pQ.js";import"./Globe-C7spGRQP.js";import"./BreadcrumbsLink-cY2brEbv.js";import"./ArrowRight-CI2nehi-.js";import"./Footer-CdVE7W2l.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},n=e(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),r=e(()=>{const{toolbar:t,items:i}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(x,{...t}),o.jsx(d,{items:i})]})},"Controlled"),a=e(()=>{const{layout:t}=j({pageId:"activity-log"});return o.jsx(h,{...t,children:o.jsxs(C,{children:[o.jsx(k,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(r,{})]})})},"ProfileActivityLog"),m=e(()=>{const{items:t}=c(),[i,l]=u.useState(!0),s=e(()=>{l(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>l(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:i,onClose:s,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:s}),o.jsx(A,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),p=e(()=>{const{toolbar:t,items:i}=c(),[l,s]=u.useState(!0),g=e(()=>{s(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:e(()=>s(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{"aria-label":"Aktivitetslogg for dialog",open:l,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(A,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(x,{...t})}),o.jsx(d,{items:i})]})]})]})},"ActivityLogModalAdvanced");n.__docgenInfo={description:"",methods:[],displayName:"Default"};r.__docgenInfo={description:"",methods:[],displayName:"Controlled"};a.__docgenInfo={description:"",methods:[],displayName:"ProfileActivityLog"};m.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModal"};p.__docgenInfo={description:"",methods:[],displayName:"ActivityLogModalAdvanced"};const yt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`() => {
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
