var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{a9 as g,a6 as o,c as y}from"./iframe-BxWaoqj6.js";import{u as c}from"./useActivityLogToolbar-DYxyG1kS.js";import{M as v,b as x,a as f}from"./ModalBody-CCo1nqvc.js";import{A as d}from"./ActivityLogItem-CG1iduh4.js";import{T as A}from"./Toolbar-CvbmGu8F.js";import{S as M}from"./Section-D0OTs8ua.js";import{u as L}from"./useProfile-C-eda6dT.js";import{L as C}from"./Layout-BBCJe8bW.js";import{P as B}from"./PageBase-CMxNmXUT.js";import{H as k}from"./Heading-CVggwL1y.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-DLuAbd1f.js";import"./AvatarGroup-q3934wy9.js";import"./Flex-Bp8rOj83.js";import"./TimelineSegment-D6CN4RWN.js";import"./TimelineBase-5bB_GMnQ.js";import"./TimelineIcon-Doogwsby.js";import"./CircleFill-zqPyHiCj.js";import"./Byline-Cgqp2S4G.js";import"./Typography-BzRcBAI3.js";import"./useHighlightedText-Ce00kPv4.js";import"./Timeline-CTdwpLzI.js";import"./TimelineActivity-C8wDvIR-.js";import"./useDropdownMenuController-Dxu8yeRc.js";import"./Dropdown-Ctr0zN8b.js";import"./SearchField-BTZ93L-V.js";import"./MagnifyingGlass-CL1CHdMD.js";import"./MenuListItem-nEGtZGGR.js";import"./MenuListDivider-Dag_T1yY.js";import"./MenuItem-Dt3PLlxK.js";import"./CheckboxUncheckedIcon-DAuabLrG.js";import"./RadioUncheckedIcon-ByRX_2LB.js";import"./ItemMedia-D9ET2jDL.js";import"./ItemLabel-CuOZLQYJ.js";import"./ItemControls-Bq3MTIam.js";import"./Badge-D1--qa_C.js";import"./Tooltip-CK9GZcSm.js";import"./ChevronRight-DCNaUSF-.js";import"./FieldBase-Dqb8O7n0.js";import"./Field-DmH9AhID.js";import"./Label-8X40YOKl.js";import"./Input-D9lwScMC.js";import"./useMenu-Dkf53BM9.js";import"./InformationSquare-vWE2_kYB.js";import"./Plus-B3MDbgHw.js";import"./ButtonGroup-CiA0jhgm.js";import"./ButtonGroupDivider-DiKlXq_7.js";import"./ChevronUpDown-CWjGwi6U.js";import"./ToolbarMenu-CpxpnhI-.js";import"./ToolbarSearch-DtnXTPZH.js";import"./useProfileLayout-B4pBGxy5.js";import"./HeartFill-BISH4QnJ.js";import"./Bell-BBOk3BBU.js";import"./Bookmark-DHSEHzZ-.js";import"./ClockDashed-CdkdkkbS.js";import"./localeSwitcher-3IA8nDUO.js";import"./InboxFill-3I4PISJj.js";import"./PersonGroup-DpxuUYrj.js";import"./MenuGrid-Dh4yoAK4.js";import"./Buildings2-DAiJeIgN.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-D5OVS1z4.js";import"./Trash-dpefkm4S.js";import"./useLayout--ymyu1s9.js";import"./useLocale-CRYuv3I8.js";import"./useAccountMenu-CydVJZeO.js";import"./header-uluu3zWe.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BC4LOzqG.js";import"./CookieBanner-svRXL7vE.js";import"./Link-C8vizP64.js";import"./Banner-BiSkh7vk.js";import"./GlobalHeader-D1yd5orK.js";import"./useIsDesktop-seeiwdY3.js";import"./GlobalAccountButton-CFrLBb0-.js";import"./ChevronDown-CW1ecCvx.js";import"./Enter-BYQGbGTZ.js";import"./GlobalMenuButton-CXKYZvUN.js";import"./MenuHamburger-CrTPYJHh.js";import"./ChevronUp-qghFeEn-.js";import"./AccountSelector-DsmKiHD4.js";import"./Switch-Cp7b7nl7.js";import"./AccountMenu-gb_oGxEw.js";import"./GlobalMenu-DhwPzeY1.js";import"./Checkmark-BesvHcxN.js";import"./ArrowUndo-Hhu4MjPg.js";import"./Globe-CueeHJsQ.js";import"./BreadcrumbsLink-CAzyXT5H.js";import"./ArrowRight-CJoMPM1G.js";import"./Footer-I5E1lQ-S.js";const dt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(B,{children:[o.jsx(k,{size:"xl",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=g.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:e,onClose:i,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(f,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=g.useState(!0),u=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(y,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(v,{open:n,onClose:u,variant:"content",children:[o.jsx(x,{title:"Aktivitetslogg for dialog",onClose:u,sticky:!1}),o.jsxs(f,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
        <Heading size="xl">Aktivitetslogg</Heading>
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,ut as __namedExportsOrder,dt as default};
