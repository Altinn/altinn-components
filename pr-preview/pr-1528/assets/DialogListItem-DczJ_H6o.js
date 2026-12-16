var a=Object.defineProperty;var s=(n,i)=>a(n,"name",{value:i,configurable:!0});import{ak as o,a8 as e,r as d,C as t}from"./iframe-CcLz7zh4.js";import{a as h,D as l,G as p,h as c,U as m,M as u,S as g,e as x,d as j,I as f,C as b,b as w,c as v,f as y,R as D,T as A,A as C,g as T}from"./DialogListItem.stories-DcnjknEF.js";import"./DialogMetadata.stories-DkIZxCde.js";import"./preload-helper-Cc2_yIPf.js";import"./skatt-Eb53q4vT.js";import"./contextMenu-CGa9Xt6Y.js";import"./Checkmark-BkUDC7gA.js";import"./ArrowRedo-Cj3RP7KX.js";import"./EyeClosed-CxH2pjtp.js";import"./Eye-B5rwGAhh.js";import"./Archive-pmCba61_.js";import"./Trash-C90xfYAi.js";import"./ClockDashed-B4Y5VwZo.js";import"./MetaItem-CwrrgNHa.js";import"./ProgressIcon-C8wASdQI.js";import"./Avatar-B9Q_6m0D.js";import"./AvatarGroup-BervR7MR.js";import"./Tooltip-DoemaGlC.js";import"./List-DSgGGZJX.js";import"./Flex-BuxRmiXb.js";import"./ListItem-D5kDI_k-.js";import"./Input-Bwdn0dDJ.js";import"./Badge-GoIxUXVX.js";import"./Heading-W20scA0X.js";import"./useHighlightedText-BkpfoeSv.js";import"./ChevronUp-BEMfF444.js";import"./ChevronDown-DZBxhdh_.js";import"./ChevronRight-DpwNIDq0.js";import"./seenByLog-9sbnLyZl.js";import"./DialogListItem-DiIdo6IG.js";import"./ItemBase-CChTvHKI.js";import"./ItemLink-JeLOH2gh.js";import"./DialogByline-Cy1GaSRS.js";import"./Byline-BwQ4Qubi.js";import"./ItemControls-CHXKCUxj.js";import"./DialogMetadata-CqOAsz03.js";import"./DialogStatus-CppWQap1.js";import"./Paperclip-DiOb2wh6.js";import"./Files-BuigbGuR.js";import"./MetaBase-DeQ1i5CC.js";import"./ContextMenu-Ca8ZKEkx.js";import"./useDropdownMenuController-Ct9H3C70.js";import"./useIsDesktop-BB1HbD6K.js";import"./Dropdown-CP7Z2Akm.js";import"./SearchField-Rhah3bzo.js";import"./commonTexts-BUARaScG.js";import"./MagnifyingGlass-AN-l9U7P.js";import"./MenuListItem-D_REpQ5I.js";import"./MenuListDivider-DrZxnaQE.js";import"./MenuItem-B1imJQvG.js";import"./CheckboxUncheckedIcon-C-9o5Dd6.js";import"./RadioUncheckedIcon-CDmFUQLD.js";import"./ItemMedia-DugVfzmk.js";import"./ItemLabel-BfoOP4Wy.js";import"./FieldBase-CogQoM8T.js";import"./Typography-Bt_mcOPF.js";import"./Field-BRR7HN6p.js";import"./Label-934WXx_U.js";import"./useMenu-DothR7_q.js";import"./InformationSquare-iA2jjxTV.js";function r(n){const i={code:"code",h1:"h1",h2:"h2",p:"p",...o(),...n.components};return e.jsxs(e.Fragment,{children:[e.jsx(d,{of:h}),`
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
