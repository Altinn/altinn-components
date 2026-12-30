import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Dn as t,a as n,i as r,on as i}from"./iframe-DOKdghws.js";import{a,i as o,r as s,t as c}from"./accountDataFetchers-DwO7eZjT.js";import{n as l,t as u}from"./AccountSelector-B8KlaiEk.js";import{i as d,n as f,r as p,t as m}from"./useAccountSelectorDemo-CaL7OBaF.js";import{n as h,t as g}from"./useGlobalHeader-Bit4IuBL.js";var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{_=t(),p(),s(),g(),o(),n(),l(),v=i(),{expect:y,userEvent:b,waitFor:x,within:S}=__STORYBOOK_MODULE_TEST__,C={title:`Layout/AccountSelector`,component:u,tags:[`autodocs`],parameters:{layout:`fullscreen`},args:{accountMenu:void 0,loading:!1},argTypes:{accountMenu:{control:`object`},loading:{control:`boolean`}}},w=()=>{let e=h({}).accountSelector;return(0,v.jsx)(r,{children:(0,v.jsx)(u,{...e})})},T=e=>(0,v.jsx)(r,{children:(0,v.jsx)(u,{...e,accountMenu:{items:[],groups:{},currentAccount:void 0}})}),E=e=>(0,v.jsx)(r,{children:(0,v.jsx)(u,{...e,accountMenu:{items:[],groups:{},currentAccount:void 0},loading:!0})}),D=({parties:e})=>{let t=d(e);return(0,v.jsx)(r,{languageCode:`nb`,children:(0,v.jsx)(u,{...t})})},O=()=>{let[e,t]=(0,_.useState)([]),[n,i]=(0,_.useState)(!1),[o,s]=(0,_.useState)(m),l=c(),d=a({partyListDTO:l,favoriteAccountUuids:e,onToggleFavorite:e=>{t(t=>t.includes(e)?t.filter(t=>t!==e):[...t,e])},selfAccountUuid:m,currentAccountUuid:o,onSelectAccount:e=>{s(e)},languageCode:`nb`,isLoading:!1,showDeletedUnits:n,onShowDeletedUnitsChange:e=>{i(e)}});return(0,v.jsx)(r,{languageCode:`nb`,children:(0,v.jsx)(u,{...d})})},k=()=>(0,v.jsx)(D,{parties:f(3)}),A=()=>(0,v.jsx)(D,{parties:f(4,1)}),j=()=>(0,v.jsx)(D,{parties:f(6,3)}),M=()=>(0,v.jsx)(D,{parties:f(10)}),N={parameters:{screenshot:{skip:!0}},render:()=>(0,v.jsx)(O,{}),play:async({canvasElement:e})=>{let t=S(e);y(e.querySelectorAll(`[role="menu"], [role="menuitem"]`)).toHaveLength(0),y(t.getByRole(`heading`,{level:2})).toBeInTheDocument();let n=t.getAllByRole(`heading`,{level:3});y(n.length).toBeGreaterThan(0);for(let e of n){let t=e.nextElementSibling;y(t).toHaveAttribute(`role`,`list`),y(t).toHaveAccessibleName(e.textContent??``),y(S(t).getAllByRole(`listitem`).length).toBeGreaterThan(0)}let r=[...e.querySelectorAll(`[data-id]`)];y(r.length).toBeGreaterThan(0);for(let e of r)y(e.tagName).toBe(`BUTTON`);y(e.querySelectorAll(`button button`)).toHaveLength(0),y(e.querySelector(`[aria-current="true"]`)).toBeInTheDocument();let i=t.getAllByRole(`button`,{name:/legg til i favoritt/i})[0],a=i.closest(`li`)?.querySelector(`[data-id]`);y(i).toHaveAccessibleName(y.stringContaining(`: ${a.getAttribute(`aria-label`)}`)),y(a).toHaveAccessibleDescription(y.stringMatching(/\S/));let o=a.getAttribute(`aria-label`);await b.click(i),await x(()=>y(document.activeElement).toHaveAccessibleName(y.stringMatching(RegExp(`^Fjern fra favoritter: ${o}$`)))),await b.keyboard(`{Enter}`),await x(()=>y(document.activeElement).toHaveAccessibleName(y.stringMatching(RegExp(`^Legg til i favoritter: ${o}$`))));let s=e.querySelector(`[aria-current="true"]`)?.getAttribute(`aria-label`),c=t.queryAllByRole(`button`,{name:/fjern fr[aå] favoritt/i}).length;await b.click(t.getAllByRole(`button`,{name:/legg til i favoritt/i})[0]),await t.findAllByRole(`button`,{name:/fjern fr[aå] favoritt/i}),y(t.getAllByRole(`button`,{name:/fjern fr[aå] favoritt/i}).length).toBeGreaterThan(c),y(e.querySelector(`[aria-current="true"]`)?.getAttribute(`aria-label`)).toBe(s);let l=t.getByRole(`status`);y(l).toBeEmptyDOMElement(),y(l).toHaveAttribute(`role`,`status`),await b.type(t.getByRole(`searchbox`),`a`),await x(()=>y(l).toHaveTextContent(/^\d+ treff$/),{timeout:2500}),y(t.getAllByRole(`status`)).toHaveLength(1),y(t.queryAllByRole(`heading`,{level:3})).toHaveLength(0)}},w.__docgenInfo={description:``,methods:[],displayName:`WithAccounts`},T.__docgenInfo={description:``,methods:[],displayName:`NoAccounts`,props:{accountMenu:{required:!0,tsType:{name:`AccountMenuProps`},description:``},className:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},showDeletedUnits:{required:!1,tsType:{name:`boolean`},description:`The external value of the include deleted accounts switch`},onShowDeletedUnitsChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(newValue: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`newValue`}],return:{name:`void`}}},description:`Function to handle changes to the include deleted accounts switch`},isFullScreen:{required:!1,tsType:{name:`boolean`},description:`Show in fullscreen`},accountCount:{required:!1,tsType:{name:`number`},description:`Total number of accounts the user has, including deleted ones. Used to
decide whether to show the search field, so the decision stays stable when
the user toggles deleted accounts on/off (toggling only changes how many
accounts are currently listed, not how many the user actually has).
Falls back to the number of currently listed accounts when not provided.`}}},E.__docgenInfo={description:``,methods:[],displayName:`Loading`,props:{accountMenu:{required:!0,tsType:{name:`AccountMenuProps`},description:``},className:{required:!1,tsType:{name:`string`},description:``},loading:{required:!1,tsType:{name:`boolean`},description:``},showDeletedUnits:{required:!1,tsType:{name:`boolean`},description:`The external value of the include deleted accounts switch`},onShowDeletedUnitsChange:{required:!1,tsType:{name:`signature`,type:`function`,raw:`(newValue: boolean) => void`,signature:{arguments:[{type:{name:`boolean`},name:`newValue`}],return:{name:`void`}}},description:`Function to handle changes to the include deleted accounts switch`},isFullScreen:{required:!1,tsType:{name:`boolean`},description:`Show in fullscreen`},accountCount:{required:!1,tsType:{name:`number`},description:`Total number of accounts the user has, including deleted ones. Used to
decide whether to show the search field, so the decision stays stable when
the user toggles deleted accounts on/off (toggling only changes how many
accounts are currently listed, not how many the user actually has).
Falls back to the number of currently listed accounts when not provided.`}}},O.__docgenInfo={description:``,methods:[],displayName:`UsingUseAccountHook`},k.__docgenInfo={description:``,methods:[],displayName:`ThreeAccounts`},A.__docgenInfo={description:``,methods:[],displayName:`FourAccountsOneDeleted`},j.__docgenInfo={description:``,methods:[],displayName:`SixAccountsThreeDeleted`},M.__docgenInfo={description:``,methods:[],displayName:`TenAccountsNoneDeleted`},P=[`WithAccounts`,`NoAccounts`,`Loading`,`UsingUseAccountHook`,`ThreeAccounts`,`FourAccountsOneDeleted`,`SixAccountsThreeDeleted`,`TenAccountsNoneDeleted`,`ListOfAccounts`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`() => {
  const accountSelector = useGlobalHeader({}).accountSelector as AccountSelectorProps;
  return <RootProvider>
      <AccountSelector {...accountSelector} />
    </RootProvider>;
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`(args: AccountSelectorProps) => {
  return <RootProvider>
      <AccountSelector {...args} accountMenu={{
      items: [],
      groups: {},
      currentAccount: undefined
    }} />
    </RootProvider>;
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`(args: AccountSelectorProps) => {
  return <RootProvider>
      <AccountSelector {...args} accountMenu={{
      items: [],
      groups: {},
      currentAccount: undefined
    }} loading />
    </RootProvider>;
}`,...E.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`() => {
  const [favoriteUuids, setFavoriteUuids] = useState<string[]>([]);
  const [showDeletedAccounts, setShowDeletedAccounts] = useState(false);
  const [currentAccountUuid, setCurrentAccountUuid] = useState<string | undefined>(SELF_PARTY_UUID);
  const authorizedParties = getAuthorizedPartiesData();
  const onToggleFavorite = (uuid: string) => {
    setFavoriteUuids(prev => prev.includes(uuid) ? prev.filter(id => id !== uuid) : [...prev, uuid]);
  };
  const accountSelector = useAccountSelector({
    partyListDTO: authorizedParties,
    favoriteAccountUuids: favoriteUuids,
    onToggleFavorite: onToggleFavorite,
    selfAccountUuid: SELF_PARTY_UUID,
    currentAccountUuid: currentAccountUuid,
    onSelectAccount: (accountId: string) => {
      setCurrentAccountUuid(accountId);
    },
    languageCode: 'nb',
    isLoading: false,
    showDeletedUnits: showDeletedAccounts,
    onShowDeletedUnitsChange: (newValue: boolean) => {
      setShowDeletedAccounts(newValue);
    }
  });
  return <RootProvider languageCode="nb">
      <AccountSelector {...accountSelector} />
    </RootProvider>;
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`() => <AccountSelectorDemo parties={buildAuthorizedParties(3)} />`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`() => <AccountSelectorDemo parties={buildAuthorizedParties(4, 1)} />`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`() => <AccountSelectorDemo parties={buildAuthorizedParties(6, 3)} />`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`() => <AccountSelectorDemo parties={buildAuthorizedParties(10)} />`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: () => <UsingUseAccountHook />,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const canvas = within(canvasElement);
    expect(canvasElement.querySelectorAll('[role="menu"], [role="menuitem"]')).toHaveLength(0);
    expect(canvas.getByRole('heading', {
      level: 2
    })).toBeInTheDocument();
    const groupHeadings = canvas.getAllByRole('heading', {
      level: 3
    });
    expect(groupHeadings.length).toBeGreaterThan(0);
    for (const heading of groupHeadings) {
      const list = heading.nextElementSibling as HTMLElement;
      expect(list).toHaveAttribute('role', 'list');
      expect(list).toHaveAccessibleName(heading.textContent ?? '');
      expect(within(list).getAllByRole('listitem').length).toBeGreaterThan(0);
    }
    const accounts = [...canvasElement.querySelectorAll('[data-id]')];
    expect(accounts.length).toBeGreaterThan(0);
    for (const account of accounts) {
      expect(account.tagName).toBe('BUTTON');
    }
    expect(canvasElement.querySelectorAll('button button')).toHaveLength(0);
    expect(canvasElement.querySelector('[aria-current="true"]')).toBeInTheDocument();
    const firstFavourite = canvas.getAllByRole('button', {
      name: /legg til i favoritt/i
    })[0];
    const itsAccount = firstFavourite.closest('li')?.querySelector('[data-id]') as HTMLElement;
    expect(firstFavourite).toHaveAccessibleName(expect.stringContaining(\`: \${itsAccount.getAttribute('aria-label')}\`));
    expect(itsAccount).toHaveAccessibleDescription(expect.stringMatching(/\\S/));
    const accountName = itsAccount.getAttribute('aria-label') as string;
    await userEvent.click(firstFavourite);
    await waitFor(() => expect(document.activeElement).toHaveAccessibleName(expect.stringMatching(new RegExp(\`^Fjern fra favoritter: \${accountName}$\`))));
    await userEvent.keyboard('{Enter}');
    await waitFor(() => expect(document.activeElement).toHaveAccessibleName(expect.stringMatching(new RegExp(\`^Legg til i favoritter: \${accountName}$\`))));
    const currentBefore = canvasElement.querySelector('[aria-current="true"]')?.getAttribute('aria-label');
    const favouritesBefore = canvas.queryAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    }).length;
    await userEvent.click(canvas.getAllByRole('button', {
      name: /legg til i favoritt/i
    })[0]);
    await canvas.findAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    });
    expect(canvas.getAllByRole('button', {
      name: /fjern fr[aå] favoritt/i
    }).length).toBeGreaterThan(favouritesBefore);
    expect(canvasElement.querySelector('[aria-current="true"]')?.getAttribute('aria-label')).toBe(currentBefore);
    const status = canvas.getByRole('status');
    expect(status).toBeEmptyDOMElement();
    expect(status).toHaveAttribute('role', 'status');
    await userEvent.type(canvas.getByRole('searchbox'), 'a');
    await waitFor(() => expect(status).toHaveTextContent(/^\\d+ treff$/), {
      timeout: 2500
    });
    expect(canvas.getAllByRole('status')).toHaveLength(1);
    expect(canvas.queryAllByRole('heading', {
      level: 3
    })).toHaveLength(0);
  }
}`,...N.parameters?.docs?.source},description:{story:`The accounts are a plain list: headings for the groups, and two buttons per account.`,...N.parameters?.docs?.description}}}})))()}F();export{A as FourAccountsOneDeleted,N as ListOfAccounts,E as Loading,T as NoAccounts,j as SixAccountsThreeDeleted,M as TenAccountsNoneDeleted,k as ThreeAccounts,O as UsingUseAccountHook,w as WithAccounts,P as __namedExportsOrder,C as default};