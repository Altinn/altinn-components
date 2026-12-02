var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-CegX3IH4.js";import{u as c}from"./useActivityLogToolbar-Dslrw_AS.js";import{M as v,b as x,a as f}from"./ModalBody-C4UjbUm6.js";import{A as d}from"./ActivityLogItem-CAvyokFO.js";import{T as A}from"./Toolbar-CHizlzpA.js";import{S as M}from"./Section-BaIFrA_2.js";import{u as L}from"./useProfile-BDwrhDNz.js";import{L as C}from"./Layout-mmG2b6uI.js";import{P as B}from"./PageBase-D8fkM203.js";import{H as h}from"./Heading-DbcoKLCF.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DvIRNtFD.js";import"./AvatarGroup-ZhbfQVbg.js";import"./Flex-BLK_vuJb.js";import"./TimelineSegment-DgRAYlol.js";import"./TimelineBase-7CgsyWkT.js";import"./TimelineIcon-DC4vWleu.js";import"./CircleFill-COabH2Um.js";import"./Byline-liRwvxvc.js";import"./Typography-BpdVjn0E.js";import"./useHighlightedText-BRn3Y6eP.js";import"./Timeline-zpZ6fskM.js";import"./TimelineActivity-Ds2cZlZw.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-Ce9h5tWo.js";import"./useIsDesktop-BXNj2FdF.js";import"./Dropdown-DbjmKNJD.js";import"./SearchField-CGTpYoG7.js";import"./MagnifyingGlass-CeWGLMlG.js";import"./MenuListItem-D3rQK4c8.js";import"./MenuListDivider-DkzBPXl7.js";import"./MenuItem-DxBPJwsW.js";import"./CheckboxUncheckedIcon-16h6_YeW.js";import"./RadioUncheckedIcon-DnE1Xp4L.js";import"./ItemMedia-CA0v0FES.js";import"./ItemLabel-Bm3N4pYZ.js";import"./ItemControls-qHfMuIc9.js";import"./Badge-BIDIVw4c.js";import"./Tooltip-BSOZPoWY.js";import"./ChevronRight-DBwq3XHL.js";import"./FieldBase-Ckblxxg8.js";import"./Field-isH0pNvY.js";import"./Label-Dd74I3m8.js";import"./Input-CY8QbEGH.js";import"./useMenu-CWGyHl6t.js";import"./InformationSquare-Dh_YsVEb.js";import"./Plus-l8mOxnXD.js";import"./ButtonGroup-CuHIy8Aq.js";import"./ButtonGroupDivider-DeSpPSxU.js";import"./ChevronUpDown-DPIZqo4Z.js";import"./ToolbarMenu-C4hJLw8m.js";import"./ToolbarSearch-CyD-kP7I.js";import"./useProfileLayout-A7VFvrcT.js";import"./HeartFill-wALSwjoU.js";import"./Bell-CyD4qqiA.js";import"./Bookmark-BpbD95X2.js";import"./ClockDashed-DA6kdPUQ.js";import"./localeSwitcher-BSTkbeVh.js";import"./InboxFill-BGhQn-_D.js";import"./PersonGroup-BX887kaU.js";import"./MenuGrid-RyM3ZUbY.js";import"./Buildings2-emiLpB8-.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DdbCRe3c.js";import"./Trash-DUUyaNjQ.js";import"./useLayout-Cuj3M4z-.js";import"./useLocale-YLrmJqdH.js";import"./useAccountMenu-CmZujVfx.js";import"./header-DlZ28oIi.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-DnxHooHi.js";import"./CookieBanner-D0tM_S6L.js";import"./Link-J4n3G0j7.js";import"./Banner-B8oFO3ZZ.js";import"./GlobalHeader-GFUvAl6z.js";import"./GlobalAccountButton-RyZkn9JP.js";import"./ChevronDown-BIZ_R_15.js";import"./Enter-BjhOw7Na.js";import"./GlobalMenuButton-jOf6mbEe.js";import"./MenuHamburger-FwLzAiJk.js";import"./ChevronUp-BOl-4Zsf.js";import"./AccountSelector-Cj8E6ScZ.js";import"./Switch-BM3HbWBQ.js";import"./AccountMenu-DQPUgdyq.js";import"./GlobalMenu-D9bSP-M1.js";import"./Checkmark-nMdzUVld.js";import"./ArrowUndo-CFuM19Sy.js";import"./Globe-Bu8bVqE-.js";import"./BreadcrumbsLink-BRWmlzfx.js";import"./ArrowRight-5LRaS-Jh.js";import"./Footer-CVUBFJEb.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
