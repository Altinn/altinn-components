var a=Object.defineProperty;var s=(n,i)=>a(n,"name",{value:i,configurable:!0});import{ah as o,a7 as e,r as d,C as t}from"./iframe-BzcUUwto.js";import{a as h,D as l,G as p,h as c,U as m,M as u,S as g,e as x,d as j,I as f,C as b,b as w,c as v,f as y,R as D,T as A,A as C,g as T}from"./DialogListItem.stories-DmMsL34I.js";import"./DialogMetadata.stories-Ddud-Zzm.js";import"./preload-helper-Cc2_yIPf.js";import"./skatt-Eb53q4vT.js";import"./contextMenu-t-8I-8XM.js";import"./Checkmark-C2fWu3cj.js";import"./ArrowRedo-BNjwxotT.js";import"./EyeClosed-Ck_1pDyo.js";import"./Eye-Sdx0aYan.js";import"./Archive-B9qnIp82.js";import"./Trash-BonSRoW6.js";import"./ClockDashed-CIvnbpDx.js";import"./MetaItem-BlENwKof.js";import"./ProgressIcon-C7D_Qsrx.js";import"./Avatar-UHxEqLrY.js";import"./AvatarGroup-BwF3AUIs.js";import"./Tooltip-BwsxdHcQ.js";import"./List-BR6gFapn.js";import"./Flex-Bs_vm4Hn.js";import"./ListItem-CBaY_dSI.js";import"./Input-BHKhPwjq.js";import"./Badge-Di-LCXde.js";import"./Heading-CXyqxiQZ.js";import"./useHighlightedText-DwwRnJS3.js";import"./ChevronUp-BoBTzbmv.js";import"./ChevronDown-Cet_AaC4.js";import"./ChevronRight-DVYoaSTg.js";import"./seenByLog-9sbnLyZl.js";import"./DialogListItem-XFTMSqHM.js";import"./ItemBase-Bv0Bgu5d.js";import"./ItemLink-LEYlvZNU.js";import"./DialogByline-DSN54PMt.js";import"./Byline-BWR9J-M7.js";import"./ItemControls-pIpdIdSL.js";import"./DialogMetadata-X2032hZP.js";import"./DialogStatus-CQzyiZN-.js";import"./Paperclip-1bOHHvGc.js";import"./Files-ccBpnofZ.js";import"./MetaBase-BvovOyiS.js";import"./ContextMenu-DowKCQEn.js";import"./useDropdownMenuController-DX1iFbeW.js";import"./useIsDesktop-B9TMNZz0.js";import"./Dropdown-BS8fpJNG.js";import"./SearchField-X_fIncPy.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-C2GX0qeM.js";import"./MenuListItem-3KQ-KaV-.js";import"./MenuListDivider-sHrTa_WY.js";import"./MenuItem-Cuk7Lsan.js";import"./CheckboxUncheckedIcon-BNT-KSXC.js";import"./RadioUncheckedIcon--pgnvfV7.js";import"./ItemMedia-DA5PUXxx.js";import"./ItemLabel-B5qCtns1.js";import"./FieldBase-CDTU3pkl.js";import"./Typography-BM0wOCHE.js";import"./Field-BCp0eTi1.js";import"./Label-yvSeZzgv.js";import"./useMenu-BNU9-_2e.js";import"./InformationSquare-BfcgpWfS.js";function r(n){const i={code:"code",h1:"h1",h2:"h2",p:"p",...o(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:h}),`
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
