var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-DIxE6sJN.js";import{u as c}from"./useActivityLogToolbar-DaGEukUw.js";import{M as y,b as f,a as x}from"./ModalBody-DaxS-pl-.js";import{A as d}from"./ActivityLogItem-CbrxULuO.js";import{T as A}from"./Toolbar-liJLkk2M.js";import{S as M}from"./Section-CgF5zl0I.js";import{u as L}from"./useProfile-DM7QLEs9.js";import{L as C}from"./Layout-DHoznlcS.js";import{P as k}from"./PageBase-BDCi8042.js";import{H as B}from"./Heading-JPO-6hug.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-C4R2Z1OO.js";import"./AvatarGroup-BZNX09N3.js";import"./Flex-B6lWoUZd.js";import"./TimelineSegment-DKhndZ25.js";import"./TimelineBase-BXeFPdGr.js";import"./TimelineIcon-B8QwldY5.js";import"./CircleFill-D74NAlUm.js";import"./Byline-BZsRgZ3f.js";import"./Typography-noJrwSoq.js";import"./useHighlightedText-CHerhJRE.js";import"./Timeline-DSV8c6ob.js";import"./TimelineActivity-Cq3KD7wQ.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-D7Up5K9_.js";import"./useIsDesktop-CdH-T5yx.js";import"./Dropdown-CsdWNmun.js";import"./SearchField-CxfZ9jBc.js";import"./MagnifyingGlass-B6lLl18c.js";import"./MenuListItem-KtEBAQWS.js";import"./MenuListDivider-D4X4aEwM.js";import"./MenuItem-XDy4eHAx.js";import"./CheckboxUncheckedIcon-CjIw9U-3.js";import"./RadioUncheckedIcon-DQrXauJv.js";import"./ItemMedia-PeuHYno7.js";import"./ItemLabel-Nes8ktrT.js";import"./ItemControls-D0tQSuZO.js";import"./Badge-ZlMn5j51.js";import"./Tooltip-B3sX1IdE.js";import"./ChevronRight-qfI7vi8E.js";import"./FieldBase-CiIjOp4M.js";import"./Field-DniVPZ1n.js";import"./Label-CbZA5dIm.js";import"./Input-G8XgHgRJ.js";import"./useMenu-C2hva4q5.js";import"./InformationSquare-hgd4KLcH.js";import"./Plus-DMXURPUI.js";import"./ButtonGroup-We6ZulBQ.js";import"./ButtonGroupDivider-mER39yl8.js";import"./ChevronUpDown-mY485Bfu.js";import"./ToolbarMenu-BOhzY0_i.js";import"./ToolbarSearch-Dpc14HpQ.js";import"./useProfileLayout-S72eYLQ8.js";import"./HeartFill-Dc_5Hyi7.js";import"./Bell-DQ-yU0ll.js";import"./Bookmark-BYLYMVBd.js";import"./ClockDashed-CxW07DIH.js";import"./globalMenu-BqMnasj9.js";import"./PersonCircle-CFJxMeWa.js";import"./Buildings2-DpmTEjct.js";import"./InboxFill-BjoP5SHb.js";import"./MenuGrid-CNlsgRCV.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-vBDCQKiN.js";import"./Trash-50ADY9LI.js";import"./useLayout-CT5HAVLY.js";import"./useLocale-BJ3DONri.js";import"./useAccountMenu-BMeU_qgY.js";import"./header-CA8JB2_Z.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BdzOiqKe.js";import"./CookieBanner-C9W3g5Ip.js";import"./Link-Dxo2XmWe.js";import"./Banner-Cz0l0Js8.js";import"./GlobalHeader-Dwu9y8rF.js";import"./GlobalAccountButton-DRVmPclO.js";import"./ChevronDown-B0FZ88-g.js";import"./Enter-mWK2DrqP.js";import"./GlobalMenuButton-Bvw0H3Ps.js";import"./MenuHamburger-CQJdYaSF.js";import"./ChevronUp-4A_vqTBa.js";import"./AccountSelector-BMod_trz.js";import"./Switch-6JegDBfI.js";import"./AccountMenu-CyUSGtIo.js";import"./GlobalMenu-CKEj37ED.js";import"./Checkmark-CWn922Yx.js";import"./ArrowUndo-B3LJqClj.js";import"./Globe-D0ROy911.js";import"./BreadcrumbsLink-B1NKlh9l.js";import"./ArrowRight-BhHizxF4.js";import"./Footer-B9cFO1HB.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
}`,...l.parameters?.docs?.source}}};export{p as ActivityLogModal,l as ActivityLogModalAdvanced,s as Controlled,a as Default,m as ProfileActivityLog,ut as __namedExportsOrder,gt as default};
