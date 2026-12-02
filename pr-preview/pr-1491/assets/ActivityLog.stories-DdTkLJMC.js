var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as g,a7 as o,c as y}from"./iframe-C66-Y8Qg.js";import{u as c}from"./useActivityLogToolbar-B2NZemWP.js";import{M as v,b as x,a as f}from"./ModalBody-4wi78v0A.js";import{A as d}from"./ActivityLogItem-B1JRtfT6.js";import{T as A}from"./Toolbar-DbO5r9Ed.js";import{S as M}from"./Section-DQtnOhol.js";import{u as L}from"./useProfile-wnY3onLw.js";import{L as C}from"./Layout-BJPpjFX4.js";import{P as B}from"./PageBase-BJa_AIt4.js";import{H as h}from"./Heading-CyI0sZPN.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./Flex-BV_SHGZz.js";import"./TimelineSegment-D6w97Q4z.js";import"./TimelineBase-CVGbRZjx.js";import"./TimelineIcon-CHUTKXzH.js";import"./CircleFill-DZoErx69.js";import"./Byline-DJyPa3Ng.js";import"./Typography-akkBnW_9.js";import"./useHighlightedText-BeWjtLO_.js";import"./Timeline-JlsMqUUa.js";import"./TimelineActivity-CZjFZRmV.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-Cf51fQBZ.js";import"./useIsDesktop-DlFlwnlx.js";import"./Dropdown-BZtOx1v6.js";import"./SearchField-RoXeZFTG.js";import"./MagnifyingGlass-CWRulK8y.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemMedia-DT_lYFGx.js";import"./ItemLabel-Cj1-Ixfo.js";import"./ItemControls-B5N4adFd.js";import"./Badge-CuQqBuVW.js";import"./Tooltip-DXxx8lTP.js";import"./ChevronRight-BBpk_NGO.js";import"./FieldBase-CXIeCdir.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./Input-CZ4-SwEF.js";import"./useMenu-2AeoDgYq.js";import"./InformationSquare-DCt3N9jY.js";import"./Plus-BYDV72kR.js";import"./ButtonGroup-ulJy_jBz.js";import"./ButtonGroupDivider-BYvL2vbY.js";import"./ChevronUpDown-Dxz19kHc.js";import"./ToolbarMenu-DV_vSeRk.js";import"./ToolbarSearch-Kd6cJfPT.js";import"./useProfileLayout-DwSWo-Rf.js";import"./HeartFill-DPXBkNO9.js";import"./Bell-DBYGj2EF.js";import"./Bookmark-CFc-MB26.js";import"./ClockDashed-CNrlYO8-.js";import"./localeSwitcher-C5M83u-d.js";import"./InboxFill-DRUhdIEV.js";import"./PersonGroup-Ipq0IPwn.js";import"./MenuGrid-BQH_zv-l.js";import"./Buildings2-BokqGWrz.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-DFdqAbUQ.js";import"./Trash-DHRpm39b.js";import"./useLayout-sh3iJ28u.js";import"./useLocale-BHUGptlU.js";import"./useAccountMenu-Ch3Rd73n.js";import"./header-B1ssh08l.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-DpFkpBij.js";import"./CookieBanner-DofFnSUU.js";import"./Link-B_1PPpgi.js";import"./Banner-DVPSxkUg.js";import"./GlobalHeader-tdsybYMr.js";import"./GlobalAccountButton-BGwLVnTp.js";import"./ChevronDown-C1GJLmNO.js";import"./Enter-B_nmv8Tt.js";import"./GlobalMenuButton-CYEbRcCu.js";import"./MenuHamburger--qGe1G4C.js";import"./ChevronUp-BtgdC1sV.js";import"./AccountSelector-DTY1BUwF.js";import"./Switch-BsmHYxRv.js";import"./AccountMenu-B_AWYjsd.js";import"./GlobalMenu-BscKANXq.js";import"./Checkmark-DZAB9K_a.js";import"./ArrowUndo-B2y0a0wC.js";import"./Globe-DF66kK_P.js";import"./BreadcrumbsLink-CDSAEw4s.js";import"./ArrowRight-Czmi334C.js";import"./Footer-GDqaTOm5.js";const ut={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(h,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),gt=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
