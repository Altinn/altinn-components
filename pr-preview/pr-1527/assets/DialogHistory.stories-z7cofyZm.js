var b=Object.defineProperty;var p=(l,c)=>b(l,"name",{value:c,configurable:!0});import{a8 as n,ab as g}from"./iframe-DVBLGhVg.js";import{t as s}from"./transmissions-CzpltUNx.js";import{s as x}from"./seenByLog-9sbnLyZl.js";import{D as h}from"./DialogHistoryItem-CgHh4Dkr.js";import{T as e}from"./TransmissionList-DI71qLIu.js";import{S as j}from"./SeenByLog-BVKAZ3WI.js";const D={title:"Inbox/Dialog/DialogHistory",component:h,tags:["skip-test"],parameters:{},args:{expandLabel:"Vis flere detaljer",collapseLabel:"Skjul detajer"}},m={args:{items:[{id:"1",byline:"I dag kl 12:00",datetime:"2023-10-01T12:00:00Z",summary:"Dialogen ble opprettet."}]}},o={args:{items:[{id:"3",children:n.jsx(e,{items:[s[1],s[2]]})},{id:"2",children:n.jsx(e,{items:[s[1],s[0]]})},{id:"3",children:n.jsx(e,{items:[s[1],s[2]]})},{id:"4",children:n.jsx(e,{items:[s[1],s[0]]})},{id:"5",children:n.jsx(e,{items:[s[1],s[2]]})},{id:"6",children:n.jsx(e,{items:[s[1],s[0]]})}],maxItems:2}},t=p(()=>{const[l,c]=g.useState([]),y=p(({id:r,children:u})=>(g.useEffect(()=>{c(a=>[...a,r])},[r]),u),"RenderChild"),i=[s[1],s[0],s[1],s[0],s[1],s[0]].map((r,u)=>{const a="t"+u;return{...r,unread:r.unread&&!l.includes(a),children:n.jsx(y,{id:a,children:n.jsx("p",{children:"Åpnet"})}),id:a}}),T=[{id:"3",unread:i[0].unread,children:n.jsx(e,{items:[i[0],i[1]]})},{id:"2",unread:i[2].unread,children:n.jsx(e,{items:[i[2],i[3]]})},{id:"3",unread:i[4].unread,children:n.jsx(e,{items:[i[4],i[5]]})}];return n.jsx(h,{items:T})},"TransmissionsUnread"),d={args:{items:[{byline:"I dag kl 12:00",datetime:"2023-10-01T12:00:00Z",summary:"Dialogen ble slettet."},{id:"1",items:[{byline:"I dag kl 12:00",datetime:"2023-10-01T12:00:00Z",summary:"Dialogen ble slettet."},{children:n.jsx(e,{items:[s[1],s[2]]})},{byline:"Kl 10:00",datetime:"2023-10-01T12:00:00Z",summary:"Dialogen ble opprettet."},{children:n.jsx(j,{...x})}]},{byline:"I dag kl 12:00",datetime:"2023-10-01T12:00:00Z",summary:"Dialogen ble opprettet."}]}};t.__docgenInfo={description:"",methods:[],displayName:"TransmissionsUnread"};const f=["Default","Transmissions","TransmissionsUnread","MultipleActivities"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    items: [{
      id: '1',
      byline: 'I dag kl 12:00',
      datetime: '2023-10-01T12:00:00Z',
      summary: 'Dialogen ble opprettet.'
    }]
  }
}`,...m.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`() => {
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
}`,...t.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}};const v=Object.freeze(Object.defineProperty({__proto__:null,Default:m,MultipleActivities:d,Transmissions:o,TransmissionsUnread:t,__namedExportsOrder:f,default:D},Symbol.toStringTag,{value:"Module"}));export{m as D,o as T,v as a};
