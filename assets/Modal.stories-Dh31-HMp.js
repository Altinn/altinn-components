import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,n,on as r,r as i}from"./iframe-DOKdghws.js";import{n as a,t as o}from"./Bell-Buo9FUNs.js";import{n as s,t as c}from"./ExternalLink-B8sMeoHS.js";import{n as l,t as u}from"./AccountNotificationSettings-2K4muUkC.js";import{n as d,t as f}from"./Fieldset-D2KLPlAu.js";import{n as p,t as m}from"./Checkbox-CyE1CSrG.js";import{n as h,t as g}from"./Switch-DpA3X7-s.js";import{n as _,t as v}from"./TextField-CKNk03u_.js";import{n as y,t as b}from"./Typography-C2iqQGsh.js";import{n as x,t as S}from"./Heading-CnKffSVk.js";import{n as C,t as w}from"./ButtonGroup-HQU94gWk.js";import{n as T,t as E}from"./Flex-B_PdxzHn.js";import{a as D,i as O,n as k,o as A,r as j,t as M}from"./ModalBody-818SoV6Q.js";import{n as N,t as P}from"./Modal-BWLUyiQC.js";import{n as F,t as I}from"./brreg-ChTH36Eb.js";var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{L=t(),l(),i(),C(),p(),d(),T(),x(),N(),A(),k(),O(),h(),_(),y(),F(),a(),s(),R=r(),z={title:`Components/Modal`,component:D,args:{},parameters:{layout:`centered`}},B=e=>{let[t,r]=(0,L.useState)(!0),i=()=>{r(e=>!e)};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:i,children:`Open modal`}),(0,R.jsxs)(P,{"aria-label":`Title`,...e,open:t,onClose:i,children:[(0,R.jsx)(S,{size:`xl`,children:`Title`}),(0,R.jsx)(b,{children:(0,R.jsx)(`p`,{children:`Modal content.`})})]})]})},V=e=>{let[t,r]=(0,L.useState)(!0),i=()=>{r(e=>!e)};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:i,children:`Open modal`}),(0,R.jsxs)(P,{"aria-label":`Title`,...e,open:t,onClose:i,dismissable:!0,children:[(0,R.jsx)(S,{size:`xl`,children:`Title`}),(0,R.jsx)(b,{children:(0,R.jsx)(`p`,{children:`Modal content.`})})]})]})},H=()=>{let[e,t]=(0,L.useState)(!0),r=()=>{t(e=>!e)};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:r,children:`Open modal`}),(0,R.jsxs)(P,{"aria-label":`Før du går videre ...`,open:e,onClose:r,closedBy:`none`,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(`h1`,{children:`Før du går videre ...`}),(0,R.jsx)(`p`,{children:`Du forlater nå Altinn og går over til Skatteetaten.`})]}),(0,R.jsxs)(w,{children:[(0,R.jsx)(n,{onClick:r,children:`Fint, fortsett`}),(0,R.jsx)(n,{onClick:r,variant:`outline`,children:`Nei, avbryt`})]})]})]})},U=()=>{let[e,t]=(0,L.useState)(!0),r=()=>{t(e=>!e)};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:r,children:`Open modal`}),(0,R.jsxs)(P,{"aria-label":`Vent litt!`,open:e,onClose:r,closedBy:`none`,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(`h1`,{children:`Vent litt!`}),(0,R.jsx)(`p`,{children:`Er du sikker på at du vil slette hele innboksen din?`})]}),(0,R.jsxs)(w,{children:[(0,R.jsx)(n,{onClick:r,variant:`outline`,children:`Nei, avbryt`}),(0,R.jsx)(n,{onClick:r,color:`danger`,children:`Ja, gå videre`})]})]})]})},W=()=>{let[e,t]=(0,L.useState)(!0),r=()=>{t(e=>!e)};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:r,children:`Open modal`}),(0,R.jsxs)(P,{"aria-label":`Vent litt!`,open:e,onClose:r,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(`h1`,{children:`Vent litt!`}),(0,R.jsx)(`p`,{children:`Er du sikker på at du vil slette hele innboksen din?`})]}),(0,R.jsx)(m,{label:`Ikke vis dette igjen`}),(0,R.jsxs)(w,{children:[(0,R.jsx)(n,{children:`Ja, gå videre`}),(0,R.jsx)(n,{variant:`outline`,children:`Nei, absolutt ikke`})]})]})]})},G=()=>{let[e,t]=(0,L.useState)(!0),r=()=>{t(e=>!e)},[i,a]=(0,L.useState)({smsAlerts:!1});return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:r,children:`Open modal`}),(0,R.jsxs)(P,{"aria-label":`Før du går videre ...`,open:e,onClose:r,children:[(0,R.jsxs)(b,{children:[(0,R.jsx)(`h1`,{children:`Før du går videre ...`}),(0,R.jsxs)(`p`,{children:[`Vi mangler varslingsadresser for `,(0,R.jsx)(`strong`,{children:`Bergen bar`}),`.`]}),(0,R.jsx)(`p`,{children:`Legg inn en bedriftens e-post og evt. et telefonnummer for å motta varslinger om nytt innhold.`})]}),(0,R.jsxs)(f,{size:`sm`,children:[(0,R.jsx)(v,{label:`E-postadresse for varslinger`,name:`email`,placeholder:`E-postadresse`}),(0,R.jsx)(g,{onChange:e=>{let{type:t,checked:n,name:r,value:i}=e.target;a(t===`checkbox`?e=>({...e,[r]:n}):e=>({...e,[r]:i}))},label:`Varsle på SMS`,name:`smsAlerts`,value:`sms`}),i?.smsAlerts&&(0,R.jsx)(v,{name:`sms`,placeholder:`Mobiltelefon`})]}),(0,R.jsxs)(w,{children:[(0,R.jsx)(n,{children:`Lagre og gå videre`}),(0,R.jsx)(n,{variant:`outline`,children:`Hopp over`})]})]})]})},K=e=>{let[t,r]=(0,L.useState)(!0);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:()=>r(!0),children:`Open modal`}),(0,R.jsxs)(D,{"aria-label":`Modal title`,...e,open:t,onClose:()=>r(!1),variant:`content`,children:[(0,R.jsx)(j,{title:`Modal title`,onClose:()=>r(!1)}),(0,R.jsx)(M,{children:(0,R.jsxs)(b,{children:[(0,R.jsx)(`p`,{children:`Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.`}),(0,R.jsx)(`p`,{children:`Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`}),(0,R.jsx)(`p`,{children:`Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.`}),(0,R.jsx)(`p`,{children:`Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.`}),(0,R.jsx)(`p`,{children:`Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.`}),(0,R.jsx)(`p`,{children:`Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`}),(0,R.jsx)(`p`,{children:`Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.`}),(0,R.jsx)(`p`,{children:`Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.`})]})})]})]})},q=e=>{let[t,r]=(0,L.useState)(!0);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:()=>r(!0),children:`Open modal`}),(0,R.jsxs)(D,{"aria-label":`Modal title`,...e,open:t,onClose:()=>r(!1),variant:`content`,children:[(0,R.jsx)(j,{title:`Modal title`,onClose:()=>r(!1),sticky:!1}),(0,R.jsx)(M,{children:(0,R.jsxs)(b,{children:[(0,R.jsx)(`p`,{children:`Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.`}),(0,R.jsx)(`p`,{children:`Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`}),(0,R.jsx)(`p`,{children:`Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.`}),(0,R.jsx)(`p`,{children:`Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.`}),(0,R.jsx)(`p`,{children:`Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Nullam quis risus eget urna mollis ornare vel eu leo. Donec ullamcorper nulla non metus auctor fringilla. Donec id elit non mi porta gravida at eget metus. Donec sed odio dui. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.`}),(0,R.jsx)(`p`,{children:`Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Vestibulum id ligula porta felis euismod semper. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.`}),(0,R.jsx)(`p`,{children:`Nullam quis risus eget urna mollis ornare vel eu leo. Vestibulum id ligula porta felis euismod semper. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.`}),(0,R.jsx)(`p`,{children:`Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Vestibulum id ligula porta felis euismod semper. Donec ullamcorper nulla non metus auctor fringilla. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Etiam porta sem malesuada magna mollis euismod.`})]})})]})]})},J={render:e=>{let[t,r]=(0,L.useState)(!0);return(0,R.jsxs)(E,{padding:4,children:[(0,R.jsx)(n,{onClick:()=>r(!0),children:`Open modal`}),(0,R.jsxs)(D,{"aria-label":`Modal title`,...e,open:t,onClose:()=>r(!1),variant:`full`,children:[(0,R.jsx)(j,{title:`Modal title`,onClose:()=>r(!1)}),(0,R.jsx)(M,{children:(0,R.jsx)(`p`,{children:`Modal content.`})})]})]})}},Y=e=>{let[t,r]=(0,L.useState)(!0),[i,a]=(0,L.useState)({smsAlerts:!0,phone:`99005544`}),o=e=>{let{type:t,checked:n,name:r,value:i}=e.target;a(t===`checkbox`?e=>({...e,[r]:n}):e=>({...e,[r]:i}))};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:()=>r(!0),children:`Open modal`}),(0,R.jsxs)(D,{"aria-label":`Bergen Bar`,...e,open:t,onClose:()=>r(!1),children:[(0,R.jsx)(j,{icon:{type:`company`,name:`Bergen Bar`},title:`Bergen Bar`,description:`Org nr. XXX XXX XXX`,onClose:()=>r(!1)}),(0,R.jsxs)(M,{children:[(0,R.jsx)(u,{...e,...i,onChange:o}),(0,R.jsxs)(w,{children:[(0,R.jsx)(n,{children:`Lagre og avslutt`}),(0,R.jsx)(n,{variant:`outline`,children:`Avbryt`})]})]})]})]})},X=e=>{let[t,r]=(0,L.useState)(!0),[i,a]=(0,L.useState)({smsAlerts:!0,phone:`99005544`}),s=e=>{let{type:t,checked:n,name:r,value:i}=e.target;a(t===`checkbox`?e=>({...e,[r]:n}):e=>({...e,[r]:i}))};return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:()=>r(!0),children:`Open modal`}),(0,R.jsxs)(D,{"aria-label":`Varslinger`,...e,open:t,onClose:()=>r(!1),children:[(0,R.jsx)(j,{icon:o,title:`Varslinger`,onClose:()=>r(!1)}),(0,R.jsxs)(M,{children:[(0,R.jsx)(u,{...e,...i,onChange:s}),(0,R.jsxs)(w,{children:[(0,R.jsx)(n,{children:`Lagre og avslutt`}),(0,R.jsx)(n,{variant:`outline`,children:`Avbryt`})]})]})]})]})},Z=e=>{let[t,r]=(0,L.useState)(!0);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(n,{onClick:()=>r(!0),children:`Open modal`}),(0,R.jsxs)(D,{"aria-label":`Varslinger`,...e,open:t,onClose:()=>r(!1),children:[(0,R.jsx)(j,{icon:I,title:`Varslinger`,onClose:()=>r(!1)}),(0,R.jsxs)(M,{children:[(0,R.jsxs)(b,{size:`sm`,children:[(0,R.jsx)(`p`,{children:`Hvis det har skjedd endringer i informasjonen som er registrert på selskapet, må du melde fra om dette i Samordnet registermelding.`}),(0,R.jsxs)(`p`,{children:[`Samordet registermelding finner du på `,(0,R.jsx)(`a`,{href:`https://brreg.no/`,children:`brreg.no`}),`.`]})]}),(0,R.jsx)(w,{size:`md`,children:(0,R.jsxs)(n,{variant:`outline`,children:[(0,R.jsx)(c,{}),(0,R.jsx)(`span`,{children:`Samordnet registermelding`})]})})]})]}),` `]})},B.__docgenInfo={description:``,methods:[],displayName:`Default`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``},closeTitle:{required:!1,tsType:{name:`string`},description:``},dismissable:{required:!1,tsType:{name:`boolean`},description:``}}},V.__docgenInfo={description:``,methods:[],displayName:`Dismissable`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``},closeTitle:{required:!1,tsType:{name:`string`},description:``},dismissable:{required:!1,tsType:{name:`boolean`},description:``}}},H.__docgenInfo={description:``,methods:[],displayName:`ConfirmDialog`},U.__docgenInfo={description:``,methods:[],displayName:`DangerDialog`},W.__docgenInfo={description:``,methods:[],displayName:`ConfirmDismissDialog`},G.__docgenInfo={description:``,methods:[],displayName:`OptionsDialog`},K.__docgenInfo={description:``,methods:[],displayName:`Content`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``}}},q.__docgenInfo={description:``,methods:[],displayName:`NonStickyHeader`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``}}},Y.__docgenInfo={description:``,methods:[],displayName:`CompanyModal`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``}}},X.__docgenInfo={description:``,methods:[],displayName:`SettingsModal`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``}}},Z.__docgenInfo={description:``,methods:[],displayName:`ExternalModal`,props:{open:{required:!0,tsType:{name:`boolean`},description:``},onClose:{required:!0,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},closedBy:{required:!1,tsType:{name:`union`,raw:`'any' | 'closerequest' | 'none'`,elements:[{name:`literal`,value:`'any'`},{name:`literal`,value:`'closerequest'`},{name:`literal`,value:`'none'`}]},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},backdropColor:{required:!1,tsType:{name:`union`,raw:`'transparent' | 'inherit'`,elements:[{name:`literal`,value:`'transparent'`},{name:`literal`,value:`'inherit'`}]},description:``},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'content' | 'full'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'content'`},{name:`literal`,value:`'full'`}]},description:``},height:{required:!1,tsType:{name:`union`,raw:`'auto' | 'full'`,elements:[{name:`literal`,value:`'auto'`},{name:`literal`,value:`'full'`}]},description:``},size:{required:!1,tsType:{name:`SectionProps['size']`,raw:`SectionProps['size']`},description:``},color:{required:!1,tsType:{name:`SectionProps['color']`,raw:`SectionProps['color']`},description:``},padding:{required:!1,tsType:{name:`SectionProps['padding']`,raw:`SectionProps['padding']`},description:``},spacing:{required:!1,tsType:{name:`SectionProps['spacing']`,raw:`SectionProps['spacing']`},description:``},title:{required:!1,tsType:{name:`string`},description:``},"aria-label":{required:!1,tsType:{name:`string`},description:``}}},Q=[`Default`,`Dismissable`,`ConfirmDialog`,`DangerDialog`,`ConfirmDismissDialog`,`OptionsDialog`,`Content`,`NonStickyHeader`,`Full`,`CompanyModal`,`SettingsModal`,`ExternalModal`],B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`(args: ModalProps) => {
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
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`(args: ModalProps) => {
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
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`() => {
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
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`() => {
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
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`() => {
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
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`() => {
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
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`(args: ModalBaseProps) => {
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
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as CompanyModal,H as ConfirmDialog,W as ConfirmDismissDialog,K as Content,U as DangerDialog,B as Default,V as Dismissable,Z as ExternalModal,J as Full,q as NonStickyHeader,G as OptionsDialog,X as SettingsModal,Q as __namedExportsOrder,z as default};