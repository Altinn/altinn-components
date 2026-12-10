var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-CI2DOTSa.js";import{u as c}from"./useActivityLogToolbar-BYzUsBru.js";import{M as y,b as f,a as x}from"./ModalBody-DS9Al5Hk.js";import{A as d}from"./ActivityLogItem-BIjllgu8.js";import{T as A}from"./Toolbar-BQzx2O4q.js";import{S as M}from"./Section-CpYS8ejN.js";import{u as L}from"./useProfile-Bc3sRpmy.js";import{L as C}from"./Layout-CH88nXsf.js";import{P as k}from"./PageBase-BQiP_d6g.js";import{H as B}from"./Heading-DXdw1r5U.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-B--3hL2w.js";import"./AvatarGroup-BKhrKcm9.js";import"./Flex-BfAY-K5l.js";import"./TimelineSegment-CoZVFsPp.js";import"./TimelineBase-Co-xAOyq.js";import"./TimelineIcon-BZbN8CDp.js";import"./CircleFill-B4AQBkka.js";import"./Byline-ni5e_acl.js";import"./Typography-BxEcaSQX.js";import"./useHighlightedText-CbfmAxv-.js";import"./Timeline-DNT2gISt.js";import"./TimelineActivity-DVI1wUBx.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-pag6B5uI.js";import"./useIsDesktop-B40ZOq6X.js";import"./Dropdown-C6x-ubRs.js";import"./SearchField-CZYdsxKt.js";import"./MagnifyingGlass-mWsCKvsr.js";import"./MenuListItem-DgKzHAJH.js";import"./MenuListDivider-B3qO0ECa.js";import"./MenuItem-oMkkpdVp.js";import"./CheckboxUncheckedIcon-J0MA2C9M.js";import"./RadioUncheckedIcon-DIRzNXB8.js";import"./ItemMedia-B08rTNFu.js";import"./ItemLabel-arNhUSiZ.js";import"./ItemControls-BiSDPHZj.js";import"./Badge-BvcYdZHl.js";import"./Tooltip-Bz9zpbxy.js";import"./ChevronRight-CKWuyEpl.js";import"./FieldBase-BcO4aKFU.js";import"./Field-VaLL_i6f.js";import"./Label-BzVDMx1f.js";import"./Input-DwENvugx.js";import"./useMenu-xK80mrvP.js";import"./InformationSquare-CY9vkcRG.js";import"./Plus-C7d3LPMj.js";import"./ButtonGroup-DTpNS14N.js";import"./ButtonGroupDivider-CwX7DA8M.js";import"./ChevronUpDown-DA_Dynxo.js";import"./ToolbarMenu-Z-zAs27B.js";import"./ToolbarSearch-odXp29dF.js";import"./useProfileLayout-DppbkcTb.js";import"./Heart-BnX8gaQF.js";import"./Bell-FIxAzRxw.js";import"./Bookmark-C9ZEoZX0.js";import"./ClockDashed-CCNlbBax.js";import"./localeSwitcher-BuKkEbKR.js";import"./InboxFill-Bv3Ehd0t.js";import"./PersonCircle-CIpMcfov.js";import"./MenuGrid-Ct8bITzx.js";import"./Buildings2-MvQ1ytvR.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DN2drLrw.js";import"./Trash-pjsrf1QL.js";import"./useLayout-BCWgvTmx.js";import"./useLocale-BWCHns6G.js";import"./useAccountMenu-DAeUYy4_.js";import"./HeartFill-CI-n76Qq.js";import"./header-Bg6eH_jR.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-CwQfF_81.js";import"./CookieBanner-fbdxX8Iv.js";import"./Link-DE89xyYK.js";import"./Banner-CPQ7qH0-.js";import"./GlobalHeader-BZpqVwd2.js";import"./GlobalAccountButton-DR5hK5Vx.js";import"./ChevronDown-Dr9FGYtM.js";import"./Enter-U3oN2-x1.js";import"./GlobalMenuButton-BHh7zwd2.js";import"./MenuHamburger-ri3hvlWR.js";import"./ChevronUp-BofmL045.js";import"./AccountSelector-CKp0uuy5.js";import"./Switch-CSBvC306.js";import"./AccountMenu-93B4R70s.js";import"./GlobalMenu-DqH9vvsm.js";import"./Checkmark-DFtoIveK.js";import"./ArrowUndo-DBtzu1YP.js";import"./Globe-xo2CVnfx.js";import"./BreadcrumbsLink-zDYNWqrL.js";import"./ArrowRight-CfJlE1mE.js";import"./Footer-H6pg2qHz.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),vt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
      <ModalBase aria-label="Aktivitetslogg for dialog" open={open} onClose={onClose} variant="content">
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,vt as __namedExportsOrder,ut as default};
