var f=Object.defineProperty;var r=(e,a)=>f(e,"name",{value:a,configurable:!0});import{aa as S,a7 as t,c as d}from"./iframe-ECh6I65M.js";import{A}from"./AccountNotificationSettings-CP1KMPsi.js";import{M as C,b as X,a as v}from"./ModalBody-BrMstPzf.js";import{L as j}from"./List-Dzyupewr.js";import{S as b}from"./SettingsItem-psOvoe8P.js";import{B as k}from"./ButtonGroup-kSBwwl0f.js";import"./preload-helper-Cc2_yIPf.js";import"./Fieldset-C3cRqRjQ.js";import"./Switch-n60vmCfG.js";import"./Field-C7eCcFzP.js";import"./Input-DOv10o5l.js";import"./Label-B5mqGHVC.js";import"./TextField-BnCiDkrA.js";import"./FieldBase-B5WtmU8r.js";import"./Typography-B5fIEvsu.js";import"./useHighlightedText-Cj1dfOiZ.js";import"./Section-CwZw6SXP.js";import"./Flex-Bi05-Rf6.js";import"./Avatar-Lpn5cNSv.js";import"./AvatarGroup-ROrb_UQN.js";import"./Heading-lWNBrLrt.js";import"./ListItem-Dg4b_4d6.js";import"./Badge-B8D6Ty8C.js";import"./Tooltip-BfUi6ubS.js";import"./ChevronUp-DQmK1GAk.js";import"./ChevronDown-XO8U9x7M.js";import"./ChevronRight-CJJwH2do.js";import"./SettingsItemBase-mrATix_h.js";import"./ItemMedia-5BF0NOYS.js";import"./ItemBase-C1Nqcpp5.js";import"./ItemLink-Pmpi5VVa.js";import"./ItemControls-CFTXq8QA.js";import"./SettingsModal-DIAwXFyN.js";import"./ButtonLabel-Ble24Igz.js";const mt={title:"Account/AccountNotificationSettings",component:A,tags:["autodocs"],parameters:{}},m={args:{}},o=r(e=>{const[a,i]=S.useState({...e}),n=r(p=>{const{type:h,checked:B,name:g,value:x}=p.target;i(h==="checkbox"?u=>({...u,[g]:B}):u=>({...u,[g]:x}))},"onChange");return t.jsx(A,{...e,...a,onChange:n})},"Controlled"),c=r(()=>t.jsx(o,{smsAlerts:!0,phone:"99005566"}),"SmsAlerts"),s=r(()=>t.jsx(o,{smsAlerts:!0,phone:"99005566",emailAlerts:!0,email:"mathias@brann.no"}),"SmsAndEmailAlerts"),l=r(({title:e="Aktør"})=>{const[a,i]=S.useState(!1),n=r(()=>{i(p=>!p)},"onToggle");return t.jsxs(t.Fragment,{children:[t.jsx(d,{onClick:n,children:"Åpne modal"}),t.jsxs(C,{"aria-label":e,open:a,onClose:n,children:[t.jsx(X,{title:e,children:t.jsx(j,{children:t.jsx(b,{id:"bb",icon:{name:"Bergen Bar",type:"company"},title:"Bergen Bar",description:"Org. nr. XXX XXX XXX"})})}),t.jsxs(v,{children:[t.jsx(s,{}),t.jsxs(k,{children:[t.jsx(d,{onClick:n,children:"Lagre og avslutt"}),t.jsx(d,{onClick:n,variant:"outline",children:"Avbryt"})]})]})]})]})},"AccountNotificationsModal"),ct=["Default","Controlled","SmsAlerts","SmsAndEmailAlerts","AccountNotificationsModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {}
}`,...m.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`(args: AccountNotificationSettingsProps) => {
  const [formData, setFormData] = useState({
    ...args
  });
  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    const {
      type,
      checked,
      name,
      value
    } = e.target;
    if (type === 'checkbox') {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: checked
        };
      });
    } else {
      setFormData(prevState => {
        return {
          ...prevState,
          [name]: value
        };
      });
    }
  };
  return <AccountNotificationSettings {...args} {...formData} onChange={onChange} />;
}`,...o.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" />;
}`,...c.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`() => {
  return <Controlled smsAlerts={true} phone="99005566" emailAlerts={true} email="mathias@brann.no" />;
}`,...s.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`({
  title = 'Aktør'
}) => {
  const [open, setOpen] = useState<boolean>(false);
  const onToggle = () => {
    setOpen(prevState => !prevState);
  };
  return <>
      <Button onClick={onToggle}>Åpne modal</Button>
      <ModalBase aria-label={title} open={open} onClose={onToggle}>
        <ModalHeader title={title}>
          <List>
            <SettingsItem id="bb" icon={{
            name: 'Bergen Bar',
            type: 'company'
          }} title="Bergen Bar" description="Org. nr. XXX XXX XXX" />
          </List>
        </ModalHeader>
        <ModalBody>
          <SmsAndEmailAlerts />
          <ButtonGroup>
            <Button onClick={onToggle}>Lagre og avslutt</Button>
            <Button onClick={onToggle} variant="outline">
              Avbryt
            </Button>
          </ButtonGroup>
        </ModalBody>
      </ModalBase>
    </>;
}`,...l.parameters?.docs?.source}}};export{l as AccountNotificationsModal,o as Controlled,m as Default,c as SmsAlerts,s as SmsAndEmailAlerts,ct as __namedExportsOrder,mt as default};
