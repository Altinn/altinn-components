import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as ee,t as i}from"./ContextMenu-BnzBtJ8e.js";import{m as te,p as ne}from"./ListItem-BATohtnb.js";import{n as a,t as o}from"./DialogListItem-BcXV8rMT.js";import{n as s,t as c}from"./MetaItem-CEL20YU-.js";import{n as re,t as ie}from"./List-DkJtv32b.js";import{r as ae,t as l}from"./contextMenu-WfW3oKPN.js";import{n as u,r as d}from"./seenByLog-BXvBxCTd.js";import{n as oe,t as se}from"./skatt-BhTTFCtO.js";var ce=t({Archived:()=>P,ArchivedAt:()=>I,ArchivedBy:()=>F,AsLink:()=>Y,AttachmentsCount:()=>A,AttachmentsLabel:()=>j,Completed:()=>k,CustomControls:()=>X,Default:()=>g,Draft:()=>M,DraftAndStatus:()=>N,DueAt:()=>D,GroupedAvatars:()=>T,HighlightWords:()=>Z,InProgress:()=>O,Loading:()=>W,LongSummary:()=>K,LongTitle:()=>G,MarkedAsUnread:()=>w,ReceivedCount:()=>V,RequiresAttention:()=>E,SeenByEndUser:()=>x,SeenByMultiple:()=>S,Selectable:()=>q,SentCount:()=>B,Sizes:()=>J,Transmissions:()=>H,Trashed:()=>L,TrashedAt:()=>R,TrashedBy:()=>z,UnopenedContent:()=>C,Unread:()=>_,UnreadItems:()=>y,UnreadItemsArchived:()=>b,UnreadTrashed:()=>v,WithTooltips:()=>U,__namedExportsOrder:()=>Q,default:()=>h}),f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{f=n(),ae(),u(),se(),ee(),a(),te(),re(),s(),p=r(),m=[`xl`,`lg`,`md`,`sm`,`xs`],h={title:`Inbox/DialogListItem`,component:o,argTypes:{},args:{title:`Title`,summary:`Summary`,sender:oe,recipient:{type:`person`,name:`Recipient name`},updatedAt:`2024-11-25 15:30`,updatedAtLabel:`25. november 2024 kl. 15.30`,tooltips:{updatedAt:`Sist oppdatert`},status:{}},decorators:[e=>(0,p.jsx)(`div`,{style:{backgroundColor:`var(--ds-color-background-tinted)`,padding:`.5em`},children:(0,p.jsx)(ie,{children:(0,p.jsx)(e,{})})})]},g={args:{}},_={args:{unread:!0}},v={args:{trashedAt:`2024-11-27`,trashedAtLabel:`Slettet`,unread:!0}},y={args:{unreadItems:!0}},b={args:{archivedAt:`2024-11-27`,archivedAtLabel:`Arkivert`,unreadItems:!0}},x={args:{seenByLog:{title:`Sett av bruker`,items:[{id:`1`,name:`John Doe`,seenAt:`2024-11-25 15:30`,seenAtLabel:`25. november 2024 kl 15.30`,isEndUser:!0}]}}},S={args:{seenByLog:d}},C={args:{seenByLog:d,badge:{label:`Uåpnet innhold`}}},w={args:{seenByLog:d,unread:!0}},T={args:{grouped:!0}},E={args:{status:{value:`requires-attention`,label:`Krever handling`}}},D={args:{...E.args,dueAt:{datetime:`2025-01-01`,label:`Frist: 1. januar 2025`}}},O={args:{status:{value:`in-progress`,label:`Under arbeid`}}},k={args:{status:{value:`completed`,label:`Avsluttet`}}},A={args:{...k.args,attachmentsCount:2}},j={args:{...A.args,attachmentsLabel:`2 vedlegg`}},M={args:{summary:void 0,recipient:void 0,draftsLabel:`Utkast`}},N={args:{...E.args,draftsLabel:`Utkast`}},P={args:{...k.args,archived:!0,archivedAt:`2024-11-27`,archivedAtLabel:`Arkivert`}},F={args:{...k.args,archived:!0,archivedAt:`2024-11-27`,archivedAtLabel:`Arkivert av deg`}},I={args:{...k.args,archived:!0,archivedAt:`2024-11-27`,archivedAtLabel:`Arkivert 27.11.2024`}},L={args:{...E.args,trashed:!0,trashedAt:`2024-11-27`,trashedAtLabel:`Papirkurv`}},R={args:{...E.args,trashed:!0,trashedAt:`2024-11-27`,trashedAtLabel:`Slettet 27.11.2024`}},z={args:{...E.args,trashed:!0,trashedAt:`2024-11-27`,trashedAtLabel:`Slettet av deg`}},B={args:{...O.args,sentCount:1}},V={args:{...k.args,receivedCount:2}},H={args:{summary:void 0,sentCount:2,receivedCount:3}},U={args:{status:{value:`in-progress`,label:`Under arbeid`},sentCount:1,receivedCount:2,tooltips:{updatedAt:`Sist oppdatert`,sent:`Sendte meldinger`,received:`Meldinger mottatt`,attachments:`Vedlegg`,activityLog:`Åpne aktivitetslogg`}}},W={args:{loading:!0}},G={args:{title:`Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.`}},K={args:{summary:`Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit.

Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.`}},q=e=>{let[t,n]=(0,f.useState)({1:{id:`1`,title:`Item 1`,summary:`Summary for item 1`,selected:!0},2:{id:`2`,title:`Item 2`,summary:`Summary for item 2`,selected:!1},3:{id:`3`,title:`Item 2`,summary:`Summary for item 3`,selected:!1}}),r=({id:e})=>{n(t=>({...t,[e]:{...t[e],selected:!t[e].selected}}))};return Object.values(t)?.map(t=>(0,p.jsxs)(f.Fragment,{children:[(0,p.jsx)(o,{...e,title:t.title,selected:t.selected,summary:t.summary,controls:(0,p.jsx)(ne,{onChange:()=>r(t),checked:t?.selected,"aria-label":t.title,"aria-description":t.summary})}),(0,p.jsxs)(c,{as:`li`,children:[`selected:`,t.selected?`true`:`false`]})]},t?.id))},J=e=>m?.map(t=>(0,p.jsxs)(f.Fragment,{children:[(0,p.jsx)(o,{...e,size:t,status:{value:`in-progress`,label:`Under arbeid`}}),(0,p.jsx)(c,{as:`li`,children:t})]},t)),Y=e=>(0,p.jsx)(o,{...e,status:{value:`in-progress`,label:`Under arbeid`},ariaLabel:`Title`,as:`a`,href:`//vg.no`}),X=e=>(0,p.jsx)(o,{...e,status:{value:`in-progress`,label:`Under arbeid`},controls:(0,p.jsx)(i,{...l}),ariaLabel:`Title`,as:`a`,href:`//vg.no`}),Z=e=>(0,p.jsx)(o,{...e,status:{value:`in-progress`,label:`Under arbeid`},controls:(0,p.jsx)(i,{...l}),title:`Title with highlighted text`,summary:`Summary with highlighted text`,highlightWords:[`title`,`highlight`],ariaLabel:`Title`,as:`a`,href:`//vg.no`}),Y.__docgenInfo={description:``,methods:[],displayName:`AsLink`,props:{as:{required:!1,tsType:{name:`ElementType`},description:``},href:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onKeyPress:{required:!1,tsType:{name:`KeyboardEventHandler`},description:``},ariaLabel:{required:!1,tsType:{name:`string`},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:`Tab index`},loading:{required:!1,tsType:{name:`boolean`},description:`Metadata is loading`},disabled:{required:!1,tsType:{name:`boolean`},description:``},selected:{required:!1,tsType:{name:`boolean`},description:`Selected: Use to support batch operations`},className:{required:!1,tsType:{name:`string`},description:``},active:{required:!1,tsType:{name:`boolean`},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},ariaControlsId:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`BadgeProps`},description:`Dialog badge`},status:{required:!1,tsType:{name:`DialogStatusProps`},description:`Dialog status`},extendedStatusLabel:{required:!1,tsType:{name:`string`},description:`Extended Status Label`},sender:{required:!1,tsType:{name:`AvatarProps`},description:`Sender`},updatedAt:{required:!1,tsType:{name:`string`},description:`Updated datetime`},updatedAtLabel:{required:!1,tsType:{name:`string`},description:`Updated label`},dueAt:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  /** Due date, ISO datetime */
  datetime: string;
  /** Visible label */
  label: string;
  /** Defaults to 'warning' */
  color?: 'warning' | 'danger' | 'neutral';
  /** Defaults to 'tinted' */
  variant?: 'outline' | 'tinted';
}`,signature:{properties:[{key:`datetime`,value:{name:`string`,required:!0},description:`Due date, ISO datetime`},{key:`label`,value:{name:`string`,required:!0},description:`Visible label`},{key:`color`,value:{name:`union`,raw:`'warning' | 'danger' | 'neutral'`,elements:[{name:`literal`,value:`'warning'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'neutral'`}],required:!1},description:`Defaults to 'warning'`},{key:`variant`,value:{name:`union`,raw:`'outline' | 'tinted'`,elements:[{name:`literal`,value:`'outline'`},{name:`literal`,value:`'tinted'`}],required:!1},description:`Defaults to 'tinted'`}]}},description:`Due date`},archived:{required:!1,tsType:{name:`boolean`},description:`Dialog is moved to archive`},archivedAt:{required:!1,tsType:{name:`string`},description:`Archived date time`},archivedAtLabel:{required:!1,tsType:{name:`string`},description:`Archived label`},trashed:{required:!1,tsType:{name:`boolean`},description:`Dialog is moved to trash`},trashedAt:{required:!1,tsType:{name:`string`},description:`Deleted at date time`},trashedAtLabel:{required:!1,tsType:{name:`string`},description:`Deleted label`},draftsLabel:{required:!1,tsType:{name:`string`},description:`Drafts label`},sentCount:{required:!1,tsType:{name:`number`},description:`Number of submissions sent`},receivedCount:{required:!1,tsType:{name:`number`},description:`Number of received transmissions`},attachmentsCount:{required:!1,tsType:{name:`number`},description:`Attachments count`},attachmentsLabel:{required:!1,tsType:{name:`string`},description:`Attachments label`},transmissionsLabel:{required:!1,tsType:{name:`string`},description:`Transmissions label`},activityLog:{required:!1,tsType:{name:`DialogMetadataButtonProps`},description:`Activity Log`},tooltips:{required:!1,tsType:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`},description:`Tooltips`},highlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Highlight words, ie. search terms`},title:{required:!0,tsType:{name:`string`},description:`Dialog title`},id:{required:!1,tsType:{name:`string`},description:`Dialog id`},recipient:{required:!1,tsType:{name:`AvatarProps`},description:`Dialog Recipient`},recipientLabel:{required:!1,tsType:{name:`string`},description:`Dialog Recipient`},grouped:{required:!1,tsType:{name:`boolean`},description:`Group recipient, show both sender and recipient avatars`},summary:{required:!1,tsType:{name:`string`},description:`Dialog summary`},size:{required:!1,tsType:{name:`union`,raw:`'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Dialog size`},controls:{required:!1,tsType:{name:`ReactNode`},description:`Custom controls`},selectable:{required:!1,tsType:{name:`boolean`},description:`Selectable: Use to support batch operations`},unread:{required:!1,tsType:{name:`boolean`},description:`Dialog has not been opened or is marked as unread`},unreadLabel:{required:!1,tsType:{name:`string`},description:`Dialog unread label`},unreadItems:{required:!1,tsType:{name:`boolean`},description:`Dialog has unread items`},unreadItemsLabel:{required:!1,tsType:{name:`string`},description:`Dialog unread items label`},seenByLog:{required:!1,tsType:{name:`SeenByLogProps`},description:`Seen by log`},groupId:{required:!1,tsType:{name:`string`},description:`Group id`},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'select'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'select'`}]},description:`Variant`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:`Color`}}},X.__docgenInfo={description:``,methods:[],displayName:`CustomControls`,props:{as:{required:!1,tsType:{name:`ElementType`},description:``},href:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onKeyPress:{required:!1,tsType:{name:`KeyboardEventHandler`},description:``},ariaLabel:{required:!1,tsType:{name:`string`},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:`Tab index`},loading:{required:!1,tsType:{name:`boolean`},description:`Metadata is loading`},disabled:{required:!1,tsType:{name:`boolean`},description:``},selected:{required:!1,tsType:{name:`boolean`},description:`Selected: Use to support batch operations`},className:{required:!1,tsType:{name:`string`},description:``},active:{required:!1,tsType:{name:`boolean`},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},ariaControlsId:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`BadgeProps`},description:`Dialog badge`},status:{required:!1,tsType:{name:`DialogStatusProps`},description:`Dialog status`},extendedStatusLabel:{required:!1,tsType:{name:`string`},description:`Extended Status Label`},sender:{required:!1,tsType:{name:`AvatarProps`},description:`Sender`},updatedAt:{required:!1,tsType:{name:`string`},description:`Updated datetime`},updatedAtLabel:{required:!1,tsType:{name:`string`},description:`Updated label`},dueAt:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  /** Due date, ISO datetime */
  datetime: string;
  /** Visible label */
  label: string;
  /** Defaults to 'warning' */
  color?: 'warning' | 'danger' | 'neutral';
  /** Defaults to 'tinted' */
  variant?: 'outline' | 'tinted';
}`,signature:{properties:[{key:`datetime`,value:{name:`string`,required:!0},description:`Due date, ISO datetime`},{key:`label`,value:{name:`string`,required:!0},description:`Visible label`},{key:`color`,value:{name:`union`,raw:`'warning' | 'danger' | 'neutral'`,elements:[{name:`literal`,value:`'warning'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'neutral'`}],required:!1},description:`Defaults to 'warning'`},{key:`variant`,value:{name:`union`,raw:`'outline' | 'tinted'`,elements:[{name:`literal`,value:`'outline'`},{name:`literal`,value:`'tinted'`}],required:!1},description:`Defaults to 'tinted'`}]}},description:`Due date`},archived:{required:!1,tsType:{name:`boolean`},description:`Dialog is moved to archive`},archivedAt:{required:!1,tsType:{name:`string`},description:`Archived date time`},archivedAtLabel:{required:!1,tsType:{name:`string`},description:`Archived label`},trashed:{required:!1,tsType:{name:`boolean`},description:`Dialog is moved to trash`},trashedAt:{required:!1,tsType:{name:`string`},description:`Deleted at date time`},trashedAtLabel:{required:!1,tsType:{name:`string`},description:`Deleted label`},draftsLabel:{required:!1,tsType:{name:`string`},description:`Drafts label`},sentCount:{required:!1,tsType:{name:`number`},description:`Number of submissions sent`},receivedCount:{required:!1,tsType:{name:`number`},description:`Number of received transmissions`},attachmentsCount:{required:!1,tsType:{name:`number`},description:`Attachments count`},attachmentsLabel:{required:!1,tsType:{name:`string`},description:`Attachments label`},transmissionsLabel:{required:!1,tsType:{name:`string`},description:`Transmissions label`},activityLog:{required:!1,tsType:{name:`DialogMetadataButtonProps`},description:`Activity Log`},tooltips:{required:!1,tsType:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`},description:`Tooltips`},highlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Highlight words, ie. search terms`},title:{required:!0,tsType:{name:`string`},description:`Dialog title`},id:{required:!1,tsType:{name:`string`},description:`Dialog id`},recipient:{required:!1,tsType:{name:`AvatarProps`},description:`Dialog Recipient`},recipientLabel:{required:!1,tsType:{name:`string`},description:`Dialog Recipient`},grouped:{required:!1,tsType:{name:`boolean`},description:`Group recipient, show both sender and recipient avatars`},summary:{required:!1,tsType:{name:`string`},description:`Dialog summary`},size:{required:!1,tsType:{name:`union`,raw:`'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Dialog size`},controls:{required:!1,tsType:{name:`ReactNode`},description:`Custom controls`},selectable:{required:!1,tsType:{name:`boolean`},description:`Selectable: Use to support batch operations`},unread:{required:!1,tsType:{name:`boolean`},description:`Dialog has not been opened or is marked as unread`},unreadLabel:{required:!1,tsType:{name:`string`},description:`Dialog unread label`},unreadItems:{required:!1,tsType:{name:`boolean`},description:`Dialog has unread items`},unreadItemsLabel:{required:!1,tsType:{name:`string`},description:`Dialog unread items label`},seenByLog:{required:!1,tsType:{name:`SeenByLogProps`},description:`Seen by log`},groupId:{required:!1,tsType:{name:`string`},description:`Group id`},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'select'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'select'`}]},description:`Variant`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:`Color`}}},Z.__docgenInfo={description:``,methods:[],displayName:`HighlightWords`,props:{as:{required:!1,tsType:{name:`ElementType`},description:``},href:{required:!1,tsType:{name:`string`},description:``},onClick:{required:!1,tsType:{name:`signature`,type:`function`,raw:`() => void`,signature:{arguments:[],return:{name:`void`}}},description:``},onKeyPress:{required:!1,tsType:{name:`KeyboardEventHandler`},description:``},ariaLabel:{required:!1,tsType:{name:`string`},description:``},tabIndex:{required:!1,tsType:{name:`number`},description:`Tab index`},loading:{required:!1,tsType:{name:`boolean`},description:`Metadata is loading`},disabled:{required:!1,tsType:{name:`boolean`},description:``},selected:{required:!1,tsType:{name:`boolean`},description:`Selected: Use to support batch operations`},className:{required:!1,tsType:{name:`string`},description:``},active:{required:!1,tsType:{name:`boolean`},description:``},children:{required:!1,tsType:{name:`ReactReactNode`,raw:`React.ReactNode`},description:``},expanded:{required:!1,tsType:{name:`boolean`},description:``},collapsible:{required:!1,tsType:{name:`boolean`},description:``},ariaControlsId:{required:!1,tsType:{name:`string`},description:``},badge:{required:!1,tsType:{name:`BadgeProps`},description:`Dialog badge`},status:{required:!1,tsType:{name:`DialogStatusProps`},description:`Dialog status`},extendedStatusLabel:{required:!1,tsType:{name:`string`},description:`Extended Status Label`},sender:{required:!1,tsType:{name:`AvatarProps`},description:`Sender`},updatedAt:{required:!1,tsType:{name:`string`},description:`Updated datetime`},updatedAtLabel:{required:!1,tsType:{name:`string`},description:`Updated label`},dueAt:{required:!1,tsType:{name:`signature`,type:`object`,raw:`{
  /** Due date, ISO datetime */
  datetime: string;
  /** Visible label */
  label: string;
  /** Defaults to 'warning' */
  color?: 'warning' | 'danger' | 'neutral';
  /** Defaults to 'tinted' */
  variant?: 'outline' | 'tinted';
}`,signature:{properties:[{key:`datetime`,value:{name:`string`,required:!0},description:`Due date, ISO datetime`},{key:`label`,value:{name:`string`,required:!0},description:`Visible label`},{key:`color`,value:{name:`union`,raw:`'warning' | 'danger' | 'neutral'`,elements:[{name:`literal`,value:`'warning'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'neutral'`}],required:!1},description:`Defaults to 'warning'`},{key:`variant`,value:{name:`union`,raw:`'outline' | 'tinted'`,elements:[{name:`literal`,value:`'outline'`},{name:`literal`,value:`'tinted'`}],required:!1},description:`Defaults to 'tinted'`}]}},description:`Due date`},archived:{required:!1,tsType:{name:`boolean`},description:`Dialog is moved to archive`},archivedAt:{required:!1,tsType:{name:`string`},description:`Archived date time`},archivedAtLabel:{required:!1,tsType:{name:`string`},description:`Archived label`},trashed:{required:!1,tsType:{name:`boolean`},description:`Dialog is moved to trash`},trashedAt:{required:!1,tsType:{name:`string`},description:`Deleted at date time`},trashedAtLabel:{required:!1,tsType:{name:`string`},description:`Deleted label`},draftsLabel:{required:!1,tsType:{name:`string`},description:`Drafts label`},sentCount:{required:!1,tsType:{name:`number`},description:`Number of submissions sent`},receivedCount:{required:!1,tsType:{name:`number`},description:`Number of received transmissions`},attachmentsCount:{required:!1,tsType:{name:`number`},description:`Attachments count`},attachmentsLabel:{required:!1,tsType:{name:`string`},description:`Attachments label`},transmissionsLabel:{required:!1,tsType:{name:`string`},description:`Transmissions label`},activityLog:{required:!1,tsType:{name:`DialogMetadataButtonProps`},description:`Activity Log`},tooltips:{required:!1,tsType:{name:`Record`,elements:[{name:`string`},{name:`string`}],raw:`Record<string, string>`},description:`Tooltips`},highlightWords:{required:!1,tsType:{name:`Array`,elements:[{name:`string`}],raw:`string[]`},description:`Highlight words, ie. search terms`},title:{required:!0,tsType:{name:`string`},description:`Dialog title`},id:{required:!1,tsType:{name:`string`},description:`Dialog id`},recipient:{required:!1,tsType:{name:`AvatarProps`},description:`Dialog Recipient`},recipientLabel:{required:!1,tsType:{name:`string`},description:`Dialog Recipient`},grouped:{required:!1,tsType:{name:`boolean`},description:`Group recipient, show both sender and recipient avatars`},summary:{required:!1,tsType:{name:`string`},description:`Dialog summary`},size:{required:!1,tsType:{name:`union`,raw:`'md' | 'lg' | 'xl'`,elements:[{name:`literal`,value:`'md'`},{name:`literal`,value:`'lg'`},{name:`literal`,value:`'xl'`}]},description:`Dialog size`},controls:{required:!1,tsType:{name:`ReactNode`},description:`Custom controls`},selectable:{required:!1,tsType:{name:`boolean`},description:`Selectable: Use to support batch operations`},unread:{required:!1,tsType:{name:`boolean`},description:`Dialog has not been opened or is marked as unread`},unreadLabel:{required:!1,tsType:{name:`string`},description:`Dialog unread label`},unreadItems:{required:!1,tsType:{name:`boolean`},description:`Dialog has unread items`},unreadItemsLabel:{required:!1,tsType:{name:`string`},description:`Dialog unread items label`},seenByLog:{required:!1,tsType:{name:`SeenByLogProps`},description:`Seen by log`},groupId:{required:!1,tsType:{name:`string`},description:`Group id`},variant:{required:!1,tsType:{name:`union`,raw:`'default' | 'select'`,elements:[{name:`literal`,value:`'default'`},{name:`literal`,value:`'select'`}]},description:`Variant`},color:{required:!1,tsType:{name:`union`,raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:`literal`,value:`'inherit'`},{name:`literal`,value:`'company'`},{name:`literal`,value:`'person'`},{name:`literal`,value:`'neutral'`},{name:`literal`,value:`'success'`},{name:`literal`,value:`'warning'`},{name:`literal`,value:`'error'`},{name:`literal`,value:`'danger'`},{name:`literal`,value:`'info'`},{name:`literal`,value:`'alert'`}]},description:`Color`}}},Q=`Default.Unread.UnreadTrashed.UnreadItems.UnreadItemsArchived.SeenByEndUser.SeenByMultiple.UnopenedContent.MarkedAsUnread.GroupedAvatars.RequiresAttention.DueAt.InProgress.Completed.AttachmentsCount.AttachmentsLabel.Draft.DraftAndStatus.Archived.ArchivedBy.ArchivedAt.Trashed.TrashedAt.TrashedBy.SentCount.ReceivedCount.Transmissions.WithTooltips.Loading.LongTitle.LongSummary.Selectable.Sizes.AsLink.CustomControls.HighlightWords`.split(`.`),g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    unread: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Slettet',
    unread: true
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    unreadItems: true
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert',
    unreadItems: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog: {
      title: 'Sett av bruker',
      items: [{
        id: '1',
        name: 'John Doe',
        seenAt: '2024-11-25 15:30',
        seenAtLabel: '25. november 2024 kl 15.30',
        isEndUser: true
      }]
    }
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog,
    badge: {
      label: 'Uåpnet innhold'
    }
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog,
    unread: true
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    grouped: true
  }
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    }
  }
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    dueAt: {
      datetime: '2025-01-01',
      label: 'Frist: 1. januar 2025'
    }
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    }
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    }
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    attachmentsCount: 2
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    ...AttachmentsCount.args,
    attachmentsLabel: '2 vedlegg'
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    summary: undefined,
    recipient: undefined,
    draftsLabel: 'Utkast'
  }
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    draftsLabel: 'Utkast'
  }
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    archived: true,
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert'
  }
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    archived: true,
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert av deg'
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    archived: true,
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert 27.11.2024'
  }
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    trashed: true,
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Papirkurv'
  }
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    trashed: true,
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Slettet 27.11.2024'
  }
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    trashed: true,
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Slettet av deg'
  }
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  args: {
    ...InProgress.args,
    sentCount: 1
  }
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    receivedCount: 2
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: {
    summary: undefined,
    sentCount: 2,
    receivedCount: 3
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    },
    sentCount: 1,
    receivedCount: 2,
    tooltips: {
      updatedAt: 'Sist oppdatert',
      sent: 'Sendte meldinger',
      received: 'Meldinger mottatt',
      attachments: 'Vedlegg',
      activityLog: 'Åpne aktivitetslogg'
    }
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.'
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    summary: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit.\\n\\nCras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.'
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  const [items, setItems] = useState<Record<string, SelectableItem>>({
    '1': {
      id: '1',
      title: 'Item 1',
      summary: 'Summary for item 1',
      selected: true
    },
    '2': {
      id: '2',
      title: 'Item 2',
      summary: 'Summary for item 2',
      selected: false
    },
    '3': {
      id: '3',
      title: 'Item 2',
      summary: 'Summary for item 3',
      selected: false
    }
  });
  const onSelect = ({
    id
  }: {
    id: string;
  }) => {
    setItems((prevState: Record<string, SelectableItem>) => {
      return {
        ...prevState,
        [id]: {
          ...prevState[id],
          selected: !prevState[id].selected
        }
      };
    });
  };
  return Object.values(items)?.map(item => {
    return <Fragment key={item?.id}>
        <DialogListItem {...args} title={item.title} selected={item.selected} summary={item.summary} controls={<ItemSelect onChange={() => onSelect(item)} checked={item?.selected} aria-label={item.title} aria-description={item.summary} />} />
        <MetaItem as={'li'}>selected:{item.selected ? 'true' : 'false'}</MetaItem>
      </Fragment>;
  });
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return sizes?.map(size => {
    return <Fragment key={size}>
        <DialogListItem {...args} size={size} status={{
        value: 'in-progress',
        label: 'Under arbeid'
      }} />

        <MetaItem as={'li'}>{size}</MetaItem>
      </Fragment>;
  });
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return <DialogListItem {...args} status={{
    value: 'in-progress',
    label: 'Under arbeid'
  }} ariaLabel="Title" as="a" href="//vg.no" />;
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return <DialogListItem {...args} status={{
    value: 'in-progress',
    label: 'Under arbeid'
  }} controls={<ContextMenu {...contextMenu} />} ariaLabel="Title" as="a" href="//vg.no" />;
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return <DialogListItem {...args} status={{
    value: 'in-progress',
    label: 'Under arbeid'
  }} controls={<ContextMenu {...contextMenu} />} title="Title with highlighted text" summary="Summary with highlighted text" highlightWords={['title', 'highlight']} ariaLabel="Title" as="a" href="//vg.no" />;
}`,...Z.parameters?.docs?.source}}}})))()}export{C as _,M as a,O as c,E as d,x as f,L as g,H as h,ce as i,w as l,B as m,k as n,N as o,S as p,g as r,T as s,P as t,V as u,_ as v,$ as y};