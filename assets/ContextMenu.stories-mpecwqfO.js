import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{on as t}from"./iframe-DOKdghws.js";import{n,t as r}from"./Archive-Ddb2AsBH.js";import{n as i,t as a}from"./ArrowRedo-D1ke1Kbb.js";import{n as o,t as s}from"./ClockDashed-D7b-hNN6.js";import{n as c,t as l}from"./EyeClosed-Ch1Gp6Tw.js";import{n as u,t as d}from"./ContextMenu-BnzBtJ8e.js";import{n as f,t as p}from"./TeddyBear-DZsxLrjX.js";import{n as m,t as h}from"./Trash-BNDwp2RR.js";import{n as g,t as _}from"./ListItem-BATohtnb.js";import{n as v,t as y}from"./DialogListItem-BcXV8rMT.js";import{n as b,t as x}from"./List-DkJtv32b.js";import{n as S,t as C}from"./inboxSearchResults-C5CtCiBx.js";var w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),i(),o(),c(),m(),f(),S(),v(),b(),g(),u(),w=t(),{expect:T,userEvent:E,waitFor:D,within:O}=__STORYBOOK_MODULE_TEST__,k={title:`Menu/ContextMenu`,component:d,tags:[`autodocs`],parameters:{},args:{placement:`left`,color:`person`,items:[{id:`1`,groupId:`1`,icon:a,title:`Del og gi tilgang`,onClick:()=>console.log(`Del og gi tilgang clicked`)},{id:`2`,groupId:`1`,icon:l,title:`Marker som ny`},{id:`3`,groupId:`2`,icon:r,title:`Flytt til arkiv`},{id:`4`,groupId:`2`,icon:h,title:`Flytt til papirkurv`},{id:`5`,groupId:`3`,icon:s,title:`Aktivitetslogg`}]}},A={args:{id:`context-menu-default`},play:async({canvasElement:e})=>{let t=O(e),n=O(document.body),r=()=>t.getByRole(`button`);await E.click(r());let i=await n.findByRole(`menu`);await T(document.querySelectorAll(`[role="menu"]`)).toHaveLength(1),await T(i.closest(`[role="dialog"]`)).toBeNull();let a=i.closest(`[popover]`);await T(a.matches(`:popover-open`)).toBe(!0),await T(a.matches(`:modal`)).toBe(!1),await T(r()).toHaveAttribute(`aria-haspopup`,`menu`),await T(r()).toHaveAttribute(`aria-expanded`,`true`),await T(r()).toHaveAttribute(`aria-controls`,i.id),await T(i).toHaveAttribute(`aria-labelledby`,r().id);let o=()=>document.activeElement;await D(()=>T(i.contains(document.activeElement)).toBe(!0)),await T(i).not.toHaveAttribute(`aria-activedescendant`),await D(()=>T(o()).toHaveTextContent(`Del og gi tilgang`)),await T(o()).toHaveAttribute(`role`,`menuitem`),await E.keyboard(`{ArrowDown}`),await D(()=>T(o()).toHaveTextContent(`Marker som ny`)),await E.keyboard(`{End}`),await D(()=>T(o()).toHaveTextContent(`Aktivitetslogg`)),await E.keyboard(`{Home}`),await D(()=>T(o()).toHaveTextContent(`Del og gi tilgang`)),await E.keyboard(`f`),await D(()=>T(o()).toHaveTextContent(`Flytt til arkiv`)),await E.keyboard(`f`),await D(()=>T(o()).toHaveTextContent(`Flytt til papirkurv`)),await E.tab(),await D(()=>T(n.queryByRole(`menu`)).not.toBeInTheDocument()),await D(()=>T(r()).toHaveFocus()),await E.click(r()),await n.findByRole(`menu`),await E.keyboard(`{Escape}`),await D(()=>T(n.queryByRole(`menu`)).not.toBeInTheDocument()),await D(()=>T(r()).toHaveFocus()),await E.click(r()),await D(()=>T(n.getByRole(`menu`).contains(document.activeElement)).toBe(!0)),await E.keyboard(` `),await D(()=>T(n.queryByRole(`menu`)).not.toBeInTheDocument()),await E.click(r()),await E.click(e),await T(n.queryByRole(`menu`)).not.toBeInTheDocument(),await E.click(r());let s=n.getByText(`Flytt til arkiv`);await E.click(s),await T(n.queryByRole(`menu`)).not.toBeInTheDocument()}},j={globals:{viewport:{value:`mobile1`}},parameters:{screenshot:{skip:!0}},render:e=>(0,w.jsxs)(x,{children:[(0,w.jsx)(_,{title:`Heading from label`,controls:(0,w.jsx)(d,{...e,id:`menu-label`,label:`Skattemelding 2024`})}),(0,w.jsx)(_,{title:`Heading from heading`,controls:(0,w.jsx)(d,{...e,id:`menu-heading`,label:`Skattemelding 2024`,heading:`Valg for meldingen`})}),(0,w.jsx)(_,{title:`Fallback heading`,controls:(0,w.jsx)(d,{...e,id:`menu-fallback`})})]}),play:async({canvasElement:e})=>{let t=e.ownerDocument,n=O(t.body),r=e=>t.getElementById(`${e}-trigger`),i=async e=>{let t=await n.findByRole(`dialog`,{name:e});return await Promise.all(t.getAnimations().map(e=>e.finished)),t};await T(window.innerWidth).toBeLessThan(1024);let a=()=>r(`menu-label`);await T(a()).toHaveAttribute(`aria-haspopup`,`dialog`),await E.click(a());let o=await i(`Skattemelding 2024`);await T(o.tagName).toBe(`DIALOG`),await T(o.matches(`:modal`)).toBe(!0),await T(o).toHaveAttribute(`data-placement`,`bottom`),await T(a()).toHaveAttribute(`aria-controls`,o.id),await T(O(o).getByRole(`heading`,{name:`Skattemelding 2024`})).toBeVisible(),await T(O(o).queryByRole(`menu`)).toBeNull(),await T(O(o).queryByRole(`menuitem`)).toBeNull(),await T(O(o).getAllByRole(`listitem`)).toHaveLength(5),await T(O(o).getByRole(`button`,{name:`Del og gi tilgang`})).toBeVisible(),await T(o.querySelector(`[data-active="true"]`)).toBeNull();let s=O(o).getByRole(`button`,{name:/Lukk|Close/});await D(()=>T(s).toHaveFocus()),await E.keyboard(`{ArrowDown}`),await T(s).toHaveFocus(),await T(o.querySelector(`[data-active="true"]`)).toBeNull(),await E.tab(),await T(O(o).getByRole(`button`,{name:`Del og gi tilgang`})).toHaveFocus(),await E.click(s),await D(()=>T(a()).toHaveAttribute(`aria-expanded`,`false`)),await T(o.matches(`:modal`)).toBe(!1),await D(()=>T(a()).toHaveFocus());let c=()=>r(`menu-heading`);await E.click(c());let l=await i(`Valg for meldingen`);await E.click(O(l).getByText(`Flytt til arkiv`)),await D(()=>T(c()).toHaveAttribute(`aria-expanded`,`false`)),await T(l.matches(`:modal`)).toBe(!1);let u=()=>r(`menu-fallback`);await E.click(u());let d=await i(/^(Meny|Menu)$/),f={clientX:10,clientY:10};await E.pointer([{keys:`[MouseLeft>]`,target:d,coords:f},{keys:`[/MouseLeft]`,target:d,coords:f}]),await D(()=>T(u()).toHaveAttribute(`aria-expanded`,`false`)),await D(()=>T(u()).toHaveFocus()),e.tabIndex=-1,e.focus(),a().click();let p=await i(`Skattemelding 2024`);await T(a()).not.toHaveFocus(),O(p).getByRole(`button`,{name:/^(Lukk|Close)$/}).click(),await D(()=>T(a()).toHaveFocus()),e.removeAttribute(`tabindex`)}},M={render:e=>(0,w.jsxs)(x,{children:[(0,w.jsx)(_,{title:`As badge`,icon:p,linkIcon:!0,badge:(0,w.jsx)(d,{...e,placement:`right`,id:`menu-1`})}),(0,w.jsx)(_,{title:`As controls`,icon:p,controls:(0,w.jsx)(d,{...e,placement:`right`,id:`menu-2`})})]})},N={render:e=>{let t=C.items[0],n=C.items[1];return(0,w.jsxs)(x,{children:[(0,w.jsx)(y,{...t,controls:(0,w.jsx)(d,{...e,placement:`right`,id:`menu-1`})}),(0,w.jsx)(y,{...n,controls:(0,w.jsx)(d,{...e,placement:`right`,id:`menu-2`})})]})}},P=[`Default`,`BottomSheetOnMobile`,`ListControls`,`DialogControls`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    id: 'context-menu-default'
  },
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    // open the context menu
    const canvas = within(canvasElement);
    // menu items are rendered via a React portal into document.body
    const body = within(document.body);
    // the button is rendered anew when the menu opens and closes, so look it up each time
    const getButton = () => canvas.getByRole('button');
    await userEvent.click(getButton());
    const menu = await body.findByRole('menu');
    await expect(document.querySelectorAll('[role="menu"]')).toHaveLength(1);
    await expect(menu.closest('[role="dialog"]')).toBeNull();
    const panel = menu.closest('[popover]') as HTMLElement;
    await expect(panel.matches(':popover-open')).toBe(true);
    await expect(panel.matches(':modal')).toBe(false);
    await expect(getButton()).toHaveAttribute('aria-haspopup', 'menu');
    await expect(getButton()).toHaveAttribute('aria-expanded', 'true');
    await expect(getButton()).toHaveAttribute('aria-controls', menu.id);
    await expect(menu).toHaveAttribute('aria-labelledby', getButton().id);
    const activeItem = () => document.activeElement as HTMLElement;
    await waitFor(() => expect(menu.contains(document.activeElement)).toBe(true));
    await expect(menu).not.toHaveAttribute('aria-activedescendant');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await expect(activeItem()).toHaveAttribute('role', 'menuitem');
    await userEvent.keyboard('{ArrowDown}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Marker som ny'));
    await userEvent.keyboard('{End}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Aktivitetslogg'));
    await userEvent.keyboard('{Home}');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Del og gi tilgang'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til arkiv'));
    await userEvent.keyboard('f');
    await waitFor(() => expect(activeItem()).toHaveTextContent('Flytt til papirkurv'));
    await userEvent.tab();
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());
    await userEvent.click(getButton());
    await body.findByRole('menu');
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());
    await waitFor(() => expect(getButton()).toHaveFocus());
    await userEvent.click(getButton());
    await waitFor(() => expect(body.getByRole('menu').contains(document.activeElement)).toBe(true));
    await userEvent.keyboard(' ');
    await waitFor(() => expect(body.queryByRole('menu')).not.toBeInTheDocument());

    // open the context menu again and close by clicking outside
    await userEvent.click(getButton());
    await userEvent.click(canvasElement);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();

    // open the context menu again and select an item
    await userEvent.click(getButton());
    const item = body.getByText('Flytt til arkiv');
    await userEvent.click(item);
    await expect(body.queryByRole('menu')).not.toBeInTheDocument();
  }
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: 'mobile1'
    }
  },
  // storycap captures after the viewport has been reset, so a baseline here would show the desktop rendering.
  parameters: {
    screenshot: {
      skip: true
    }
  },
  render: (args: ContextMenuProps) => <List>
      <ListItem title="Heading from label" controls={<ContextMenu {...args} id="menu-label" label="Skattemelding 2024" />} />
      <ListItem title="Heading from heading" controls={<ContextMenu {...args} id="menu-heading" label="Skattemelding 2024" heading="Valg for meldingen" />} />
      <ListItem title="Fallback heading" controls={<ContextMenu {...args} id="menu-fallback" />} />
    </List>,
  play: async ({
    canvasElement
  }: {
    canvasElement: HTMLElement;
  }) => {
    const doc = canvasElement.ownerDocument;
    const body = within(doc.body);
    // The button is rendered anew when the menu opens and closes, so it is looked up each time.
    const getButton = (id: string) => doc.getElementById(\`\${id}-trigger\`) as HTMLElement;
    // The sheet fades in from opacity 0, so it counts as hidden until its animation has finished.
    const findSheet = async (name: string | RegExp) => {
      const sheet = await body.findByRole('dialog', {
        name
      });
      await Promise.all(sheet.getAnimations().map(animation => animation.finished));
      return sheet;
    };
    await expect(window.innerWidth).toBeLessThan(1024);

    // The heading is the label, Tab moves between the actions, and the close button closes the sheet.
    const button = () => getButton('menu-label');
    await expect(button()).toHaveAttribute('aria-haspopup', 'dialog');
    await userEvent.click(button());
    const dialog = await findSheet('Skattemelding 2024');
    await expect(dialog.tagName).toBe('DIALOG');
    await expect(dialog.matches(':modal')).toBe(true);
    await expect(dialog).toHaveAttribute('data-placement', 'bottom');
    await expect(button()).toHaveAttribute('aria-controls', dialog.id);
    await expect(within(dialog).getByRole('heading', {
      name: 'Skattemelding 2024'
    })).toBeVisible();

    // A plain list of buttons: no menu roles, and no item marked as active.
    await expect(within(dialog).queryByRole('menu')).toBeNull();
    await expect(within(dialog).queryByRole('menuitem')).toBeNull();
    await expect(within(dialog).getAllByRole('listitem')).toHaveLength(5);
    await expect(within(dialog).getByRole('button', {
      name: 'Del og gi tilgang'
    })).toBeVisible();
    await expect(dialog.querySelector('[data-active="true"]')).toBeNull();

    // The dialog puts focus on its close button. Arrow keys do nothing, Tab moves to the first action.
    const closeButton = within(dialog).getByRole('button', {
      name: /Lukk|Close/
    });
    await waitFor(() => expect(closeButton).toHaveFocus());
    await userEvent.keyboard('{ArrowDown}');
    await expect(closeButton).toHaveFocus();
    await expect(dialog.querySelector('[data-active="true"]')).toBeNull();
    await userEvent.tab();
    await expect(within(dialog).getByRole('button', {
      name: 'Del og gi tilgang'
    })).toHaveFocus();
    await userEvent.click(closeButton);
    await waitFor(() => expect(button()).toHaveAttribute('aria-expanded', 'false'));
    await expect(dialog.matches(':modal')).toBe(false);
    await waitFor(() => expect(button()).toHaveFocus());

    // \`heading\` overrides the label, and choosing an item closes the sheet.
    const overridden = () => getButton('menu-heading');
    await userEvent.click(overridden());
    const overriddenDialog = await findSheet('Valg for meldingen');
    await userEvent.click(within(overriddenDialog).getByText('Flytt til arkiv'));
    await waitFor(() => expect(overridden()).toHaveAttribute('aria-expanded', 'false'));
    await expect(overriddenDialog.matches(':modal')).toBe(false);

    // Without a label or heading, the heading is «Meny», and a tap on the dimmed page above the sheet closes it.
    const fallback = () => getButton('menu-fallback');
    await userEvent.click(fallback());
    const fallbackDialog = await findSheet(/^(Meny|Menu)$/);
    const abovePanel = {
      clientX: 10,
      clientY: 10
    };
    await userEvent.pointer([{
      keys: '[MouseLeft>]',
      target: fallbackDialog,
      coords: abovePanel
    }, {
      keys: '[/MouseLeft]',
      target: fallbackDialog,
      coords: abovePanel
    }]);
    await waitFor(() => expect(fallback()).toHaveAttribute('aria-expanded', 'false'));
    await waitFor(() => expect(fallback()).toHaveFocus());
    // A synthetic Escape does not reach the native dialog, so Escape is not checked here.

    // Safari doesn't focus a button when it is pressed, so focus stays on a container such as <main>,
    // and the dialog gives focus back to that container when it closes. Focus still returns to «…».
    canvasElement.tabIndex = -1;
    canvasElement.focus();
    button().click();
    const safariSheet = await findSheet('Skattemelding 2024');
    await expect(button()).not.toHaveFocus();
    within(safariSheet).getByRole('button', {
      name: /^(Lukk|Close)$/
    }).click();
    await waitFor(() => expect(button()).toHaveFocus());
    canvasElement.removeAttribute('tabindex');
  }
}`,...j.parameters?.docs?.source},description:{story:`Below desktop width the menu opens as a bottom sheet (Designsystemet's Dialog) with a heading and a close button.
The actions are a plain list of buttons, reached with Tab, without arrow keys.`,...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => <List>
      <ListItem title="As badge" icon={TeddyBearIcon as ListItemProps['icon']} linkIcon badge={<ContextMenu {...args} placement="right" id="menu-1" />} />
      <ListItem title="As controls" icon={TeddyBearIcon as ListItemProps['icon']} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
    </List>
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: (args: ContextMenuProps) => {
    const dialog1 = inboxSearchResults.items[0] as DialogListItemProps;
    const dialog2 = inboxSearchResults.items[1] as DialogListItemProps;
    return <List>
        <DialogListItem {...dialog1} controls={<ContextMenu {...args} placement="right" id="menu-1" />} />
        <DialogListItem {...dialog2} controls={<ContextMenu {...args} placement="right" id="menu-2" />} />
      </List>;
  }
}`,...N.parameters?.docs?.source}}}})))()}F();export{j as BottomSheetOnMobile,A as Default,N as DialogControls,M as ListControls,P as __namedExportsOrder,k as default};