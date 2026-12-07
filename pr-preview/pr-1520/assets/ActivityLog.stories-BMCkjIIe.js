var j=Object.defineProperty;var r=(t,e)=>j(t,"name",{value:e,configurable:!0});import{aa as u,a7 as o,c as v}from"./iframe-YeRSlJ9A.js";import{u as c}from"./useActivityLogToolbar-CzOwATXA.js";import{M as y,b as f,a as x}from"./ModalBody-DLB6MUY2.js";import{A as d}from"./ActivityLogItem-C9MbxywI.js";import{T as A}from"./Toolbar-dtgbaYSD.js";import{S as M}from"./Section-DIO8EMPZ.js";import{u as L}from"./useProfile-CzD3lBa2.js";import{L as C}from"./Layout-Bds3rOJs.js";import{P as k}from"./PageBase-CmVnH1M5.js";import{H as B}from"./Heading-T0wCuiQy.js";import"./preload-helper-Cc2_yIPf.js";import"./Avatar-BxK-zm77.js";import"./AvatarGroup-B_1cMmZx.js";import"./Flex-UuIU89QQ.js";import"./TimelineSegment-DsATrZrc.js";import"./TimelineBase-BDyreN22.js";import"./TimelineIcon-CUpXnpGp.js";import"./CircleFill-aEDWBGHA.js";import"./Byline-DVeZ6c-q.js";import"./Typography-u6q4tno2.js";import"./useHighlightedText-bxHcTkKK.js";import"./Timeline-DouCuDvI.js";import"./TimelineActivity-8vMTVX8j.js";import"./commonTexts-BUARaScG.js";import"./useDropdownMenuController-B9lmHIFU.js";import"./useIsDesktop-DRzRPnnD.js";import"./Dropdown-CEbaaXpg.js";import"./SearchField-BGbrLakl.js";import"./MagnifyingGlass-C0WU-JEj.js";import"./MenuListItem-BmypRwnJ.js";import"./MenuListDivider-CtsO-Oqv.js";import"./MenuItem-DeEUIZGO.js";import"./CheckboxUncheckedIcon-Dx04Q3vo.js";import"./RadioUncheckedIcon-DV2W8yZv.js";import"./ItemMedia-CTjyT9Jw.js";import"./ItemLabel-DIp1gcMl.js";import"./ItemControls-DUH_2y6Y.js";import"./Badge-CkzM_APF.js";import"./Tooltip-6XoXwlTt.js";import"./ChevronRight-BBPQh7Fe.js";import"./FieldBase-CD572keS.js";import"./Field-BcQxY2Pn.js";import"./Label-B23M88cu.js";import"./Input-CmzwgBJm.js";import"./useMenu-D8X6PUBc.js";import"./InformationSquare-B1eVs0dJ.js";import"./Plus-DteR2Ei1.js";import"./ButtonGroup-BJ6zrPgx.js";import"./ButtonGroupDivider-BR5O6tqb.js";import"./ChevronUpDown-CorjIBh9.js";import"./ToolbarMenu-BfOdBePp.js";import"./ToolbarSearch-BZjye-Gr.js";import"./useProfileLayout-CF4OXbrw.js";import"./HeartFill-y573YwBw.js";import"./Bell-D4AaxBGq.js";import"./Bookmark-C7AkwaCk.js";import"./ClockDashed-BQ8y7H7i.js";import"./globalMenu-DTbLwTWP.js";import"./PersonCircle-Dv5IyB0N.js";import"./Buildings2-W78Bo0yj.js";import"./InboxFill-BQxeovhG.js";import"./MenuGrid-DoTth4k3.js";import"./accountMenu-Bkkwt1bO.js";import"./getAccount-B6DocGW1.js";import"./Archive-CQW0ny1l.js";import"./Trash-CHoE2Jub.js";import"./useLayout-ClDGWRht.js";import"./useLocale-TG3jzGi8.js";import"./useAccountMenu-B2X-CGvr.js";import"./header-DcLkHoSD.js";import"./footer-w2jkxXbY.js";import"./skipLink-a-xnxnVi.js";import"./SkipLink-BEWLS7yL.js";import"./CookieBanner-DPRbbz1s.js";import"./Link-ln41YzxP.js";import"./Banner-DeL_IlOD.js";import"./GlobalHeader-Be7BS4sw.js";import"./GlobalAccountButton-B63Pr3fB.js";import"./ChevronDown-Cqk_zww2.js";import"./Enter-sjB7acI7.js";import"./GlobalMenuButton-B8ygIbjk.js";import"./MenuHamburger-BUV80TEa.js";import"./ChevronUp-BpmeXowt.js";import"./AccountSelector-DnD-ShiK.js";import"./Switch-qe0fFGo8.js";import"./AccountMenu-BoI4FVci.js";import"./GlobalMenu-BqHGrgS-.js";import"./Checkmark-CB9fCJL8.js";import"./ArrowUndo-Ck5r-1eL.js";import"./Globe-CPAO-lPk.js";import"./BreadcrumbsLink-DX6Gh1-u.js";import"./ArrowRight-BuafOCxP.js";import"./Footer-6FG-by--.js";const gt={title:"Timeline/ActivityLog",parameters:{layout:"fullscreen"},args:{}},a=r(()=>{const{items:t}=c();return o.jsx(d,{items:t})},"Default"),s=r(()=>{const{toolbar:t,items:e}=c();return o.jsxs(M,{spacing:6,children:[o.jsx(A,{...t}),o.jsx(d,{items:e})]})},"Controlled"),m=r(()=>{const{layout:t}=L({pageId:"activity-log"});return o.jsx(C,{...t,children:o.jsxs(k,{children:[o.jsx(B,{size:"xl",as:"h1",children:"Aktivitetslogg"}),o.jsx(s,{})]})})},"ProfileActivityLog"),p=r(()=>{const{items:t}=c(),[e,n]=u.useState(!0),i=r(()=>{n(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>n(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:e,onClose:i,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:i}),o.jsx(x,{children:o.jsx(d,{items:t})})]})]})},"ActivityLogModal"),l=r(()=>{const{toolbar:t,items:e}=c(),[n,i]=u.useState(!0),g=r(()=>{i(!1)},"onClose");return o.jsxs(o.Fragment,{children:[o.jsx(v,{onClick:r(()=>i(!0),"onClick"),children:"Open Modal"}),o.jsxs(y,{"aria-label":"Aktivitetslogg for dialog",open:n,onClose:g,variant:"content",children:[o.jsx(f,{title:"Aktivitetslogg for dialog",onClose:g,sticky:!1}),o.jsxs(x,{children:[o.jsx("div",{style:{position:"sticky",top:"1.5em",zIndex:2},children:o.jsx(A,{...t})}),o.jsx(d,{items:e})]})]})]})},"ActivityLogModalAdvanced"),ut=["Default","Controlled","ProfileActivityLog","ActivityLogModal","ActivityLogModalAdvanced"];a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`() => {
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
