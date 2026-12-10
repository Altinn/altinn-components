var D=Object.defineProperty;var i=(t,n)=>D(t,"name",{value:n,configurable:!0});import{a8 as e,ab as _,c as k}from"./iframe-DVBLGhVg.js";import{u as B}from"./useMenu-SbZoRi0y.js";import{A as w}from"./Avatar-DGPTz-EL.js";import{I as E}from"./ItemLabel-BBf_cMg6.js";import{I as S}from"./ItemBase-Ds0qGCEK.js";import{I as b}from"./ItemControls-1-bXc3d7.js";import{H as R}from"./Heading-DLwC73bc.js";import{S as z}from"./Checkmark-CKeZM4ek.js";import{S as I}from"./File-vR0rcnVZ.js";import{S as V}from"./Package-DymE0ixG.js";import{S as $}from"./Person-CGcZGt3Z.js";import{s as C}from"./skatt-Eb53q4vT.js";import{S as f}from"./Plus-DNNnSv8I.js";import{S as M}from"./SettingsModal-C9-eMxIT.js";import{T}from"./Typography-CtIZlnsm.js";import"./preload-helper-Cc2_yIPf.js";import"./useHighlightedText-BbmhtHPx.js";import"./ModalBody-BooX72m_.js";import"./Section-Ccqgc8bv.js";import"./Flex-CfIMh9Fh.js";import"./AvatarGroup-C1PMImBK.js";import"./ButtonGroup-C3B7OOB6.js";import"./ButtonLabel-XtLazlSG.js";const O="_evidence_fgrtk_1",G="_title_fgrtk_8",H="_list_fgrtk_16",h={evidence:O,title:G,list:H},A=i(({owner:t,service:n,items:r=[],groups:s={}})=>{const{menu:v}=B({items:r,groups:s,groupByKey:"groupId"});return e.jsxs("div",{children:[t&&e.jsx(P,{owner:t,service:n}),e.jsx("section",{className:h.evidence,children:v?.map((x,F)=>{const y=x.props||{};return e.jsxs(_.Fragment,{children:[y.title&&e.jsx(R,{className:h.title,children:y?.title}),e.jsx("ul",{className:h.list,children:x?.items?.map(N=>{const j=N.props||{};return e.jsx("li",{children:e.jsx(q,{...j})},j.id)})})]},F)})})]})},"AuthEvidence");A.__docgenInfo={description:"",methods:[],displayName:"AuthEvidence",props:{owner:{required:!1,tsType:{name:"AuthEvidenceOwnerProps"},description:""},service:{required:!1,tsType:{name:"AuthEvidenceServiceProps"},description:""},items:{required:!1,tsType:{name:"Array",elements:[{name:"AuthEvidenceItemProps"}],raw:"AuthEvidenceItemProps[]"},description:"",defaultValue:{value:"[]",computed:!1}},groups:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"AuthEvidenceGroupProps"}],raw:"Record<string, AuthEvidenceGroupProps>"},description:"",defaultValue:{value:"{}",computed:!1}}}};const L="_item_jhex4_1",K="_media_jhex4_12",J="_avatar_jhex4_19",Q="_label_jhex4_25",U="_title_jhex4_31",W="_description_jhex4_37",a={item:L,media:K,avatar:J,label:Q,title:U,description:W},P=i(({variant:t,owner:n,service:r,controls:s})=>e.jsxs(S,{as:"div",variant:t,className:a.item,children:[e.jsx("span",{className:a.media,children:e.jsx(w,{...n?.avatar,className:a.avatar})}),e.jsxs(E,{className:a.label,children:[e.jsx("strong",{className:a.title,children:r?.title}),e.jsx("span",{className:a.description,children:n?.name})]}),e.jsx(b,{children:s})]}),"AuthEvidenceParent");P.__docgenInfo={description:"",methods:[],displayName:"AuthEvidenceParent",props:{variant:{required:!1,tsType:{name:"literal",value:"'tinted'"},description:""},owner:{required:!1,tsType:{name:"AuthEvidenceOwnerProps"},description:""},service:{required:!1,tsType:{name:"AuthEvidenceServiceProps"},description:""},controls:{required:!1,tsType:{name:"ReactNode"},description:""}}};const X="_item_1q6pj_1",Y="_media_1q6pj_12",Z="_icon_1q6pj_19",ee="_label_1q6pj_24",o={item:X,media:Y,icon:Z,label:ee},q=i(({grantType:t,variant:n="tinted",controls:r,title:s})=>{const v=_.useMemo(()=>{switch(t){case"role":return $;case"package":return V;case"resource":return I;case"instance":return I;default:return z}},[t]);return e.jsxs(S,{as:"div",className:o.item,variant:n,children:[e.jsx("span",{className:o.media,children:e.jsx(v,{className:o.icon,"aria-hidden":!0})}),e.jsx(E,{className:o.label,children:s}),r&&e.jsx(b,{children:r})]})},"AuthEvidenceItem");q.__docgenInfo={description:"",methods:[],displayName:"AuthEvidenceItem",props:{id:{required:!0,tsType:{name:"string"},description:""},groupId:{required:!1,tsType:{name:"string"},description:""},grantType:{required:!1,tsType:{name:"union",raw:"keyof typeof AuthEvidenceTypeEnum | undefined",elements:[{name:"unknown"},{name:"undefined"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'tinted'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'tinted'"}]},description:"",defaultValue:{value:"'tinted'",computed:!1}},controls:{required:!1,tsType:{name:"ReactNode"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:""},title:{required:!0,tsType:{name:"string"},description:""}}};const Ee={title:"Inbox/Dialog/AuthEvidence",component:A,tags:[],decorators:[t=>e.jsxs(M,{variant:"content",title:"Dialog title",open:!0,onClose:i(()=>alert("Close"),"onClose"),buttons:[{label:"Åpne tilgangsstyring"},{variant:"outline",label:"Lukk"},{as:"a",href:"//vg.no",variant:"ghost",label:"Finn innhold for tjenesten i innboks"}],children:[e.jsx(T,{children:e.jsx("p",{children:"Slik har du tilgang:"})}),e.jsx(t,{}),e.jsx(R,{size:"xs",variant:"subtle",weight:"normal",children:"Ressurs-id: RF-1453."}),e.jsx(T,{children:e.jsx("p",{children:"Du kan endre eller si fra deg tilganger gjennom tilgangsstyring."})})]})],args:{owner:{avatar:C,name:"Skatteetaten"},service:{title:"Endring av navn (RF-1453)"},groups:{package:{title:"Via tilgangspakker"},role:{title:"Via rolle"},resource:{title:"Via enkelttjeneste"},instance:{title:"Delt fra innboks"}},items:[{id:"1",groupId:"role",grantType:"role",title:"Daglig leder"},{id:"2",groupId:"role",grantType:"role",title:"Styremedlem"},{id:"3",groupId:"package",grantType:"package",title:"Folkeregisterets navnepakke"},{id:"5",groupId:"resource",grantType:"resource",title:"Endring av navn (RF-1453)"},{id:"6",groupId:"instance",grantType:"instance",title:"Dialog title"}]}},l={args:{}},c={args:{items:[{id:"1",groupId:"role",grantType:"role",title:"Daglig leder"},{id:"2",groupId:"role",grantType:"role",title:"Styremedlem"}]}},d={args:{items:[{id:"3",groupId:"package",grantType:"package",title:"Folkeregisterets navnepakke"}]}},p={args:{items:[{id:"5",groupId:"resource",grantType:"resource",title:"Endring av navn (RF-1453)"}]}},g={args:{items:[{id:"5",groupId:"package",grantType:"package",title:"Folkeregisterets navnepakke",variant:"default",controls:e.jsxs(k,{variant:"ghost",size:"xs",children:[e.jsx(f,{}),e.jsx("span",{children:"Be om tilgang"})]})},{id:"7",groupId:"resource",grantType:"resource",title:"Endring av navn (RF-1453)"}]}},u={args:{items:[{id:"5",groupId:"instance",grantType:"instance",title:"Dialog title"}]}},m={args:{groups:{package:{title:"Tilgangspakker"},resource:{title:"Tjeneste"},instance:{title:"Delt fra innboks"}},items:[{id:"5",groupId:"package",grantType:"package",title:"Folkeregisterets navnepakke",variant:"default",controls:e.jsxs(k,{variant:"ghost",size:"xs",children:[e.jsx(f,{}),e.jsx("span",{children:"Be om tilgang"})]})},{id:"7",groupId:"resource",grantType:"resource",variant:"default",title:"Endring av navn (RF-1453)",controls:e.jsxs(k,{variant:"ghost",size:"xs",children:[e.jsx(f,{}),e.jsx("span",{children:"Be om tilgang"})]})},{id:"5",groupId:"instance",grantType:"instance",title:"Dialog title"}]}},Se=["Default","Role","Package","Resource","ResourceExtended","Instance","InstanceExtended"];l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...l.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '1',
      groupId: 'role',
      grantType: 'role',
      title: 'Daglig leder'
    }, {
      id: '2',
      groupId: 'role',
      grantType: 'role',
      title: 'Styremedlem'
    }]
  }
}`,...c.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '3',
      groupId: 'package',
      grantType: 'package',
      title: 'Folkeregisterets navnepakke'
    }]
  }
}`,...d.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '5',
      groupId: 'resource',
      grantType: 'resource',
      title: 'Endring av navn (RF-1453)'
    }]
  }
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '5',
      groupId: 'package',
      grantType: 'package',
      title: 'Folkeregisterets navnepakke',
      variant: 'default',
      controls: <Button variant="ghost" size="xs">
            <PlusIcon />
            <span>Be om tilgang</span>
          </Button>
    }, {
      id: '7',
      groupId: 'resource',
      grantType: 'resource',
      title: 'Endring av navn (RF-1453)'
    }]
  }
}`,...g.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '5',
      groupId: 'instance',
      grantType: 'instance',
      title: 'Dialog title'
    }]
  }
}`,...u.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    groups: {
      package: {
        title: 'Tilgangspakker'
      },
      resource: {
        title: 'Tjeneste'
      },
      instance: {
        title: 'Delt fra innboks'
      }
    },
    items: [{
      id: '5',
      groupId: 'package',
      grantType: 'package',
      title: 'Folkeregisterets navnepakke',
      variant: 'default',
      controls: <Button variant="ghost" size="xs">
            <PlusIcon />
            <span>Be om tilgang</span>
          </Button>
    }, {
      id: '7',
      groupId: 'resource',
      grantType: 'resource',
      variant: 'default',
      title: 'Endring av navn (RF-1453)',
      controls: <Button variant="ghost" size="xs">
            <PlusIcon />
            <span>Be om tilgang</span>
          </Button>
    }, {
      id: '5',
      groupId: 'instance',
      grantType: 'instance',
      title: 'Dialog title'
    }]
  }
}`,...m.parameters?.docs?.source}}};export{l as Default,u as Instance,m as InstanceExtended,d as Package,p as Resource,g as ResourceExtended,c as Role,Se as __namedExportsOrder,Ee as default};
