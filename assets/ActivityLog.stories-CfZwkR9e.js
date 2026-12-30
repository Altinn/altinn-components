import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,n as r,on as i,r as a}from"./iframe-DOKdghws.js";import{n as o,t as s}from"./Heading-CnKffSVk.js";import{n as c,t as l}from"./Layout-DPJ_nd9F.js";import{n as u,t as d}from"./Toolbar-BkKOjE8C.js";import{n as f,t as p}from"./PageBase-BeiHCcS9.js";import{n as m,t as h}from"./Section-CtdSFv9d.js";import{n as g,t as _}from"./ActivityLogItem-DPoDucAH.js";import{a as v,i as y,n as b,o as x,r as S,t as C}from"./ModalBody-818SoV6Q.js";import{n as w,t as T}from"./useProfile-BlGy4gNM.js";import{n as E,t as D}from"./useActivityLogToolbar-Be30lRcN.js";var O=t({ActivityLogModal:()=>F,ActivityLogModalAdvanced:()=>I,Controlled:()=>N,Default:()=>M,ProfileActivityLog:()=>P,__namedExportsOrder:()=>L,default:()=>j}),k,A,j,M,N,P,F,I,L;function R(){return(R=e((()=>{k=n(),g(),a(),o(),c(),x(),b(),y(),f(),m(),u(),D(),T(),A=i(),j={title:`Timeline/ActivityLog`,parameters:{layout:`fullscreen`},args:{}},M=()=>{let{items:e}=E();return(0,A.jsx)(_,{items:e})},N=()=>{let{toolbar:e,items:t}=E();return(0,A.jsxs)(h,{spacing:6,children:[(0,A.jsx)(d,{...e}),(0,A.jsx)(_,{items:t})]})},P=()=>{let{layout:e}=w({pageId:`activity-log`});return(0,A.jsx)(l,{...e,children:(0,A.jsxs)(p,{children:[(0,A.jsx)(s,{size:`xl`,as:`h1`,children:`Aktivitetslogg`}),(0,A.jsx)(N,{})]})})},F=()=>{let{items:e}=E(),[t,n]=(0,k.useState)(!0),i=()=>{n(!1)};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(r,{onClick:()=>n(!0),children:`Open Modal`}),(0,A.jsxs)(v,{"aria-label":`Aktivitetslogg for dialog`,open:t,onClose:i,variant:`content`,children:[(0,A.jsx)(S,{title:`Aktivitetslogg for dialog`,onClose:i}),(0,A.jsx)(C,{children:(0,A.jsx)(_,{items:e})})]})]})},I=()=>{let{toolbar:e,items:t}=E(),[n,i]=(0,k.useState)(!0),a=()=>{i(!1)};return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(r,{onClick:()=>i(!0),children:`Open Modal`}),(0,A.jsxs)(v,{"aria-label":`Aktivitetslogg for dialog`,open:n,onClose:a,variant:`content`,children:[(0,A.jsx)(S,{title:`Aktivitetslogg for dialog`,onClose:a,sticky:!1}),(0,A.jsxs)(C,{children:[(0,A.jsx)(`div`,{style:{position:`sticky`,top:`1.5em`,zIndex:2},children:(0,A.jsx)(d,{...e})}),(0,A.jsx)(_,{items:t})]})]})]})},M.__docgenInfo={description:``,methods:[],displayName:`Default`},N.__docgenInfo={description:``,methods:[],displayName:`Controlled`},P.__docgenInfo={description:``,methods:[],displayName:`ProfileActivityLog`},F.__docgenInfo={description:``,methods:[],displayName:`ActivityLogModal`},I.__docgenInfo={description:``,methods:[],displayName:`ActivityLogModalAdvanced`},L=[`Default`,`Controlled`,`ProfileActivityLog`,`ActivityLogModal`,`ActivityLogModalAdvanced`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => {
  const {
    items
  } = useActivityLog();
  return <ActivityLog items={items} />;
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`() => {
  const {
    toolbar,
    items
  } = useActivityLog();
  return <Section spacing={6}>
      <Toolbar {...toolbar} />
      <ActivityLog items={items} />
    </Section>;
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`() => {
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
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`() => {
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
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`() => {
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
}`,...I.parameters?.docs?.source}}}})))()}export{R as i,M as n,P as r,O as t};