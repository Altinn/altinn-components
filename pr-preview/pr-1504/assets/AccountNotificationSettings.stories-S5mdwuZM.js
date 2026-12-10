var f=Object.defineProperty;var r=(e,a)=>f(e,"name",{value:a,configurable:!0});import{aa as S,a7 as t,c as d}from"./iframe-CkqiMQsv.js";import{A}from"./AccountNotificationSettings-BJI3OcHM.js";import{M as C,b as X,a as v}from"./ModalBody-wOoKBJui.js";import{L as j}from"./List-jWg8JQPU.js";import{S as b}from"./SettingsItem-j2Syr9C0.js";import{B as k}from"./ButtonGroup-D3Pa3EBd.js";import"./preload-helper-Cc2_yIPf.js";import"./Fieldset-UXp1k0tB.js";import"./Switch-gUVlQRk8.js";import"./Field-jowCmO7C.js";import"./Input-DExISFx0.js";import"./Label-CVdzzY85.js";import"./TextField-Blrs3hHZ.js";import"./FieldBase-B7WAWfiy.js";import"./Typography-7epzFWZS.js";import"./useHighlightedText-CF_je7cw.js";import"./Section-D4ehU9d6.js";import"./Flex-BPUfJbvq.js";import"./Avatar-DvNIU9bp.js";import"./AvatarGroup-Bhb4_dqz.js";import"./Heading-DwvmWq88.js";import"./ListItem-CoCGdkjr.js";import"./Badge-Dbv9xWpo.js";import"./Tooltip-DsuQluvn.js";import"./ChevronUp-DRst_cf3.js";import"./ChevronDown-do-xdBL7.js";import"./ChevronRight-Jp6UhnEM.js";import"./SettingsItemBase-DgkyLGzr.js";import"./ItemMedia--1Jj_rai.js";import"./ItemBase-DOvT4Ny7.js";import"./ItemLink-vTMmuGYe.js";import"./ItemControls-CAAVfzkF.js";import"./SettingsModal-DYKX17f8.js";import"./ButtonLabel-DqYShlCq.js";const mt={title:"Account/AccountNotificationSettings",component:A,tags:["autodocs"],parameters:{}},m={args:{}},o=r(e=>{const[a,i]=S.useState({...e}),n=r(p=>{const{type:h,checked:B,name:g,value:x}=p.target;i(h==="checkbox"?u=>({...u,[g]:B}):u=>({...u,[g]:x}))},"onChange");return t.jsx(A,{...e,...a,onChange:n})},"Controlled"),c=r(()=>t.jsx(o,{smsAlerts:!0,phone:"99005566"}),"SmsAlerts"),s=r(()=>t.jsx(o,{smsAlerts:!0,phone:"99005566",emailAlerts:!0,email:"mathias@brann.no"}),"SmsAndEmailAlerts"),l=r(({title:e="Aktør"})=>{const[a,i]=S.useState(!1),n=r(()=>{i(p=>!p)},"onToggle");return t.jsxs(t.Fragment,{children:[t.jsx(d,{onClick:n,children:"Åpne modal"}),t.jsxs(C,{"aria-label":e,open:a,onClose:n,children:[t.jsx(X,{title:e,children:t.jsx(j,{children:t.jsx(b,{id:"bb",icon:{name:"Bergen Bar",type:"company"},title:"Bergen Bar",description:"Org. nr. XXX XXX XXX"})})}),t.jsxs(v,{children:[t.jsx(s,{}),t.jsxs(k,{children:[t.jsx(d,{onClick:n,children:"Lagre og avslutt"}),t.jsx(d,{onClick:n,variant:"outline",children:"Avbryt"})]})]})]})]})},"AccountNotificationsModal"),ct=["Default","Controlled","SmsAlerts","SmsAndEmailAlerts","AccountNotificationsModal"];m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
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
