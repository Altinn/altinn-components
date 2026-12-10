var Q=Object.defineProperty;var i=(r,n)=>Q(r,"name",{value:n,configurable:!0});import{a8 as e,ab as W}from"./iframe-DVBLGhVg.js";import{s as X}from"./skatt-Eb53q4vT.js";import{c as H}from"./contextMenu-PBv0wEHK.js";import{M as F}from"./MetaItem-Bl1hqr82.js";import{L as Y}from"./List-BLcPSVwq.js";import{s as G}from"./seenByLog-9sbnLyZl.js";import{D as m}from"./DialogListItem-Dx1wGq-f.js";import{C as K}from"./ContextMenu-C1m9iGRo.js";import{I as Z}from"./ListItem-DMOfbwus.js";const ee=["xl","lg","md","sm","xs"],re={title:"Inbox/DialogListItem",component:m,argTypes:{},args:{title:"Title",summary:"Summary",sender:X,recipient:{type:"person",name:"Recipient name"},updatedAt:"2024-11-25 15:30",updatedAtLabel:"25. november 2024 kl. 15.30",tooltips:{updatedAt:"Sist oppdatert"},status:{}},decorators:[r=>{const n={backgroundColor:"var(--ds-color-background-tinted)",padding:".5em"};return e.jsx("div",{style:n,children:e.jsx(Y,{children:e.jsx(r,{})})})}]},p={args:{}},g={args:{unread:!0}},b={args:{trashedAt:"2024-11-27",trashedAtLabel:"Slettet",unread:!0}},y={args:{unreadItems:!0}},f={args:{archivedAt:"2024-11-27",archivedAtLabel:"Arkivert",unreadItems:!0}},v={args:{seenByLog:{title:"Sett av bruker",items:[{id:"1",name:"John Doe",seenAt:"2024-11-25 15:30",seenAtLabel:"25. november 2024 kl 15.30",isEndUser:!0}]}}},h={args:{seenByLog:G}},T={args:{seenByLog:G,badge:{label:"Uåpnet innhold"}}},q={args:{seenByLog:G,unread:!0}},A={args:{grouped:!0}},t={args:{status:{value:"requires-attention",label:"Krever handling"}}},L={args:{...t.args,dueAt:{datetime:"2025-01-01",label:"Frist: 1. januar 2025"}}},o={args:{status:{value:"in-progress",label:"Under arbeid"}}},s={args:{status:{value:"completed",label:"Avsluttet"}}},l={args:{...s.args,attachmentsCount:2}},S={args:{...l.args,attachmentsLabel:"2 vedlegg"}},D={args:{summary:void 0,recipient:void 0,draftsLabel:"Utkast"}},C={args:{...t.args,draftsLabel:"Utkast"}},I={args:{...s.args,archived:!0,archivedAt:"2024-11-27",archivedAtLabel:"Arkivert"}},w={args:{...s.args,archived:!0,archivedAt:"2024-11-27",archivedAtLabel:"Arkivert av deg"}},x={args:{...s.args,archived:!0,archivedAt:"2024-11-27",archivedAtLabel:"Arkivert 27.11.2024"}},k={args:{...t.args,trashed:!0,trashedAt:"2024-11-27",trashedAtLabel:"Papirkurv"}},U={args:{...t.args,trashed:!0,trashedAt:"2024-11-27",trashedAtLabel:"Slettet 27.11.2024"}},R={args:{...t.args,trashed:!0,trashedAt:"2024-11-27",trashedAtLabel:"Slettet av deg"}},P={args:{...o.args,sentCount:1}},M={args:{...s.args,receivedCount:2}},N={args:{summary:void 0,sentCount:2,receivedCount:3}},B={args:{status:{value:"in-progress",label:"Under arbeid"},sentCount:1,receivedCount:2,tooltips:{updatedAt:"Sist oppdatert",sent:"Sendte meldinger",received:"Meldinger mottatt",attachments:"Vedlegg",activityLog:"Åpne aktivitetslogg"}}},j={args:{loading:!0}},E={args:{title:"Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit."}},z={args:{summary:`Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit.

Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.`}},_=i(r=>{const[n,J]=W.useState({1:{id:"1",title:"Item 1",summary:"Summary for item 1",selected:!0},2:{id:"2",title:"Item 2",summary:"Summary for item 2",selected:!1},3:{id:"3",title:"Item 2",summary:"Summary for item 3",selected:!1}}),$=i(({id:a})=>{J(V=>({...V,[a]:{...V[a],selected:!V[a].selected}}))},"onSelect");return Object.values(n)?.map(a=>e.jsxs(W.Fragment,{children:[e.jsx(m,{...r,title:a.title,selected:a.selected,summary:a.summary,controls:e.jsx(Z,{onChange:i(()=>$(a),"onChange"),checked:a?.selected,"aria-label":a.title,"aria-description":a.summary})}),e.jsxs(F,{as:"li",children:["selected:",a.selected?"true":"false"]})]},a?.id))},"Selectable"),O=i(r=>ee?.map(n=>e.jsxs(W.Fragment,{children:[e.jsx(m,{...r,size:n,status:{value:"in-progress",label:"Under arbeid"}}),e.jsx(F,{as:"li",children:n})]},n)),"Sizes"),d=i(r=>e.jsx(m,{...r,status:{value:"in-progress",label:"Under arbeid"},ariaLabel:"Title",as:"a",href:"//vg.no"}),"AsLink"),u=i(r=>e.jsx(m,{...r,status:{value:"in-progress",label:"Under arbeid"},controls:e.jsx(K,{...H}),ariaLabel:"Title",as:"a",href:"//vg.no"}),"CustomControls"),c=i(r=>e.jsx(m,{...r,status:{value:"in-progress",label:"Under arbeid"},controls:e.jsx(K,{...H}),title:"Title with highlighted text",summary:"Summary with highlighted text",highlightWords:["title","highlight"],ariaLabel:"Title",as:"a",href:"//vg.no"}),"HighlightWords");d.__docgenInfo={description:"",methods:[],displayName:"AsLink",props:{as:{required:!1,tsType:{name:"ElementType"},description:""},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"string"},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index"},loading:{required:!1,tsType:{name:"boolean"},description:"Metadata is loading"},disabled:{required:!1,tsType:{name:"boolean"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:"Selected: Use to support batch operations"},className:{required:!1,tsType:{name:"string"},description:""},active:{required:!1,tsType:{name:"boolean"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},badge:{required:!1,tsType:{name:"BadgeProps"},description:"Dialog badge"},status:{required:!1,tsType:{name:"DialogStatusProps"},description:"Dialog status"},extendedStatusLabel:{required:!1,tsType:{name:"string"},description:"Extended Status Label"},sender:{required:!1,tsType:{name:"AvatarProps"},description:"Sender"},updatedAt:{required:!1,tsType:{name:"string"},description:"Updated datetime"},updatedAtLabel:{required:!1,tsType:{name:"string"},description:"Updated label"},dueAt:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  /** Due date, ISO datetime */
  datetime: string;
  /** Visible label */
  label: string;
  /** Defaults to 'warning' */
  color?: 'warning' | 'danger' | 'neutral';
  /** Defaults to 'tinted' */
  variant?: 'outline' | 'tinted';
}`,signature:{properties:[{key:"datetime",value:{name:"string",required:!0},description:"Due date, ISO datetime"},{key:"label",value:{name:"string",required:!0},description:"Visible label"},{key:"color",value:{name:"union",raw:"'warning' | 'danger' | 'neutral'",elements:[{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'neutral'"}],required:!1},description:"Defaults to 'warning'"},{key:"variant",value:{name:"union",raw:"'outline' | 'tinted'",elements:[{name:"literal",value:"'outline'"},{name:"literal",value:"'tinted'"}],required:!1},description:"Defaults to 'tinted'"}]}},description:"Due date"},archived:{required:!1,tsType:{name:"boolean"},description:"Dialog is moved to archive"},archivedAt:{required:!1,tsType:{name:"string"},description:"Archived date time"},archivedAtLabel:{required:!1,tsType:{name:"string"},description:"Archived label"},trashed:{required:!1,tsType:{name:"boolean"},description:"Dialog is moved to trash"},trashedAt:{required:!1,tsType:{name:"string"},description:"Deleted at date time"},trashedAtLabel:{required:!1,tsType:{name:"string"},description:"Deleted label"},draftsLabel:{required:!1,tsType:{name:"string"},description:"Drafts label"},sentCount:{required:!1,tsType:{name:"number"},description:"Number of submissions sent"},receivedCount:{required:!1,tsType:{name:"number"},description:"Number of received transmissions"},attachmentsCount:{required:!1,tsType:{name:"number"},description:"Attachments count"},attachmentsLabel:{required:!1,tsType:{name:"string"},description:"Attachments label"},transmissionsLabel:{required:!1,tsType:{name:"string"},description:"Transmissions label"},activityLog:{required:!1,tsType:{name:"DialogMetadataButtonProps"},description:"Activity Log"},tooltips:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"string"}],raw:"Record<string, string>"},description:"Tooltips"},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},title:{required:!0,tsType:{name:"string"},description:"Dialog title"},id:{required:!1,tsType:{name:"string"},description:"Dialog id"},recipient:{required:!1,tsType:{name:"AvatarProps"},description:"Dialog Recipient"},recipientLabel:{required:!1,tsType:{name:"string"},description:"Dialog Recipient"},grouped:{required:!1,tsType:{name:"boolean"},description:"Group recipient, show both sender and recipient avatars"},summary:{required:!1,tsType:{name:"string"},description:"Dialog summary"},size:{required:!1,tsType:{name:"union",raw:"'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Dialog size"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},selectable:{required:!1,tsType:{name:"boolean"},description:"Selectable: Use to support batch operations"},unread:{required:!1,tsType:{name:"boolean"},description:"Dialog has not been opened or is marked as unread"},unreadLabel:{required:!1,tsType:{name:"string"},description:"Dialog unread label"},unreadItems:{required:!1,tsType:{name:"boolean"},description:"Dialog has unread items"},unreadItemsLabel:{required:!1,tsType:{name:"string"},description:"Dialog unread items label"},seenByLog:{required:!1,tsType:{name:"SeenByLogProps"},description:"Seen by log"},groupId:{required:!1,tsType:{name:"string"},description:"Group id"},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'select'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'select'"}]},description:"Variant"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"Color"}}};u.__docgenInfo={description:"",methods:[],displayName:"CustomControls",props:{as:{required:!1,tsType:{name:"ElementType"},description:""},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"string"},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index"},loading:{required:!1,tsType:{name:"boolean"},description:"Metadata is loading"},disabled:{required:!1,tsType:{name:"boolean"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:"Selected: Use to support batch operations"},className:{required:!1,tsType:{name:"string"},description:""},active:{required:!1,tsType:{name:"boolean"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},badge:{required:!1,tsType:{name:"BadgeProps"},description:"Dialog badge"},status:{required:!1,tsType:{name:"DialogStatusProps"},description:"Dialog status"},extendedStatusLabel:{required:!1,tsType:{name:"string"},description:"Extended Status Label"},sender:{required:!1,tsType:{name:"AvatarProps"},description:"Sender"},updatedAt:{required:!1,tsType:{name:"string"},description:"Updated datetime"},updatedAtLabel:{required:!1,tsType:{name:"string"},description:"Updated label"},dueAt:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  /** Due date, ISO datetime */
  datetime: string;
  /** Visible label */
  label: string;
  /** Defaults to 'warning' */
  color?: 'warning' | 'danger' | 'neutral';
  /** Defaults to 'tinted' */
  variant?: 'outline' | 'tinted';
}`,signature:{properties:[{key:"datetime",value:{name:"string",required:!0},description:"Due date, ISO datetime"},{key:"label",value:{name:"string",required:!0},description:"Visible label"},{key:"color",value:{name:"union",raw:"'warning' | 'danger' | 'neutral'",elements:[{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'neutral'"}],required:!1},description:"Defaults to 'warning'"},{key:"variant",value:{name:"union",raw:"'outline' | 'tinted'",elements:[{name:"literal",value:"'outline'"},{name:"literal",value:"'tinted'"}],required:!1},description:"Defaults to 'tinted'"}]}},description:"Due date"},archived:{required:!1,tsType:{name:"boolean"},description:"Dialog is moved to archive"},archivedAt:{required:!1,tsType:{name:"string"},description:"Archived date time"},archivedAtLabel:{required:!1,tsType:{name:"string"},description:"Archived label"},trashed:{required:!1,tsType:{name:"boolean"},description:"Dialog is moved to trash"},trashedAt:{required:!1,tsType:{name:"string"},description:"Deleted at date time"},trashedAtLabel:{required:!1,tsType:{name:"string"},description:"Deleted label"},draftsLabel:{required:!1,tsType:{name:"string"},description:"Drafts label"},sentCount:{required:!1,tsType:{name:"number"},description:"Number of submissions sent"},receivedCount:{required:!1,tsType:{name:"number"},description:"Number of received transmissions"},attachmentsCount:{required:!1,tsType:{name:"number"},description:"Attachments count"},attachmentsLabel:{required:!1,tsType:{name:"string"},description:"Attachments label"},transmissionsLabel:{required:!1,tsType:{name:"string"},description:"Transmissions label"},activityLog:{required:!1,tsType:{name:"DialogMetadataButtonProps"},description:"Activity Log"},tooltips:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"string"}],raw:"Record<string, string>"},description:"Tooltips"},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},title:{required:!0,tsType:{name:"string"},description:"Dialog title"},id:{required:!1,tsType:{name:"string"},description:"Dialog id"},recipient:{required:!1,tsType:{name:"AvatarProps"},description:"Dialog Recipient"},recipientLabel:{required:!1,tsType:{name:"string"},description:"Dialog Recipient"},grouped:{required:!1,tsType:{name:"boolean"},description:"Group recipient, show both sender and recipient avatars"},summary:{required:!1,tsType:{name:"string"},description:"Dialog summary"},size:{required:!1,tsType:{name:"union",raw:"'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Dialog size"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},selectable:{required:!1,tsType:{name:"boolean"},description:"Selectable: Use to support batch operations"},unread:{required:!1,tsType:{name:"boolean"},description:"Dialog has not been opened or is marked as unread"},unreadLabel:{required:!1,tsType:{name:"string"},description:"Dialog unread label"},unreadItems:{required:!1,tsType:{name:"boolean"},description:"Dialog has unread items"},unreadItemsLabel:{required:!1,tsType:{name:"string"},description:"Dialog unread items label"},seenByLog:{required:!1,tsType:{name:"SeenByLogProps"},description:"Seen by log"},groupId:{required:!1,tsType:{name:"string"},description:"Group id"},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'select'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'select'"}]},description:"Variant"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"Color"}}};c.__docgenInfo={description:"",methods:[],displayName:"HighlightWords",props:{as:{required:!1,tsType:{name:"ElementType"},description:""},href:{required:!1,tsType:{name:"string"},description:""},onClick:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},onKeyPress:{required:!1,tsType:{name:"KeyboardEventHandler"},description:""},ariaLabel:{required:!1,tsType:{name:"string"},description:""},tabIndex:{required:!1,tsType:{name:"number"},description:"Tab index"},loading:{required:!1,tsType:{name:"boolean"},description:"Metadata is loading"},disabled:{required:!1,tsType:{name:"boolean"},description:""},selected:{required:!1,tsType:{name:"boolean"},description:"Selected: Use to support batch operations"},className:{required:!1,tsType:{name:"string"},description:""},active:{required:!1,tsType:{name:"boolean"},description:""},children:{required:!1,tsType:{name:"ReactReactNode",raw:"React.ReactNode"},description:""},expanded:{required:!1,tsType:{name:"boolean"},description:""},collapsible:{required:!1,tsType:{name:"boolean"},description:""},ariaControlsId:{required:!1,tsType:{name:"string"},description:""},badge:{required:!1,tsType:{name:"BadgeProps"},description:"Dialog badge"},status:{required:!1,tsType:{name:"DialogStatusProps"},description:"Dialog status"},extendedStatusLabel:{required:!1,tsType:{name:"string"},description:"Extended Status Label"},sender:{required:!1,tsType:{name:"AvatarProps"},description:"Sender"},updatedAt:{required:!1,tsType:{name:"string"},description:"Updated datetime"},updatedAtLabel:{required:!1,tsType:{name:"string"},description:"Updated label"},dueAt:{required:!1,tsType:{name:"signature",type:"object",raw:`{
  /** Due date, ISO datetime */
  datetime: string;
  /** Visible label */
  label: string;
  /** Defaults to 'warning' */
  color?: 'warning' | 'danger' | 'neutral';
  /** Defaults to 'tinted' */
  variant?: 'outline' | 'tinted';
}`,signature:{properties:[{key:"datetime",value:{name:"string",required:!0},description:"Due date, ISO datetime"},{key:"label",value:{name:"string",required:!0},description:"Visible label"},{key:"color",value:{name:"union",raw:"'warning' | 'danger' | 'neutral'",elements:[{name:"literal",value:"'warning'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'neutral'"}],required:!1},description:"Defaults to 'warning'"},{key:"variant",value:{name:"union",raw:"'outline' | 'tinted'",elements:[{name:"literal",value:"'outline'"},{name:"literal",value:"'tinted'"}],required:!1},description:"Defaults to 'tinted'"}]}},description:"Due date"},archived:{required:!1,tsType:{name:"boolean"},description:"Dialog is moved to archive"},archivedAt:{required:!1,tsType:{name:"string"},description:"Archived date time"},archivedAtLabel:{required:!1,tsType:{name:"string"},description:"Archived label"},trashed:{required:!1,tsType:{name:"boolean"},description:"Dialog is moved to trash"},trashedAt:{required:!1,tsType:{name:"string"},description:"Deleted at date time"},trashedAtLabel:{required:!1,tsType:{name:"string"},description:"Deleted label"},draftsLabel:{required:!1,tsType:{name:"string"},description:"Drafts label"},sentCount:{required:!1,tsType:{name:"number"},description:"Number of submissions sent"},receivedCount:{required:!1,tsType:{name:"number"},description:"Number of received transmissions"},attachmentsCount:{required:!1,tsType:{name:"number"},description:"Attachments count"},attachmentsLabel:{required:!1,tsType:{name:"string"},description:"Attachments label"},transmissionsLabel:{required:!1,tsType:{name:"string"},description:"Transmissions label"},activityLog:{required:!1,tsType:{name:"DialogMetadataButtonProps"},description:"Activity Log"},tooltips:{required:!1,tsType:{name:"Record",elements:[{name:"string"},{name:"string"}],raw:"Record<string, string>"},description:"Tooltips"},highlightWords:{required:!1,tsType:{name:"Array",elements:[{name:"string"}],raw:"string[]"},description:"Highlight words, ie. search terms"},title:{required:!0,tsType:{name:"string"},description:"Dialog title"},id:{required:!1,tsType:{name:"string"},description:"Dialog id"},recipient:{required:!1,tsType:{name:"AvatarProps"},description:"Dialog Recipient"},recipientLabel:{required:!1,tsType:{name:"string"},description:"Dialog Recipient"},grouped:{required:!1,tsType:{name:"boolean"},description:"Group recipient, show both sender and recipient avatars"},summary:{required:!1,tsType:{name:"string"},description:"Dialog summary"},size:{required:!1,tsType:{name:"union",raw:"'md' | 'lg' | 'xl'",elements:[{name:"literal",value:"'md'"},{name:"literal",value:"'lg'"},{name:"literal",value:"'xl'"}]},description:"Dialog size"},controls:{required:!1,tsType:{name:"ReactNode"},description:"Custom controls"},selectable:{required:!1,tsType:{name:"boolean"},description:"Selectable: Use to support batch operations"},unread:{required:!1,tsType:{name:"boolean"},description:"Dialog has not been opened or is marked as unread"},unreadLabel:{required:!1,tsType:{name:"string"},description:"Dialog unread label"},unreadItems:{required:!1,tsType:{name:"boolean"},description:"Dialog has unread items"},unreadItemsLabel:{required:!1,tsType:{name:"string"},description:"Dialog unread items label"},seenByLog:{required:!1,tsType:{name:"SeenByLogProps"},description:"Seen by log"},groupId:{required:!1,tsType:{name:"string"},description:"Group id"},variant:{required:!1,tsType:{name:"union",raw:"'default' | 'select'",elements:[{name:"literal",value:"'default'"},{name:"literal",value:"'select'"}]},description:"Variant"},color:{required:!1,tsType:{name:"union",raw:`| 'inherit'
| 'company'
| 'person'
| 'neutral'
| 'success'
| 'warning'
| 'error'
| 'danger'
| 'info'
| 'alert'`,elements:[{name:"literal",value:"'inherit'"},{name:"literal",value:"'company'"},{name:"literal",value:"'person'"},{name:"literal",value:"'neutral'"},{name:"literal",value:"'success'"},{name:"literal",value:"'warning'"},{name:"literal",value:"'error'"},{name:"literal",value:"'danger'"},{name:"literal",value:"'info'"},{name:"literal",value:"'alert'"}]},description:"Color"}}};const ae=["Default","Unread","UnreadTrashed","UnreadItems","UnreadItemsArchived","SeenByEndUser","SeenByMultiple","UnopenedContent","MarkedAsUnread","GroupedAvatars","RequiresAttention","DueAt","InProgress","Completed","AttachmentsCount","AttachmentsLabel","Draft","DraftAndStatus","Archived","ArchivedBy","ArchivedAt","Trashed","TrashedAt","TrashedBy","SentCount","ReceivedCount","Transmissions","WithTooltips","Loading","LongTitle","LongSummary","Selectable","Sizes","AsLink","CustomControls","HighlightWords"];p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...p.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    unread: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Slettet',
    unread: true
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    unreadItems: true
  }
}`,...y.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert',
    unreadItems: true
  }
}`,...f.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog
  }
}`,...h.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog,
    badge: {
      label: 'Uåpnet innhold'
    }
  }
}`,...T.parameters?.docs?.source}}};q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    seenByLog,
    unread: true
  }
}`,...q.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    grouped: true
  }
}`,...A.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    }
  }
}`,...t.parameters?.docs?.source}}};L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    dueAt: {
      datetime: '2025-01-01',
      label: 'Frist: 1. januar 2025'
    }
  }
}`,...L.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    }
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    }
  }
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    attachmentsCount: 2
  }
}`,...l.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...AttachmentsCount.args,
    attachmentsLabel: '2 vedlegg'
  }
}`,...S.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    summary: undefined,
    recipient: undefined,
    draftsLabel: 'Utkast'
  }
}`,...D.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    draftsLabel: 'Utkast'
  }
}`,...C.parameters?.docs?.source}}};I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    archived: true,
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert'
  }
}`,...I.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    archived: true,
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert av deg'
  }
}`,...w.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    archived: true,
    archivedAt: '2024-11-27',
    archivedAtLabel: 'Arkivert 27.11.2024'
  }
}`,...x.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    trashed: true,
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Papirkurv'
  }
}`,...k.parameters?.docs?.source}}};U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    trashed: true,
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Slettet 27.11.2024'
  }
}`,...U.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    ...RequiresAttention.args,
    trashed: true,
    trashedAt: '2024-11-27',
    trashedAtLabel: 'Slettet av deg'
  }
}`,...R.parameters?.docs?.source}}};P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: {
    ...InProgress.args,
    sentCount: 1
  }
}`,...P.parameters?.docs?.source}}};M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    ...Completed.args,
    receivedCount: 2
  }
}`,...M.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    summary: undefined,
    sentCount: 2,
    receivedCount: 3
  }
}`,...N.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...j.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.'
  }
}`,...E.parameters?.docs?.source}}};z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    summary: 'Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit.\\n\\nCras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean lacinia bibendum nulla sed consectetur. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Nullam id dolor id nibh ultricies vehicula ut id elit.'
  }
}`,...z.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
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
}`,..._.parameters?.docs?.source}}};O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return sizes?.map(size => {
    return <Fragment key={size}>
        <DialogListItem {...args} size={size} status={{
        value: 'in-progress',
        label: 'Under arbeid'
      }} />

        <MetaItem as={'li'}>{size}</MetaItem>
      </Fragment>;
  });
}`,...O.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return <DialogListItem {...args} status={{
    value: 'in-progress',
    label: 'Under arbeid'
  }} ariaLabel="Title" as="a" href="//vg.no" />;
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return <DialogListItem {...args} status={{
    value: 'in-progress',
    label: 'Under arbeid'
  }} controls={<ContextMenu {...contextMenu} />} ariaLabel="Title" as="a" href="//vg.no" />;
}`,...u.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`(args: DialogListItemProps) => {
  return <DialogListItem {...args} status={{
    value: 'in-progress',
    label: 'Under arbeid'
  }} controls={<ContextMenu {...contextMenu} />} title="Title with highlighted text" summary="Summary with highlighted text" highlightWords={['title', 'highlight']} ariaLabel="Title" as="a" href="//vg.no" />;
}`,...c.parameters?.docs?.source}}};const pe=Object.freeze(Object.defineProperty({__proto__:null,Archived:I,ArchivedAt:x,ArchivedBy:w,AsLink:d,AttachmentsCount:l,AttachmentsLabel:S,Completed:s,CustomControls:u,Default:p,Draft:D,DraftAndStatus:C,DueAt:L,GroupedAvatars:A,HighlightWords:c,InProgress:o,Loading:j,LongSummary:z,LongTitle:E,MarkedAsUnread:q,ReceivedCount:M,RequiresAttention:t,SeenByEndUser:v,SeenByMultiple:h,Selectable:_,SentCount:P,Sizes:O,Transmissions:N,Trashed:k,TrashedAt:U,TrashedBy:R,UnopenedContent:T,Unread:g,UnreadItems:y,UnreadItemsArchived:f,UnreadTrashed:b,WithTooltips:B,__namedExportsOrder:ae,default:re},Symbol.toStringTag,{value:"Module"}));export{I as A,s as C,p as D,A as G,o as I,q as M,M as R,v as S,N as T,T as U,pe as a,D as b,C as c,t as d,h as e,P as f,k as g,g as h};
