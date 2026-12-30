import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{n,t as r}from"./DialogMetadata-Czt9ODXH.js";var i=t({ActivityLog:()=>y,Archived:()=>h,Completed:()=>m,CompletedDueAt:()=>d,CompletedDueAtExpired:()=>f,Draft:()=>o,DueAt:()=>c,DueAtExpired:()=>u,DueAtSoon:()=>l,InProgress:()=>p,NotApplicable:()=>_,RequiresAttention:()=>s,Transmissions:()=>v,Trashed:()=>g,WithExtendedStatus:()=>b,WithTooltips:()=>x,__namedExportsOrder:()=>S,default:()=>a}),a,o,s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),a={title:`Inbox/Dialog/DialogMetadata`,component:r,parameters:{},args:{updatedAt:`1999-05-26`,updatedAtLabel:`26. mai 1999 kl. 22.45`,tooltips:{updatedAt:`Sist oppdatert`}}},o={args:{draftsLabel:`Utkast`}},s={args:{status:{value:`requires-attention`,label:`Krever handling`}}},c={args:{status:{value:`requires-attention`,label:`Krever handling`},dueAt:{datetime:`2000-01-01`,label:`Frist: 1. januar 2001`}}},l={args:{status:{value:`requires-attention`,label:`Krever handling`},dueAt:{datetime:`2000-01-01`,color:`danger`,label:`Frist: 1. januar 2001`}}},u={args:{status:{value:`requires-attention`,label:`Krever handling`},dueAt:{datetime:`2000-01-01`,color:`danger`,label:`Frist utgått: 1. januar 2001`}}},d={args:{status:{value:`completed`,label:`Avsluttet`},dueAt:{datetime:`2000-01-01`,color:`neutral`,variant:`outline`,label:`Frist: 1. januar 2001`}}},f={args:{status:{value:`completed`,label:`Avsluttet`},dueAt:{datetime:`2000-01-01`,color:`neutral`,variant:`outline`,label:`Frist utgått: 1. januar 2001`}}},p={args:{status:{value:`in-progress`,label:`Under arbeid`},sentCount:1,attachmentsCount:1}},m={args:{status:{value:`completed`,label:`Avsluttet`},sentCount:1,attachmentsCount:1,receivedCount:1}},h={args:{status:{value:`completed`,label:`Avsluttet`},sentCount:1,attachmentsCount:1,receivedCount:1,archivedAt:`1999-05-26`,archivedAtLabel:`Arkivert`}},g={args:{status:{value:`completed`,label:`Avsluttet`},sentCount:1,attachmentsCount:1,receivedCount:1,trashedAt:`1999-05-26`,trashedAtLabel:`Slettet`}},_={args:{status:{value:`not-applicable`}}},v={args:{status:{value:`not-applicable`},sentCount:2,receivedCount:4}},y={args:{status:{value:`completed`,label:`Avsluttet`},activityLog:{label:`Aktivitetslogg`,onClick:()=>alert(`Open activity log`)}}},b={args:{status:{value:`in-progress`,label:`Under arbeid`},extendedStatusLabel:`Venter på svar`,sentCount:1,attachmentsCount:2}},x={args:{status:{value:`in-progress`,label:`Under arbeid`},extendedStatusLabel:`Venter på svar`,sentCount:1,receivedCount:2,attachmentsCount:2,tooltips:{status:`Tjenesteiers status`,extendedStatus:`Utvidet status`,sent:`Sendte meldinger`,received:`Meldinger mottatt`,attachments:`Vedlegg`,updatedAt:`Sist oppdatert`,dueAt:`Frist`,trashedAt:`Slettet`,archivedAt:`Arkivert`,transmissions:`Overførsler`,activityLog:`Aktivitetslogg`}}},S=[`Draft`,`RequiresAttention`,`DueAt`,`DueAtSoon`,`DueAtExpired`,`CompletedDueAt`,`CompletedDueAtExpired`,`InProgress`,`Completed`,`Archived`,`Trashed`,`NotApplicable`,`Transmissions`,`ActivityLog`,`WithExtendedStatus`,`WithTooltips`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    draftsLabel: 'Utkast'
  }
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    }
  }
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    },
    dueAt: {
      datetime: '2000-01-01',
      label: 'Frist: 1. januar 2001'
    }
  }
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    },
    dueAt: {
      datetime: '2000-01-01',
      color: 'danger',
      label: 'Frist: 1. januar 2001'
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    },
    dueAt: {
      datetime: '2000-01-01',
      color: 'danger',
      label: 'Frist utgått: 1. januar 2001'
    }
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    },
    dueAt: {
      datetime: '2000-01-01',
      color: 'neutral',
      variant: 'outline',
      label: 'Frist: 1. januar 2001'
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    },
    dueAt: {
      datetime: '2000-01-01',
      color: 'neutral',
      variant: 'outline',
      label: 'Frist utgått: 1. januar 2001'
    }
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    },
    sentCount: 1,
    attachmentsCount: 1
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    },
    sentCount: 1,
    attachmentsCount: 1,
    receivedCount: 1
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    },
    sentCount: 1,
    attachmentsCount: 1,
    receivedCount: 1,
    archivedAt: '1999-05-26',
    archivedAtLabel: 'Arkivert'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    },
    sentCount: 1,
    attachmentsCount: 1,
    receivedCount: 1,
    trashedAt: '1999-05-26',
    trashedAtLabel: 'Slettet'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'not-applicable'
    }
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'not-applicable'
    },
    sentCount: 2,
    receivedCount: 4
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'completed',
      label: 'Avsluttet'
    },
    activityLog: {
      label: 'Aktivitetslogg',
      onClick: () => alert('Open activity log')
    }
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    },
    extendedStatusLabel: 'Venter på svar',
    sentCount: 1,
    attachmentsCount: 2
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    },
    extendedStatusLabel: 'Venter på svar',
    sentCount: 1,
    receivedCount: 2,
    attachmentsCount: 2,
    tooltips: {
      status: 'Tjenesteiers status',
      extendedStatus: 'Utvidet status',
      sent: 'Sendte meldinger',
      received: 'Meldinger mottatt',
      attachments: 'Vedlegg',
      updatedAt: 'Sist oppdatert',
      dueAt: 'Frist',
      trashedAt: 'Slettet',
      archivedAt: 'Arkivert',
      transmissions: 'Overførsler',
      activityLog: 'Aktivitetslogg'
    }
  }
}`,...x.parameters?.docs?.source}}}})))()}export{c as a,_ as c,C as d,o as i,s as l,m as n,u as o,i as r,p as s,y as t,v as u};