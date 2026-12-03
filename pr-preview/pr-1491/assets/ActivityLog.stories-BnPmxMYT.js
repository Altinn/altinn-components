var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-Djj7nMx7.js";import{u as c}from"./useActivityLogToolbar-Bi9pcLE9.js";import{M as v,b as x,a as f}from"./ModalBody-CXSdSM6I.js";import{A as d}from"./ActivityLogItem-DIonLY_v.js";import{T as A}from"./Toolbar-Df3V2mdq.js";import{S as M}from"./Section-BaowqQPy.js";import{u as L}from"./useProfile-CDOP72So.js";import{L as C}from"./Layout-3tBHZbk8.js";import{P as B}from"./PageBase-Bpfp1hMm.js";import{H as h}from"./Heading-BqR6wBtk.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-CHE3z6tU.js";import"./AvatarGroup-Kr_9EF3d.js";import"./Flex-DiQzZ4Y_.js";import"./TimelineSegment-CNgZQKdw.js";import"./TimelineBase-BmVK-V19.js";import"./TimelineIcon-DjDxkc1i.js";import"./CircleFill-BGPydjIc.js";import"./Byline-CeNsT2Rr.js";import"./Typography-bbezlo5e.js";import"./useHighlightedText-C5bx2wc4.js";import"./Timeline-B4rdwyFU.js";import"./TimelineActivity-DSh80iUA.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-Dzd-QCvW.js";import"./useIsDesktop-CkOHN_Or.js";import"./Dropdown-UMHy3Yb4.js";import"./SearchField-y34helrw.js";import"./MagnifyingGlass-bpT7swm4.js";import"./MenuListItem-C3NjqRYA.js";import"./MenuListDivider-ByMudUDz.js";import"./MenuItem-D0NJuERd.js";import"./CheckboxUncheckedIcon-QU-pW8bZ.js";import"./RadioUncheckedIcon-B-jBTO-Q.js";import"./ItemMedia-CjlqZw8f.js";import"./ItemLabel-BQ5U9KFr.js";import"./ItemControls-BBwmii7W.js";import"./Badge-F8vg1oHu.js";import"./Tooltip-BrOTrN7O.js";import"./ChevronRight-cpcT8Hoz.js";import"./FieldBase-uHUJds5A.js";import"./Field-CP0FcgzQ.js";import"./Label-C5BDyr1L.js";import"./Input-C_cWayf2.js";import"./useMenu-NpRCfHXE.js";import"./InformationSquare-Cp7IwSG-.js";import"./Plus-q8BAm1Kd.js";import"./ButtonGroup-CXWjcima.js";import"./ButtonGroupDivider-C3FoaNg1.js";import"./ChevronUpDown-BWbFz0PS.js";import"./ToolbarMenu-D8mSaX7a.js";import"./ToolbarSearch-Dx0qpPiN.js";import"./useProfileLayout-D97frKP4.js";import"./HeartFill-Kg5LaKZs.js";import"./Bell-CjCR1JSf.js";import"./Bookmark-BNQoAJeo.js";import"./ClockDashed-BFPEXeBn.js";import"./localeSwitcher-BLNOVTxQ.js";import"./InboxFill-wvLN1sV5.js";import"./PersonGroup-CZ0WX5rz.js";import"./MenuGrid-9MgrhlJT.js";import"./Buildings2-B533ZcJG.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CFd5tXxy.js";import"./Trash-Cktme3E3.js";import"./useLayout-D34jvG5e.js";import"./useLocale-CI3xJsLW.js";import"./useAccountMenu-9D_8N-YO.js";import"./header-Ckf0m8MA.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-Q7dU03h4.js";import"./CookieBanner-Dt70ZQ3x.js";import"./Link-BkClupVK.js";import"./Banner-Czw7cbmA.js";import"./GlobalHeader-BWwgiY_1.js";import"./GlobalAccountButton-vixjyMXW.js";import"./ChevronDown-NFD35AUZ.js";import"./Enter-CMmHQpsb.js";import"./GlobalMenuButton-BZcvXQRt.js";import"./MenuHamburger-CFeauwWw.js";import"./ChevronUp-tStyo-Bw.js";import"./AccountSelector-C2cuQNNO.js";import"./Switch-PlpCJdrV.js";import"./AccountMenu-U72NZuD4.js";import"./GlobalMenu-DqgcdvIy.js";import"./Checkmark-XhjCJJZT.js";import"./ArrowUndo-CEhMigQe.js";import"./Globe-DrlTzLfy.js";import"./BreadcrumbsLink-CqKXNNr-.js";import"./ArrowRight-Du6LQQqF.js";import"./Footer-DZ5wSGb3.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  return <ActivityLog items={items} />;
}`,...a.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  return <Section spacing={6}>
      <Toolbar {...toolbar} />
      <ActivityLog items={items} />
    </Section>;
}`,...s.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`() => {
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
}`,...m.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  const [open, setOpen] = useState<boolean>(true);
  const onClose = () => {
    setOpen(false);
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open Modal</Button>
      <ModalBase open={open} onClose={onClose} variant="content">
        <ModalHeader title="Aktivitetslogg for dialog" onClose={onClose} />
        <ModalBody>
          <ActivityLog items={items} />
        </ModalBody>
      </ModalBase>
    </>;
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`() => {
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
      <ModalBase open={open} onClose={onClose} variant="content">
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,gt as __namedExportsOrder,ut as default};
