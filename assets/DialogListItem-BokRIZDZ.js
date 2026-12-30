import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gt as t,Kt as n,Ut as r,Vt as i,on as a,qt as o}from"./iframe-DOKdghws.js";import{_ as s,a as c,c as l,d as u,f as d,g as f,h as p,i as m,l as h,m as g,n as _,o as v,p as y,r as b,s as x,t as S,u as C,v as w,y as T}from"./DialogListItem.stories-FkUQ0tpn.js";function E(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,...o(),...e.components};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)(r,{of:m}),`
`,(0,O.jsx)(t.h1,{id:`dialog-list-item`,children:`Dialog list item`}),`
`,(0,O.jsxs)(t.p,{children:[`In list views dialogs represent an excerpt of the full dialog and must include a `,(0,O.jsx)(t.code,{children:`title`}),` and a `,(0,O.jsx)(t.code,{children:`summary`}),`, as well as a timestamp representing when the dialog was created or updated. The `,(0,O.jsx)(t.code,{children:`sender`}),` of the dialog is presented with their avatar, and
the `,(0,O.jsx)(t.code,{children:`recipient`}),` is included to emphasise which actor the dialog belongs to.`]}),`
`,(0,O.jsx)(i,{of:b}),`
`,(0,O.jsx)(t.h2,{id:`multiple-recipients`,children:`Multiple recipients`}),`
`,(0,O.jsx)(t.p,{children:`In list views including more than a single recipient, both sender and recipient avatars should be presented to make it easier to distingish between dialogs.`}),`
`,(0,O.jsx)(i,{of:x}),`
`,(0,O.jsx)(t.h2,{id:`signals-for-new-and-unread-dialogs`,children:`Signals for new and unread dialogs`}),`
`,(0,O.jsx)(t.p,{children:`New dialogs are unseen until they have been opened by the current user. In list views, new dialogs are indicated using three clues; it has a coloured border, a stronger title weight and a small badge, emphasising that the dialog has unopened content. When a dialog is opened the dialog the border and title weight is neutralised, but the badge might remain if some content is unopened.`}),`
`,(0,O.jsxs)(t.p,{children:[`The coloured border and title weight are triggered by the `,(0,O.jsx)(t.code,{children:`unread`}),` property, while the badge is displayed if the dialog has a `,(0,O.jsx)(t.code,{children:`badge`}),` property.`]}),`
`,(0,O.jsx)(i,{of:w}),`
`,(0,O.jsx)(t.p,{children:`Dialogs that have been opened, but still have unread content, are indicated using a badge.`}),`
`,(0,O.jsx)(i,{of:s}),`
`,(0,O.jsxs)(t.p,{children:[`When a dialog is marked as unread, the `,(0,O.jsx)(t.code,{children:`unread`}),` property should be set to true, adding the coloured border and strong title. This is useful in cases where a user has opened a dialog, but later wants to return to it,
or indicate for others that the dialog is important.`]}),`
`,(0,O.jsx)(i,{of:h}),`
`,(0,O.jsx)(t.h2,{id:`seen-by`,children:`Seen by`}),`
`,(0,O.jsx)(t.p,{children:`When a dialog is opened, it is marked as seen by the end user.`}),`
`,(0,O.jsx)(i,{of:d}),`
`,(0,O.jsx)(t.p,{children:`In shared inboxes, multiple people might have seen the dialog.`}),`
`,(0,O.jsx)(i,{of:y}),`
`,(0,O.jsx)(t.h2,{id:`requires-attention-in-progress-completed`,children:`Requires attention, in progress, completed`}),`
`,(0,O.jsx)(t.p,{children:`Dialogs can have different statuses, representing different states of a dialog.`}),`
`,(0,O.jsxs)(t.p,{children:[`The inbox will include dialogs with four different statuses; `,(0,O.jsx)(t.code,{children:`new`}),`, `,(0,O.jsx)(t.code,{children:`requires-attention`}),`, `,(0,O.jsx)(t.code,{children:`in-progress`}),` and `,(0,O.jsx)(t.code,{children:`completed`}),`. Dialogs with status `,(0,O.jsx)(t.code,{children:`new`}),` have no particular label, while the other statuses are highlighted using a label next to the timestamp.`]}),`
`,(0,O.jsxs)(t.p,{children:[`The most prominent status is `,(0,O.jsx)(t.code,{children:`requires-attention`}),`, representing a state where an action needs to happen before a process can continue. Other statuses include `,(0,O.jsx)(t.code,{children:`in-progress`}),`, and `,(0,O.jsx)(t.code,{children:`completed`}),`, indicating that a dialog in a waiting state, or that it has reached a conclusion.`]}),`
`,(0,O.jsx)(i,{of:u}),`
`,(0,O.jsx)(i,{of:l}),`
`,(0,O.jsx)(i,{of:_}),`
`,(0,O.jsx)(t.h2,{id:`drafts`,children:`Drafts`}),`
`,(0,O.jsxs)(t.p,{children:[`Dialogs that contain drafts are indicated using the `,(0,O.jsx)(t.code,{children:`draftsLabel`}),`. A draft can be a dialog initiated by the user, by filling out a form.`]}),`
`,(0,O.jsx)(i,{of:c}),`
`,(0,O.jsx)(t.p,{children:`In the future a draft might be part of a process where the user has not yet completed a reply.`}),`
`,(0,O.jsx)(i,{of:v}),`
`,(0,O.jsx)(t.p,{children:`These types of dialogs should be mapped to the "Drafts" folders.`}),`
`,(0,O.jsx)(t.h2,{id:`outgoing-and-incoming-transmissions`,children:`Outgoing and incoming transmissions`}),`
`,(0,O.jsxs)(t.p,{children:[`Dialogs containing transmissions should include metadata indicating how many transmissions have been sent or received. Use the `,(0,O.jsx)(t.code,{children:`sentCount`}),` and `,(0,O.jsx)(t.code,{children:`receivedCount`}),` properties to indicate how many transmissions have been sent or received, respectively.`]}),`
`,(0,O.jsx)(t.p,{children:`A dialog including a single outogoing transmission:`}),`
`,(0,O.jsx)(i,{of:g}),`
`,(0,O.jsx)(t.p,{children:`A dialog including a incoming transmission:`}),`
`,(0,O.jsx)(i,{of:C}),`
`,(0,O.jsx)(t.p,{children:`Dialog with transmissions, but without summary and status.`}),`
`,(0,O.jsx)(i,{of:p}),`
`,(0,O.jsx)(t.h2,{id:`archived-and-trashed`,children:`Archived and trashed`}),`
`,(0,O.jsx)(t.p,{children:`To clean up the inbox, users can move dialogs to archived or trashed. Archived dialogs should be mapped to the "Archived" folder, while trashed dialogs should be mapped to the "Trash" folder.`}),`
`,(0,O.jsx)(i,{of:S}),`
`,(0,O.jsx)(i,{of:f})]})}function D(e={}){let{wrapper:t}={...o(),...e.components};return t?(0,O.jsx)(t,{...e,children:(0,O.jsx)(E,{...e})}):E(e)}var O;function k(){return(k=e((()=>{O=a(),n(),t(),T()})))()}k();export{D as default};