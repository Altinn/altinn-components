var a=Object.defineProperty;var s=(n,i)=>a(n,"name",{value:i,configurable:!0});import{ah as o,a7 as e,r as d,C as t}from"./iframe-C66-Y8Qg.js";import{a as h,D as l,G as p,h as c,U as m,M as u,S as g,e as x,d as j,I as f,C as b,b as w,c as v,f as y,R as D,T as A,A as C,g as T}from"./DialogListItem.stories-TB6VKj7-.js";import"./DialogMetadata.stories-Dq3OkL3D.js";import"./preload-helper-Cc2_yIPf.js";import"./skatt-Eb53q4vT.js";import"./contextMenu-BNI7eOd-.js";import"./Checkmark-DZAB9K_a.js";import"./ArrowRedo-DCLaGcKg.js";import"./EyeClosed-orbvGpHl.js";import"./Eye-CR9xNa9z.js";import"./Archive-DFdqAbUQ.js";import"./Trash-DHRpm39b.js";import"./ClockDashed-CNrlYO8-.js";import"./MetaItem-C_F8C2Rf.js";import"./ProgressIcon-DOGnhXII.js";import"./Avatar-BqbvlXcW.js";import"./AvatarGroup-CZANyuUw.js";import"./Tooltip-DXxx8lTP.js";import"./List-kGkhRxhH.js";import"./Flex-BV_SHGZz.js";import"./ListItem-C1LsBC3q.js";import"./Input-CZ4-SwEF.js";import"./Badge-CuQqBuVW.js";import"./Heading-CyI0sZPN.js";import"./useHighlightedText-BeWjtLO_.js";import"./ChevronUp-BtgdC1sV.js";import"./ChevronDown-C1GJLmNO.js";import"./ChevronRight-BBpk_NGO.js";import"./seenByLog-9sbnLyZl.js";import"./DialogListItem-Cmo-V9Xc.js";import"./ItemBase-9QXqnP0u.js";import"./ItemLink-x2mENNXm.js";import"./DialogByline-lXMySSuS.js";import"./Byline-DJyPa3Ng.js";import"./ItemControls-B5N4adFd.js";import"./DialogMetadata-BxiP68nF.js";import"./DialogStatus-D4rvC0Zz.js";import"./Paperclip-dYNo8l3O.js";import"./Files-BvBIuvbm.js";import"./MetaBase-D1PXoCfh.js";import"./ContextMenu-BS496JCC.js";import"./useDropdownMenuController-Cf51fQBZ.js";import"./useIsDesktop-DlFlwnlx.js";import"./Dropdown-BZtOx1v6.js";import"./SearchField-RoXeZFTG.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-CWRulK8y.js";import"./MenuListItem-DT5RhXlh.js";import"./MenuListDivider-DLtj0r7I.js";import"./MenuItem-Bdt-GhdB.js";import"./CheckboxUncheckedIcon-CwvV0JGG.js";import"./RadioUncheckedIcon-G_itYChx.js";import"./ItemMedia-DT_lYFGx.js";import"./ItemLabel-Cj1-Ixfo.js";import"./FieldBase-CXIeCdir.js";import"./Typography-akkBnW_9.js";import"./Field-CCB_q6Y3.js";import"./Label-BLM_2o4a.js";import"./useMenu-2AeoDgYq.js";import"./InformationSquare-DCt3N9jY.js";function r(n){const i={code:"code",h1:"h1",h2:"h2",p:"p",...o(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:h}),`
`,e.jsx(i.h1,{id:"dialog-list-item",children:"Dialog list item"}),`
`,e.jsxs(i.p,{children:["In list views dialogs represent an excerpt of the full dialog and must include a ",e.jsx(i.code,{children:"title"})," and a ",e.jsx(i.code,{children:"summary"}),", as well as a timestamp representing when the dialog was created or updated. The ",e.jsx(i.code,{children:"sender"}),` of the dialog is presented with their avatar, and
the `,e.jsx(i.code,{children:"recipient"})," is included to emphasise which actor the dialog belongs to."]}),`
`,e.jsx(t,{of:l}),`
`,e.jsx(i.h2,{id:"multiple-recipients",children:"Multiple recipients"}),`
`,e.jsx(i.p,{children:"In list views including more than a single recipient, both sender and recipient avatars should be presented to make it easier to distingish between dialogs."}),`
`,e.jsx(t,{of:p}),`
`,e.jsx(i.h2,{id:"signals-for-new-and-unread-dialogs",children:"Signals for new and unread dialogs"}),`
`,e.jsx(i.p,{children:"New dialogs are unseen until they have been opened by the current user. In list views, new dialogs are indicated using three clues; it has a coloured border, a stronger title weight and a small badge, emphasising that the dialog has unopened content. When a dialog is opened the dialog the border and title weight is neutralised, but the badge might remain if some content is unopened."}),`
`,e.jsxs(i.p,{children:["The coloured border and title weight are triggered by the ",e.jsx(i.code,{children:"unread"})," property, while the badge is displayed if the dialog has a ",e.jsx(i.code,{children:"badge"})," property."]}),`
`,e.jsx(t,{of:c}),`
`,e.jsx(i.p,{children:"Dialogs that have been opened, but still have unread content, are indicated using a badge."}),`
`,e.jsx(t,{of:m}),`
`,e.jsxs(i.p,{children:["When a dialog is marked as unread, the ",e.jsx(i.code,{children:"unread"}),` property should be set to true, adding the coloured border and strong title. This is useful in cases where a user has opened a dialog, but later wants to return to it,
or indicate for others that the dialog is important.`]}),`
`,e.jsx(t,{of:u}),`
`,e.jsx(i.h2,{id:"seen-by",children:"Seen by"}),`
`,e.jsx(i.p,{children:"When a dialog is opened, it is marked as seen by the end user."}),`
`,e.jsx(t,{of:g}),`
`,e.jsx(i.p,{children:"In shared inboxes, multiple people might have seen the dialog."}),`
`,e.jsx(t,{of:x}),`
`,e.jsx(i.h2,{id:"requires-attention-in-progress-completed",children:"Requires attention, in progress, completed"}),`
`,e.jsx(i.p,{children:"Dialogs can have different statuses, representing different states of a dialog."}),`
`,e.jsxs(i.p,{children:["The inbox will include dialogs with four different statuses; ",e.jsx(i.code,{children:"new"}),", ",e.jsx(i.code,{children:"requires-attention"}),", ",e.jsx(i.code,{children:"in-progress"})," and ",e.jsx(i.code,{children:"completed"}),". Dialogs with status ",e.jsx(i.code,{children:"new"})," have no particular label, while the other statuses are highlighted using a label next to the timestamp."]}),`
`,e.jsxs(i.p,{children:["The most prominent status is ",e.jsx(i.code,{children:"requires-attention"}),", representing a state where an action needs to happen before a process can continue. Other statuses include ",e.jsx(i.code,{children:"in-progress"}),", and ",e.jsx(i.code,{children:"completed"}),", indicating that a dialog in a waiting state, or that it has reached a conclusion."]}),`
`,e.jsx(t,{of:j}),`
`,e.jsx(t,{of:f}),`
`,e.jsx(t,{of:b}),`
`,e.jsx(i.h2,{id:"drafts",children:"Drafts"}),`
`,e.jsxs(i.p,{children:["Dialogs that contain drafts are indicated using the ",e.jsx(i.code,{children:"draftsLabel"}),". A draft can be a dialog initiated by the user, by filling out a form."]}),`
`,e.jsx(t,{of:w}),`
`,e.jsx(i.p,{children:"In the future a draft might be part of a process where the user has not yet completed a reply."}),`
`,e.jsx(t,{of:v}),`
`,e.jsx(i.p,{children:'These types of dialogs should be mapped to the "Drafts" folders.'}),`
`,e.jsx(i.h2,{id:"outgoing-and-incoming-transmissions",children:"Outgoing and incoming transmissions"}),`
`,e.jsxs(i.p,{children:["Dialogs containing transmissions should include metadata indicating how many transmissions have been sent or received. Use the ",e.jsx(i.code,{children:"sentCount"})," and ",e.jsx(i.code,{children:"receivedCount"})," properties to indicate how many transmissions have been sent or received, respectively."]}),`
`,e.jsx(i.p,{children:"A dialog including a single outogoing transmission:"}),`
`,e.jsx(t,{of:y}),`
`,e.jsx(i.p,{children:"A dialog including a incoming transmission:"}),`
`,e.jsx(t,{of:D}),`
`,e.jsx(i.p,{children:"Dialog with transmissions, but without summary and status."}),`
`,e.jsx(t,{of:A}),`
`,e.jsx(i.h2,{id:"archived-and-trashed",children:"Archived and trashed"}),`
`,e.jsx(i.p,{children:'To clean up the inbox, users can move dialogs to archived or trashed. Archived dialogs should be mapped to the "Archived" folder, while trashed dialogs should be mapped to the "Trash" folder.'}),`
`,e.jsx(t,{of:C}),`
`,e.jsx(t,{of:T})]})}s(r,"_createMdxContent");function Le(n={}){const{wrapper:i}={...o(),...n.components};return i?e.jsx(i,{...n,children:e.jsx(r,{...n})}):r(n)}s(Le,"MDXContent");export{Le as default};
