import{n as e,r as t}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as n,on as r}from"./iframe-DOKdghws.js";import{n as i,t as a}from"./DialogHistoryItem-D8-kWU_w.js";import{n as o,t as s}from"./SeenByLog-5EesST1b.js";import{n as c,t as l}from"./TransmissionList-BBeVz1BR.js";import{n as u,t as d}from"./transmissions-BdK9y6Gn.js";import{n as f,r as p}from"./seenByLog-BXvBxCTd.js";var m=t({Default:()=>v,MultipleActivities:()=>x,Transmissions:()=>y,TransmissionsUnread:()=>b,__namedExportsOrder:()=>S,default:()=>_}),h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{h=n(),i(),o(),c(),f(),d(),g=r(),_={title:`Inbox/Dialog/DialogHistory`,component:a,tags:[`skip-test`],parameters:{},args:{expandLabel:`Vis flere detaljer`,collapseLabel:`Skjul detajer`}},v={args:{items:[{id:`1`,byline:`I dag kl 12:00`,datetime:`2023-10-01T12:00:00Z`,summary:`Dialogen ble opprettet.`}]}},y={args:{items:[{id:`3`,children:(0,g.jsx)(l,{items:[u[1],u[2]]})},{id:`2`,children:(0,g.jsx)(l,{items:[u[1],u[0]]})},{id:`3`,children:(0,g.jsx)(l,{items:[u[1],u[2]]})},{id:`4`,children:(0,g.jsx)(l,{items:[u[1],u[0]]})},{id:`5`,children:(0,g.jsx)(l,{items:[u[1],u[2]]})},{id:`6`,children:(0,g.jsx)(l,{items:[u[1],u[0]]})}],maxItems:2}},b=()=>{let[e,t]=(0,h.useState)([]),n=({id:e,children:n})=>((0,h.useEffect)(()=>{t(t=>[...t,e])},[e]),n),r=[u[1],u[0],u[1],u[0],u[1],u[0]].map((t,r)=>{let i=`t`+r;return{...t,unread:t.unread&&!e.includes(i),children:(0,g.jsx)(n,{id:i,children:(0,g.jsx)(`p`,{children:`Åpnet`})}),id:i}}),i=[{id:`3`,unread:r[0].unread,children:(0,g.jsx)(l,{items:[r[0],r[1]]})},{id:`2`,unread:r[2].unread,children:(0,g.jsx)(l,{items:[r[2],r[3]]})},{id:`3`,unread:r[4].unread,children:(0,g.jsx)(l,{items:[r[4],r[5]]})}];return(0,g.jsx)(a,{items:i})},x={args:{items:[{byline:`I dag kl 12:00`,datetime:`2023-10-01T12:00:00Z`,summary:`Dialogen ble slettet.`},{id:`1`,items:[{byline:`I dag kl 12:00`,datetime:`2023-10-01T12:00:00Z`,summary:`Dialogen ble slettet.`},{children:(0,g.jsx)(l,{items:[u[1],u[2]]})},{byline:`Kl 10:00`,datetime:`2023-10-01T12:00:00Z`,summary:`Dialogen ble opprettet.`},{children:(0,g.jsx)(s,{...p})}]},{byline:`I dag kl 12:00`,datetime:`2023-10-01T12:00:00Z`,summary:`Dialogen ble opprettet.`}]}},b.__docgenInfo={description:``,methods:[],displayName:`TransmissionsUnread`},S=[`Default`,`Transmissions`,`TransmissionsUnread`,`MultipleActivities`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '1',
      byline: 'I dag kl 12:00',
      datetime: '2023-10-01T12:00:00Z',
      summary: 'Dialogen ble opprettet.'
    }]
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '3',
      children: <TransmissionList items={[transmissions[1], transmissions[2]]} />
    }, {
      id: '2',
      children: <TransmissionList items={[transmissions[1], transmissions[0]]} />
    }, {
      id: '3',
      children: <TransmissionList items={[transmissions[1], transmissions[2]]} />
    }, {
      id: '4',
      children: <TransmissionList items={[transmissions[1], transmissions[0]]} />
    }, {
      id: '5',
      children: <TransmissionList items={[transmissions[1], transmissions[2]]} />
    }, {
      id: '6',
      children: <TransmissionList items={[transmissions[1], transmissions[0]]} />
    }],
    maxItems: 2
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`() => {
  const [read, setRead] = useState<string[]>([]);
  const RenderChild = ({
    id,
    children
  }: {
    id: string;
    children?: React.ReactNode;
  }) => {
    useEffect(() => {
      setRead(prev => [...prev, id]);
    }, [id]);
    return children;
  };
  const list = [transmissions[1], transmissions[0], transmissions[1], transmissions[0], transmissions[1], transmissions[0]].map((item, index) => {
    const id = 't' + index;
    return {
      ...item,
      unread: item.unread && !read.includes(id),
      children: <RenderChild id={id}>
          <p>Åpnet</p>
        </RenderChild>,
      id
    };
  });
  const items = [{
    id: '3',
    unread: list[0].unread,
    children: <TransmissionList items={[list[0], list[1]]} />
  }, {
    id: '2',
    unread: list[2].unread,
    children: <TransmissionList items={[list[2], list[3]]} />
  }, {
    id: '3',
    unread: list[4].unread,
    children: <TransmissionList items={[list[4], list[5]]} />
  }];
  return <DialogHistory items={items} />;
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      byline: 'I dag kl 12:00',
      datetime: '2023-10-01T12:00:00Z',
      summary: 'Dialogen ble slettet.'
    }, {
      id: '1',
      items: [{
        byline: 'I dag kl 12:00',
        datetime: '2023-10-01T12:00:00Z',
        summary: 'Dialogen ble slettet.'
      }, {
        children: <TransmissionList items={[transmissions[1], transmissions[2]]} />
      }, {
        byline: 'Kl 10:00',
        datetime: '2023-10-01T12:00:00Z',
        summary: 'Dialogen ble opprettet.'
      }, {
        children: <SeenByLog {...seenByLog} />
      }]
    }, {
      byline: 'I dag kl 12:00',
      datetime: '2023-10-01T12:00:00Z',
      summary: 'Dialogen ble opprettet.'
    }]
  }
}`,...x.parameters?.docs?.source}}}})))()}export{C as i,m as n,y as r,v as t};