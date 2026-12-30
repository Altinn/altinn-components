import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./DialogContact-B6YnjoYW.js";import{n as o,t as s}from"./DialogActions-FE30v10Q.js";import{a as c,i as l,n as u,o as d,r as f,t as p}from"./dialog-YiQw-oBI.js";import{n as m,t as h}from"./DialogAttachments-QZ54dlBn.js";import{n as g,t as _}from"./TransmissionList-BBeVz1BR.js";import{n as v,t as y}from"./transmissions-BdK9y6Gn.js";var b,x;function S(){return(S=e((()=>{g(),y(),b=r(),x={items:[{id:`t0`,items:[{children:(0,b.jsx)(_,{items:[{...v[3],unread:!0},v[2]]})}]},{id:`t1`,items:[{children:(0,b.jsx)(_,{items:[{...v[1],unread:!0},v[0]]})}]},{id:`t2`,items:[{children:(0,b.jsx)(_,{items:[{...v[1],unread:!1},v[0]]})}]},{id:`t3`,items:[{children:(0,b.jsx)(_,{items:[{...v[1],unread:!1},v[0]]})}]},{id:`t4`,items:[{children:(0,b.jsx)(_,{items:[{...v[1],unread:!1},v[0]]})}]}]}})))()}var C=t({ActivityLog:()=>M,Completed:()=>A,Default:()=>D,InProgress:()=>k,RequiresAttention:()=>O,Transmissions:()=>j,__namedExportsOrder:()=>N,default:()=>E}),w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{w=n(),i(),o(),d(),m(),g(),u(),l(),S(),T=r(),E={title:`Inbox/Dialog`,component:a,parameters:{},argTypes:{children:{control:`text`}},args:{...p}},D={args:{children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Summary.`}),` `,(0,T.jsx)(h,{title:`2 vedlegg`,items:[{label:`Dokument 1.pdf`,href:`#`},{label:`Dokument 2.pdf`,href:`#`}]}),(0,T.jsx)(s,{items:[{id:`1`,priority:`primary`,label:`Primær`},{id:`2`,priority:`secondary`,label:`Sekundær`}]})]})}},O={args:{...p,status:{value:`requires-attention`,label:`Krever handling`},updatedAt:`2025-02-14T23:27:37.383Z`,updatedAtLabel:`Sist oppdatert: 15. februar 2025 kl. 08.30`,attachmentsCount:1,dueAt:{datetime:`2025-05-31T21:59:59.999Z`,label:`Frist: 31. mai 2025`},history:{items:[{byline:`I dag kl 14.00`,summary:`Dialogen ble opprettet`}]},children:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(`p`,{children:`Du må levere bedriftsdata innen 31. mai.`}),(0,T.jsx)(s,{items:[{id:`1`,priority:`primary`,label:`Til rapportering`}]})]})}},k={args:{...p,sentCount:1,status:{value:`in-progress`,label:`Under arbeid`},updatedAt:`2025-02-14T23:27:37.383Z`,updatedAtLabel:`Sist oppdatert: 20. februar 2025 kl. 00.27`,attachmentsCount:1,history:{items:[{children:(0,T.jsx)(_,{items:[{id:`1`,byline:`Jakob Nielsen, 20. februar kl 00.27`,sender:{name:`Jakob Nielsen`},title:`Bedriftsdata er sendt inn`,attachments:{items:[{href:`#`,label:`Bedriftsdata.pdf`}]}}]})},{byline:`15. februar 2025 kl. 08.30`,summary:`Dialogen ble opprettet`}]},children:(0,T.jsx)(T.Fragment,{children:(0,T.jsx)(`p`,{children:`Bedriftsdata er mottatt. Du vil få et varsel når innsendingen er behandlet.`})})}},A={args:{sentCount:5,receivedCount:5,history:{items:[{children:(0,T.jsx)(_,{items:[{id:`2`,byline:`SSB, 20. februar kl 00.27`,sender:p.sender,title:`Bedriftsdata er godkjent`,type:{value:`acceptance`,label:`Godkjent`},unread:!0,badge:{color:`company`,label:`Ny tilbakemelding`},attachments:{items:[{href:`#`,label:`Vedtak om godkjenning.pdf`}]}},{id:`1`,byline:`Jakob Nielsen, 20. februar kl 00.27`,sender:{name:`Jakob Nielsen`},title:`Bedriftsdata er sendt inn`,attachments:{items:[{href:`#`,label:`Bedriftsdata.pdf`}]}}]})},{byline:`15. februar 2025 kl. 08.30`,summary:`Dialogen ble opprettet`}],maxItems:3,expandLabel:`Vis mer`,collapseLabel:`Vis mindre`}}},j={args:{children:void 0,status:void 0,sentCount:5,receivedCount:5,badge:{color:`company`,label:`2 uleste`},history:{...x,maxItems:3,expandLabel:`Vis mer`,collapseLabel:`Vis mindre`}}},M=()=>{let[e,t]=(0,w.useState)(!1);return(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(a,{...p,sentCount:5,receivedCount:5,history:{...x,maxItems:3,expandLabel:`Vis mer`,collapseLabel:`Vis mindre`},activityLog:{label:`Aktivitetslogg`,onClick:()=>t(!e)}}),(0,T.jsx)(c,{...f,title:p.title,open:e,onClose:()=>t(!1)})]})},M.__docgenInfo={description:``,methods:[],displayName:`ActivityLog`},N=[`Default`,`RequiresAttention`,`InProgress`,`Completed`,`Transmissions`,`ActivityLog`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    children: <>
        <p>Summary.</p>{' '}
        <DialogAttachments title="2 vedlegg" items={[{
        label: 'Dokument 1.pdf',
        href: '#'
      }, {
        label: 'Dokument 2.pdf',
        href: '#'
      }]} />
        <DialogActions items={[{
        id: '1',
        priority: 'primary',
        label: 'Primær'
      }, {
        id: '2',
        priority: 'secondary',
        label: 'Sekundær'
      }]} />
      </>
  }
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...dialog,
    status: {
      value: 'requires-attention',
      label: 'Krever handling'
    },
    updatedAt: '2025-02-14T23:27:37.383Z',
    updatedAtLabel: 'Sist oppdatert: 15. februar 2025 kl. 08.30',
    attachmentsCount: 1,
    dueAt: {
      datetime: '2025-05-31T21:59:59.999Z',
      label: 'Frist: 31. mai 2025'
    },
    history: {
      items: [{
        byline: 'I dag kl 14.00',
        summary: 'Dialogen ble opprettet'
      }]
    },
    children: <>
        <p>Du må levere bedriftsdata innen 31. mai.</p>
        <DialogActions items={[{
        id: '1',
        priority: 'primary',
        label: 'Til rapportering'
      }]} />
      </>
  }
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...dialog,
    sentCount: 1,
    status: {
      value: 'in-progress',
      label: 'Under arbeid'
    },
    updatedAt: '2025-02-14T23:27:37.383Z',
    updatedAtLabel: 'Sist oppdatert: 20. februar 2025 kl. 00.27',
    attachmentsCount: 1,
    history: {
      items: [{
        children: <TransmissionList items={[{
          id: '1',
          byline: 'Jakob Nielsen, 20. februar kl 00.27',
          sender: {
            name: 'Jakob Nielsen'
          },
          title: 'Bedriftsdata er sendt inn',
          attachments: {
            items: [{
              href: '#',
              label: 'Bedriftsdata.pdf'
            }]
          }
        }]} />
      }, {
        byline: '15. februar 2025 kl. 08.30',
        summary: 'Dialogen ble opprettet'
      }]
    },
    children: <>
        <p>Bedriftsdata er mottatt. Du vil få et varsel når innsendingen er behandlet.</p>
      </>
  }
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    sentCount: 5,
    receivedCount: 5,
    history: {
      items: [{
        children: <TransmissionList items={[{
          id: '2',
          byline: 'SSB, 20. februar kl 00.27',
          sender: dialog.sender,
          title: 'Bedriftsdata er godkjent',
          type: {
            value: 'acceptance',
            label: 'Godkjent'
          },
          unread: true,
          badge: {
            color: 'company',
            label: 'Ny tilbakemelding'
          },
          attachments: {
            items: [{
              href: '#',
              label: 'Vedtak om godkjenning.pdf'
            }]
          }
        }, {
          id: '1',
          byline: 'Jakob Nielsen, 20. februar kl 00.27',
          sender: {
            name: 'Jakob Nielsen'
          },
          title: 'Bedriftsdata er sendt inn',
          attachments: {
            items: [{
              href: '#',
              label: 'Bedriftsdata.pdf'
            }]
          }
        }]} />
      }, {
        byline: '15. februar 2025 kl. 08.30',
        summary: 'Dialogen ble opprettet'
      }],
      maxItems: 3,
      expandLabel: 'Vis mer',
      collapseLabel: 'Vis mindre'
    }
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    children: undefined,
    status: undefined,
    sentCount: 5,
    receivedCount: 5,
    badge: {
      color: 'company',
      label: '2 uleste'
    },
    history: {
      ...transmissionHistory,
      maxItems: 3,
      expandLabel: 'Vis mer',
      collapseLabel: 'Vis mindre'
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => {
  const [activityLogOpen, setActivityLogOpen] = useState(false);
  return <>
      <Dialog {...dialog} sentCount={5} receivedCount={5} history={{
      ...transmissionHistory,
      maxItems: 3,
      expandLabel: 'Vis mer',
      collapseLabel: 'Vis mindre'
    }} activityLog={{
      label: 'Aktivitetslogg',
      onClick: () => setActivityLogOpen(!activityLogOpen)
    }} />
      <DialogActivityLog {...dialogActivityLog} title={dialog.title} open={activityLogOpen} onClose={() => setActivityLogOpen(false)} />
    </>;
}`,...M.parameters?.docs?.source}}}})))()}export{C as n,P as r,D as t};