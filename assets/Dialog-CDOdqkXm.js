import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,Vt as i,on as a,qt as o}from"./iframe-DOKdghws.js";import{s,t as c}from"./DialogBody.stories-D0q3vx0k.js";import{r as l,t as u}from"./Dialog.stories-Ce23HB_4.js";import{n as d,o as f}from"./DialogHeader.stories-D8wgGLuX.js";import{i as p,r as m,t as h}from"./DialogHistory.stories-A0uzVa6k.js";function g(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...o(),...e.components};return(0,v.jsxs)(v.Fragment,{children:[(0,v.jsx)(r,{title:`Inbox/Dialog`}),`
`,(0,v.jsx)(t.h1,{id:`anatomy-of-a-dialog`,children:`Anatomy of a dialog`}),`
`,(0,v.jsx)(t.p,{children:`A full dialog is built up of a header and a body, and depending on the content of the dialog, potentially a history part and a list of transmissions. Metadata is split and presented in relation to different parts of the dialog.`}),`
`,(0,v.jsx)(t.h2,{id:`dialogheader`,children:`DialogHeader`}),`
`,(0,v.jsxs)(t.p,{children:[`The header introduces the dialog with a `,(0,v.jsx)(t.code,{children:`title`}),` and an optional a `,(0,v.jsx)(t.code,{children:`status`}),` and due date.`]}),`
`,(0,v.jsx)(i,{of:d}),`
`,(0,v.jsx)(t.h2,{id:`dialogbody`,children:`DialogBody`}),`
`,(0,v.jsxs)(t.p,{children:[`The body is the main part of a dialog, including the `,(0,v.jsx)(t.code,{children:`summary`}),` potential `,(0,v.jsx)(t.code,{children:`attachments`}),` and/or one or more calls to `,(0,v.jsx)(t.code,{children:`actions`}),`. Content is introduced with a timestamp and highlighted with a border, pointing from the senders avatar, indicating the origin of the content and that it could be part of a timeline.`]}),`
`,(0,v.jsx)(i,{of:c}),`
`,(0,v.jsx)(t.h2,{id:`dialoghistory`,children:`DialogHistory`}),`
`,(0,v.jsx)(t.p,{children:`The history is a curated list of activities and/or transmissions that has happened in the past, informing the user of important events that has led to the current state of the dialog.`}),`
`,(0,v.jsx)(i,{of:h}),`
`,(0,v.jsx)(t.p,{children:`List of transmissions:`}),`
`,(0,v.jsx)(i,{of:m}),`
`,(0,v.jsx)(t.h2,{id:`putting-it-together`,children:`Putting it together`}),`
`,(0,v.jsx)(t.p,{children:`A dialog is made up by the header, body and history. Potential additional information and contact information is displayed below.`}),`
`,(0,v.jsx)(i,{of:u})]})}function _(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,v.jsx)(t,{...e,children:(0,v.jsx)(g,{...e})}):g(e)}var v;function y(){return(y=e((()=>{v=a(),n(),t(),l(),f(),s(),p()})))()}y();export{_ as default};