var z=Object.defineProperty;var t=(s,a)=>z(s,"name",{value:a,configurable:!0});import{ab as i,a8 as e,c as r}from"./iframe-DVBLGhVg.js";import{A as V}from"./AccountNotificationSettings-BSkc66Qv.js";import{M as f}from"./Modal-Bjgu6zHv.js";import{b as R}from"./brreg-2IRVVnCD.js";import{S as I}from"./ExternalLink-Bku6at2z.js";import{S as _}from"./Bell-D14_Cs2t.js";import{M as d,b as v,a as h}from"./ModalBody-BooX72m_.js";import{B as g}from"./ButtonGroup-C3B7OOB6.js";import{T as c}from"./Typography-CtIZlnsm.js";import{C as H}from"./Checkbox-BQTq4MCh.js";import{H as E}from"./Heading-DLwC73bc.js";import{F as L}from"./Flex-CfIMh9Fh.js";import{F as A}from"./Fieldset-CTO9L9Sj.js";import{T as F}from"./TextField-BjqL7Nr9.js";import{S as X}from"./Switch-frN7mjN7.js";import"./preload-helper-Cc2_yIPf.js";import"./Section-Ccqgc8bv.js";import"./Avatar-DGPTz-EL.js";import"./AvatarGroup-C1PMImBK.js";import"./useHighlightedText-BbmhtHPx.js";import"./Field-DyMYvhMQ.js";import"./Input-B8Ap1BuG.js";import"./Label-87-EbtfX.js";import"./FieldBase-oBa-b773.js";const ve={title:"Components/Modal",component:d,args:{},parameters:{layout:"centered"}},T=t(s=>{const[a,n]=i.useState(!0),o=t(()=>{n(l=>!l)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:o,children:"Open modal"}),e.jsxs(f,{"aria-label":"Title",...s,open:a,onClose:o,children:[e.jsx(E,{size:"xl",children:"Title"}),e.jsx(c,{children:e.jsx("p",{children:"Modal content."})})]})]})},"Default"),S=t(s=>{const[a,n]=i.useState(!0),o=t(()=>{n(l=>!l)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:o,children:"Open modal"}),e.jsxs(f,{"aria-label":"Title",...s,open:a,onClose:o,dismissable:!0,children:[e.jsx(E,{size:"xl",children:"Title"}),e.jsx(c,{children:e.jsx("p",{children:"Modal content."})})]})]})},"Dismissable"),C=t(()=>{const[s,a]=i.useState(!0),n=t(()=>{a(o=>!o)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:n,children:"Open modal"}),e.jsxs(f,{"aria-label":"Før du går videre ...",open:s,onClose:n,closedBy:"none",children:[e.jsxs(c,{children:[e.jsx("h1",{children:"Før du går videre ..."}),e.jsx("p",{children:"Du forlater nå Altinn og går over til Skatteetaten."})]}),e.jsxs(g,{children:[e.jsx(r,{onClick:n,children:"Fint, fortsett"}),e.jsx(r,{onClick:n,variant:"outline",children:"Nei, avbryt"})]})]})]})},"ConfirmDialog"),j=t(()=>{const[s,a]=i.useState(!0),n=t(()=>{a(o=>!o)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:n,children:"Open modal"}),e.jsxs(f,{"aria-label":"Vent litt!",open:s,onClose:n,closedBy:"none",children:[e.jsxs(c,{children:[e.jsx("h1",{children:"Vent litt!"}),e.jsx("p",{children:"Er du sikker på at du vil slette hele innboksen din?"})]}),e.jsxs(g,{children:[e.jsx(r,{onClick:n,variant:"outline",children:"Nei, avbryt"}),e.jsx(r,{onClick:n,color:"danger",children:"Ja, gå videre"})]})]})]})},"DangerDialog"),B=t(()=>{const[s,a]=i.useState(!0),n=t(()=>{a(o=>!o)},"onToggle");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:n,children:"Open modal"}),e.jsxs(f,{"aria-label":"Vent litt!",open:s,onClose:n,children:[e.jsxs(c,{children:[e.jsx("h1",{children:"Vent litt!"}),e.jsx("p",{children:"Er du sikker på at du vil slette hele innboksen din?"})]}),e.jsx(H,{label:"Ikke vis dette igjen"}),e.jsxs(g,{children:[e.jsx(r,{children:"Ja, gå videre"}),e.jsx(r,{variant:"outline",children:"Nei, absolutt ikke"})]})]})]})},"ConfirmDismissDialog"),M=t(()=>{const[s,a]=i.useState(!0),n=t(()=>{a(p=>!p)},"onToggle"),[o,l]=i.useState({smsAlerts:!1}),y=t(p=>{const{type:b,checked:q,name:m,value:x}=p.target;l(b==="checkbox"?u=>({...u,[m]:q}):u=>({...u,[m]:x}))},"onChange");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:n,children:"Open modal"}),e.jsxs(f,{"aria-label":"Før du går videre ...",open:s,onClose:n,children:[e.jsxs(c,{children:[e.jsx("h1",{children:"Før du går videre ..."}),e.jsxs("p",{children:["Vi mangler varslingsadresser for ",e.jsx("strong",{children:"Bergen bar"}),"."]}),e.jsx("p",{children:"Legg inn en bedriftens e-post og evt. et telefonnummer for å motta varslinger om nytt innhold."})]}),e.jsxs(A,{size:"sm",children:[e.jsx(F,{label:"E-postadresse for varslinger",name:"email",placeholder:"E-postadresse"}),e.jsx(X,{onChange:y,label:"Varsle på SMS",name:"smsAlerts",value:"sms"}),o?.smsAlerts&&e.jsx(F,{name:"sms",placeholder:"Mobiltelefon"})]}),e.jsxs(g,{children:[e.jsx(r,{children:"Lagre og gå videre"}),e.jsx(r,{variant:"outline",children:"Hopp over"})]})]})]})},"OptionsDialog"),k=t(s=>{const[a,n]=i.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:t(()=>n(!0),"onClick"),children:"Open modal"}),e.jsxs(d,{"aria-label":"Modal title",...s,open:a,onClose:t(()=>n(!1),"onClose"),variant:"content",children:[e.jsx(v,{title:"Modal title",onClose:t(()=>n(!1),"onClose")}),e.jsx(h,{children:e.jsxs(c,{children:[e.jsx("p",{children:"Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus."}),e.jsx("p",{children:"Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et."}),e.jsx("p",{children:"Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros."}),e.jsx("p",{children:"Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod."}),e.jsx("p",{children:"Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus."}),e.jsx("p",{children:"Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et."}),e.jsx("p",{children:"Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros."}),e.jsx("p",{children:"Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod."})]})})]})]})},"Content"),D=t(s=>{const[a,n]=i.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:t(()=>n(!0),"onClick"),children:"Open modal"}),e.jsxs(d,{"aria-label":"Modal title",...s,open:a,onClose:t(()=>n(!1),"onClose"),variant:"content",children:[e.jsx(v,{title:"Modal title",onClose:t(()=>n(!1),"onClose"),sticky:!1}),e.jsx(h,{children:e.jsxs(c,{children:[e.jsx("p",{children:"Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus."}),e.jsx("p",{children:"Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et."}),e.jsx("p",{children:"Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros."}),e.jsx("p",{children:"Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod."}),e.jsx("p",{children:"Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus."}),e.jsx("p",{children:"Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et."}),e.jsx("p",{children:"Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros."}),e.jsx("p",{children:"Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod."})]})})]})]})},"NonStickyHeader"),N={render:t(s=>{const[a,n]=i.useState(!0);return e.jsxs(L,{padding:4,children:[e.jsx(r,{onClick:t(()=>n(!0),"onClick"),children:"Open modal"}),e.jsxs(d,{"aria-label":"Modal title",...s,open:a,onClose:t(()=>n(!1),"onClose"),variant:"full",children:[e.jsx(v,{title:"Modal title",onClose:t(()=>n(!1),"onClose")}),e.jsx(h,{children:e.jsx("p",{children:"Modal content."})})]})]})},"render")},P=t(s=>{const[a,n]=i.useState(!0),[o,l]=i.useState({smsAlerts:!0,phone:"99005544"}),y=t(p=>{const{type:b,checked:q,name:m,value:x}=p.target;l(b==="checkbox"?u=>({...u,[m]:q}):u=>({...u,[m]:x}))},"onChange");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:t(()=>n(!0),"onClick"),children:"Open modal"}),e.jsxs(d,{"aria-label":"Bergen Bar",...s,open:a,onClose:t(()=>n(!1),"onClose"),children:[e.jsx(v,{icon:{type:"company",name:"Bergen Bar"},title:"Bergen Bar",description:"Org nr. XXX XXX XXX",onClose:t(()=>n(!1),"onClose")}),e.jsxs(h,{children:[e.jsx(V,{...s,...o,onChange:y}),e.jsxs(g,{children:[e.jsx(r,{children:"Lagre og avslutt"}),e.jsx(r,{variant:"outline",children:"Avbryt"})]})]})]})]})},"CompanyModal"),O=t(s=>{const[a,n]=i.useState(!0),[o,l]=i.useState({smsAlerts:!0,phone:"99005544"}),y=t(p=>{const{type:b,checked:q,name:m,value:x}=p.target;l(b==="checkbox"?u=>({...u,[m]:q}):u=>({...u,[m]:x}))},"onChange");return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:t(()=>n(!0),"onClick"),children:"Open modal"}),e.jsxs(d,{"aria-label":"Varslinger",...s,open:a,onClose:t(()=>n(!1),"onClose"),children:[e.jsx(v,{icon:_,title:"Varslinger",onClose:t(()=>n(!1),"onClose")}),e.jsxs(h,{children:[e.jsx(V,{...s,...o,onChange:y}),e.jsxs(g,{children:[e.jsx(r,{children:"Lagre og avslutt"}),e.jsx(r,{variant:"outline",children:"Avbryt"})]})]})]})]})},"SettingsModal"),w=t(s=>{const[a,n]=i.useState(!0);return e.jsxs(e.Fragment,{children:[e.jsx(r,{onClick:t(()=>n(!0),"onClick"),children:"Open modal"}),e.jsxs(d,{"aria-label":"Varslinger",...s,open:a,onClose:t(()=>n(!1),"onClose"),children:[e.jsx(v,{icon:R,title:"Varslinger",onClose:t(()=>n(!1),"onClose")}),e.jsxs(h,{children:[e.jsxs(c,{size:"sm",children:[e.jsx("p",{children:"Hvis det har skjedd endringer i informasjonen som er registrert på selskapet, må du melde fra om dette i Samordnet registermelding."}),e.jsxs("p",{children:["Samordet registermelding finner du på ",e.jsx("a",{href:"https://brreg.no/",children:"brreg.no"}),"."]})]}),e.jsx(g,{size:"md",children:e.jsxs(r,{variant:"outline",children:[e.jsx(I,{}),e.jsx("span",{children:"Samordnet registermelding"})]})})]})]})," "]})},"ExternalModal");T.__docgenInfo={description:"",methods:[],displayName:"Default",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""},closeTitle:{required:!1,tsType:{name:"string"},description:""},dismissable:{required:!1,tsType:{name:"boolean"},description:""}}};S.__docgenInfo={description:"",methods:[],displayName:"Dismissable",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""},closeTitle:{required:!1,tsType:{name:"string"},description:""},dismissable:{required:!1,tsType:{name:"boolean"},description:""}}};C.__docgenInfo={description:"",methods:[],displayName:"ConfirmDialog"};j.__docgenInfo={description:"",methods:[],displayName:"DangerDialog"};B.__docgenInfo={description:"",methods:[],displayName:"ConfirmDismissDialog"};M.__docgenInfo={description:"",methods:[],displayName:"OptionsDialog"};k.__docgenInfo={description:"",methods:[],displayName:"Content",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""}}};D.__docgenInfo={description:"",methods:[],displayName:"NonStickyHeader",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""}}};P.__docgenInfo={description:"",methods:[],displayName:"CompanyModal",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""}}};O.__docgenInfo={description:"",methods:[],displayName:"SettingsModal",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""}}};w.__docgenInfo={description:"",methods:[],displayName:"ExternalModal",props:{open:{required:!0,tsType:{name:"boolean"},description:""},onClose:{required:!0,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},closedBy:{required:!1,tsType:{name:"union",raw:"'any' | 'closerequest' | 'none'",elements:[{name:"literal",value:"'any'"},{name:"literal",value:"'closerequest'"},{name:"literal",value:"'none'"}]},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},backdropColor:{required:!1,tsType:{name:"union",raw:"'transparent' | 'inherit'",elements:[{name:"literal",value:"'transparent'"},{name:"literal",value:"'inherit'"}]},description:""},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'content' | 'full'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'content'"},{name:"literal",value:"'full'"}]},description:""},height:{required:!1,tsType:{name:"union",raw:"'auto' | 'full'",elements:[{name:"literal",value:"'auto'"},{name:"literal",value:"'full'"}]},description:""},size:{required:!1,tsType:{name:"SectionProps['size']",raw:"SectionProps['size']"},description:""},color:{required:!1,tsType:{name:"SectionProps['color']",raw:"SectionProps['color']"},description:""},padding:{required:!1,tsType:{name:"SectionProps['padding']",raw:"SectionProps['padding']"},description:""},spacing:{required:!1,tsType:{name:"SectionProps['spacing']",raw:"SectionProps['spacing']"},description:""},title:{required:!1,tsType:{name:"string"},description:""},"aria-label":{required:!1,tsType:{name:"string"},description:""}}};const he=["Default","Dismissable","ConfirmDialog","DangerDialog","ConfirmDismissDialog","OptionsDialog","Content","NonStickyHeader","Full","CompanyModal","SettingsModal","ExternalModal"];T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(args: ModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <Modal aria-label="Title" {...args} open={open} onClose={onToggle}>
        <Heading size="xl">Title</Heading>
        <Typography>
          <p>Modal content.</p>
        </Typography>
      </Modal>
    </>;
}`,...T.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`(args: ModalProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <Modal aria-label="Title" {...args} open={open} onClose={onToggle} dismissable>
        <Heading size="xl">Title</Heading>
        <Typography>
          <p>Modal content.</p>
        </Typography>
      </Modal>
    </>;
}`,...S.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <Modal aria-label="Før du går videre ..." open={open} onClose={onToggle} closedBy="none">
        <Typography>
          <h1>Før du går videre ...</h1>
          <p>Du forlater nå Altinn og går over til Skatteetaten.</p>
        </Typography>
        <ButtonGroup>
          <Button onClick={onToggle}>Fint, fortsett</Button>
          <Button onClick={onToggle} variant="outline">
            Nei, avbryt
          </Button>
        </ButtonGroup>
      </Modal>
    </>;
}`,...C.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <Modal aria-label="Vent litt!" open={open} onClose={onToggle} closedBy="none">
        <Typography>
          <h1>Vent litt!</h1>
          <p>Er du sikker på at du vil slette hele innboksen din?</p>
        </Typography>
        <ButtonGroup>
          <Button onClick={onToggle} variant="outline">
            Nei, avbryt
          </Button>
          <Button onClick={onToggle} color="danger">
            Ja, gå videre
          </Button>
        </ButtonGroup>
      </Modal>
    </>;
}`,...j.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <Modal aria-label="Vent litt!" open={open} onClose={onToggle}>
        <Typography>
          <h1>Vent litt!</h1>
          <p>Er du sikker på at du vil slette hele innboksen din?</p>
        </Typography>
        <Checkbox label="Ikke vis dette igjen" />
        <ButtonGroup>
          <Button>Ja, gå videre</Button>
          <Button variant="outline">Nei, absolutt ikke</Button>
        </ButtonGroup>
      </Modal>
    </>;
}`,...B.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => {
  const [open, setOpen] = useState<boolean>(true);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  const [formData, setFormData] = useState({
    smsAlerts: false
  });
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      type,
      checked,
      name,
      value
    } = e.target;
    if (type === 'checkbox') {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: checked
        };
      });
    } else {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: value
        };
      });
    }
  };
  return <>
      <Button onClick={onToggle}>Open modal</Button>
      <Modal aria-label="Før du går videre ..." open={open} onClose={onToggle}>
        <Typography>
          <h1>Før du går videre ...</h1>
          <p>
            Vi mangler varslingsadresser for <strong>Bergen bar</strong>.
          </p>
          <p>Legg inn en bedriftens e-post og evt. et telefonnummer for å motta varslinger om nytt innhold.</p>
        </Typography>

        <Fieldset size="sm">
          <TextField label="E-postadresse for varslinger" name="email" placeholder="E-postadresse" />
          <Switch onChange={onChange} label="Varsle på SMS" name="smsAlerts" value="sms" />
          {formData?.smsAlerts && <TextField name="sms" placeholder="Mobiltelefon" />}
        </Fieldset>

        <ButtonGroup>
          <Button>Lagre og gå videre</Button>
          <Button variant="outline">Hopp over</Button>
        </ButtonGroup>
      </Modal>
    </>;
}`,...M.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
  const [open, setOpen] = useState<boolean>(true);
  return <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <ModalBase aria-label="Modal title" {...args} open={open} onClose={() => setOpen(false)} variant="content">
        <ModalHeader title="Modal title" onClose={() => setOpen(false)} />
        <ModalBody>
          <Typography>
            <p>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam
              quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec
              id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo,
              tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.
            </p>
            <p>
              Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis
              euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel
              scelerisque nisl consectetur et.
            </p>
            <p>
              Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.
              Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum
              at eros.
            </p>

            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis
              euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis
              dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.
            </p>
            <p>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam
              quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec
              id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo,
              tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.
            </p>
            <p>
              Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis
              euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel
              scelerisque nisl consectetur et.
            </p>
            <p>
              Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.
              Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum
              at eros.
            </p>

            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis
              euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis
              dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.
            </p>
          </Typography>
        </ModalBody>
      </ModalBase>
    </>;
}`,...k.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
  const [open, setOpen] = useState<boolean>(true);
  return <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <ModalBase aria-label="Modal title" {...args} open={open} onClose={() => setOpen(false)} variant="content">
        <ModalHeader title="Modal title" onClose={() => setOpen(false)} sticky={false} />
        <ModalBody>
          <Typography>
            <p>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam
              quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec
              id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo,
              tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.
            </p>
            <p>
              Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis
              euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel
              scelerisque nisl consectetur et.
            </p>
            <p>
              Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.
              Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum
              at eros.
            </p>

            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis
              euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis
              dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.
            </p>
            <p>
              Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam
              quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec
              id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo,
              tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.
            </p>
            <p>
              Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque
              penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis
              euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel
              scelerisque nisl consectetur et.
            </p>
            <p>
              Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper.
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper.
              Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum
              at eros.
            </p>

            <p>
              Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis
              euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis
              dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.
            </p>
          </Typography>
        </ModalBody>
      </ModalBase>
    </>;
}`,...D.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args: ModalBaseProps) => {
    const [open, setOpen] = useState<boolean>(true);
    return <Flex padding={4}>
        <Button onClick={() => setOpen(true)}>Open modal</Button>
        <ModalBase aria-label="Modal title" {...args} open={open} onClose={() => setOpen(false)} variant="full">
          <ModalHeader title="Modal title" onClose={() => setOpen(false)} />
          <ModalBody>
            <p>Modal content.</p>
          </ModalBody>
        </ModalBase>
      </Flex>;
  }
}`,...N.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const [formData, setFormData] = useState({
    smsAlerts: true,
    phone: '99005544'
  });
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      type,
      checked,
      name,
      value
    } = e.target;
    if (type === 'checkbox') {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: checked
        };
      });
    } else {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: value
        };
      });
    }
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <ModalBase aria-label="Bergen Bar" {...args} open={open} onClose={() => setOpen(false)}>
        <ModalHeader icon={{
        type: 'company',
        name: 'Bergen Bar'
      }} title="Bergen Bar" description="Org nr. XXX XXX XXX" onClose={() => setOpen(false)} />
        <ModalBody>
          <AccountNotificationSettings {...args} {...formData} onChange={onChange} />
          <ButtonGroup>
            <Button>Lagre og avslutt</Button>
            <Button variant="outline">Avbryt</Button>
          </ButtonGroup>
        </ModalBody>
      </ModalBase>
    </>;
}`,...P.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
  const [open, setOpen] = useState<boolean>(true);
  const [formData, setFormData] = useState({
    smsAlerts: true,
    phone: '99005544'
  });
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      type,
      checked,
      name,
      value
    } = e.target;
    if (type === 'checkbox') {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: checked
        };
      });
    } else {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: value
        };
      });
    }
  };
  return <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <ModalBase aria-label="Varslinger" {...args} open={open} onClose={() => setOpen(false)}>
        <ModalHeader icon={BellIcon} title="Varslinger" onClose={() => setOpen(false)} />
        <ModalBody>
          <AccountNotificationSettings {...args} {...formData} onChange={onChange} />
          <ButtonGroup>
            <Button>Lagre og avslutt</Button>
            <Button variant="outline">Avbryt</Button>
          </ButtonGroup>
        </ModalBody>
      </ModalBase>
    </>;
}`,...O.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
  const [open, setOpen] = useState<boolean>(true);
  return <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <ModalBase aria-label="Varslinger" {...args} open={open} onClose={() => setOpen(false)}>
        <ModalHeader icon={brreg} title="Varslinger" onClose={() => setOpen(false)} />
        <ModalBody>
          <Typography size="sm">
            <p>
              Hvis det har skjedd endringer i informasjonen som er registrert på selskapet, må du melde fra om dette i
              Samordnet registermelding.
            </p>
            <p>
              Samordet registermelding finner du på <a href="https://brreg.no/">brreg.no</a>.
            </p>
          </Typography>
          <ButtonGroup size="md">
            <Button variant="outline">
              <ExternalLinkIcon />
              <span>Samordnet registermelding</span>
            </Button>
          </ButtonGroup>
        </ModalBody>
      </ModalBase>{' '}
    </>;
}`,...w.parameters?.docs?.source}}};export{P as CompanyModal,C as ConfirmDialog,B as ConfirmDismissDialog,k as Content,j as DangerDialog,T as Default,S as Dismissable,w as ExternalModal,N as Full,D as NonStickyHeader,M as OptionsDialog,O as SettingsModal,he as __namedExportsOrder,ve as default};
