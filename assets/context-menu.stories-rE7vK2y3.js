import{j as i,r as Ye}from"./index-DlC1yEB1.js";import{s as _e}from"./dataSource-CrVxx1x3.js";import{g as Fe,S as Xe,D as Ue,W as $e,M as Qe,R as Ge}from"./month-view-BdEf2r7G.js";import{r as l}from"./index-D5jfS-9e.js";import{g as me,u as Ae,h as Je,i as Oe,a as H,p as et,j as Re,k as Le,l as we,A as tt}from"./recurrence-editor-CCWKok1g.js";import{D as nt}from"./day-CQK5KEvj.js";import"./index-lf5wH9A6.js";const st=i.jsx("path",{d:"M7 6V2H5V6H1V8H5V12H7V8H11V6H7ZM11 2H20C21.1046 2 22 2.89543 22 4V13.5858C22 14.1162 21.7893 14.6249 21.4142 15L15 21.4142C14.6249 21.7893 14.1162 22 13.5858 22H4C2.89543 22 2 21.1046 2 20V13H4V20H13V13H20V4H11V2Z",fillRule:"evenodd",clipRule:"evenodd",fill:"currentcolor"}),rt=me(st),lt=i.jsx("path",{d:"M12 2H20C21.1046 2 22 2.89543 22 4V13.5858C22 14.1162 21.7893 14.6249 21.4142 15L15 21.4142C14.6249 21.7893 14.1162 22 13.5858 22H4C2.89543 22 2 21.1046 2 20V13H4V20H13V13H20V4H12V2ZM5.99999 5.58579L3.49997 3.08578L2.08576 4.5L4.58578 7.00001L2.08577 9.50002L3.49998 10.9142L6 8.41422L8.5 10.9142L9.91421 9.5L7.41421 7L9.91419 4.50002L8.49998 3.08581L5.99999 5.58579Z",fillRule:"evenodd",clipRule:"evenodd",fill:"currentcolor"}),ke=me(lt),ct=i.jsx("path",{d:"M21.7035 4.74354L18.8751 1.91511C18.4862 1.5262 17.8498 1.5262 17.4609 1.91511L15.3395 4.03643L19.5822 8.27907L21.7035 6.15775C22.0924 5.76884 22.0924 5.13245 21.7035 4.74354ZM1.62012 22H5.86011L18.1702 9.68994L13.9302 5.44995L1.62012 17.76V22ZM5.03015 20H3.62012V18.59L13.9302 8.28002L15.3401 9.68994L5.03015 20Z",fillRule:"evenodd",clipRule:"evenodd",fill:"currentcolor"}),je=me(ct),ot="M7.58582 18L13.5858 12L7.58582 6L9.00003 4.58578L16.4142 12L9.00003 19.4142L7.58582 18Z",fe=()=>null,it=$=>{const{item:T,itemClasses:W,isFocused:F,hasSubmenu:u,isDisabled:R,isSelected:V,isSeparator:f,onMouseEnter:j,onClick:D,getContent:Z,focusedItemRef:A,attributes:K}=$,{ripple:L}=Ae(),{rippleMouseDown:Q,Ripple:Y}=Je(L),y=m=>{L&&!R&&!f&&Q(m)};return i.jsxs("li",{ref:F?A:void 0,className:W,onMouseEnter:j,onMouseDown:y,onClick:D,tabIndex:-1,role:"menuitem","aria-disabled":f?void 0:R,"aria-haspopup":f?void 0:u,"aria-expanded":f?void 0:!!(u&&V),"aria-label":f?"separator":T.text||void 0,...K,children:[!f&&(T.url?i.jsx("a",{className:"sf-menu-url",href:T.url,onClick:m=>m.stopPropagation(),children:i.jsx("div",{className:"sf-anchor-wrap",children:Z(T)})}):Z(T)),u&&i.jsx("span",{className:"sf-submenu-icon",children:i.jsx(Oe,{d:ot,"aria-label":"submenu-icon"})}),L&&!R&&!f&&i.jsx(Y,{})]})},at="M12.4142 19L6.41424 13H21V11H6.41424L12.4142 5L11 3.58578L2.58582 12L11 20.4142L12.4142 19Z",ut=l.forwardRef(($,T)=>{const{items:W=[],hoverDelay:F=0,onOpen:u,onClose:R,onSelect:V,open:f,offset:j,animation:D={duration:400,easing:"ease",effect:"FadeIn"},itemOnClick:Z,closeOnScroll:A=!0,allowBrowserContext:K=!1,targetRef:L,className:Q,children:Y,itemTemplate:y,...m}=$,g=l.useRef(null),x=l.useRef(null),[M,X]=l.useState(!1),[b,O]=l.useState({x:0,y:0}),[c,q]=l.useState([]),N=l.useRef(null),h=l.useRef(new Map),[p,P]=l.useState({focusedItems:null,hoveredItems:null}),ce=l.useRef(null),he=l.useRef(f),{dir:z}=Ae(),B=l.useRef([]),ee=l.useCallback(e=>{var t;if(!(K&&e.ctrlKey)){if(H.isIos&&pe.current&&e.originalEvent){(t=e.originalEvent)==null||t.preventDefault();const n=e.originalEvent.changedTouches[0];O({x:n.clientX,y:n.clientY})}else e.preventDefault(),O({x:e.pageX,y:e.pageY});u==null||u(e.originalEvent?e.originalEvent:e),!(u&&f===!1)&&X(!0)}},[u,f,K]),pe=l.useRef(Fe(H.isIos&&L?L:{current:null},{tapHold:ee})),Ne={items:B.current,hoverDelay:F,animation:D,open:f,offset:j,itemOnClick:Z,targetRef:L,allowBrowserContext:K,closeOnScroll:A,itemTemplate:y};l.useEffect(()=>(et("contextmenu"),()=>{var e,t,n;(e=h.current)==null||e.clear(),N.current&&(clearTimeout(N.current),N.current=null),(n=(t=pe.current)==null?void 0:t.destroy)==null||n.call(t)}),[]);const ve=e=>{var t;M&&A&&!((t=g==null?void 0:g.current)!=null&&t.contains(e.target))&&U(e)};l.useEffect(()=>(A&&document.addEventListener("scroll",ve,!0),()=>{document.removeEventListener("scroll",ve,!0)}),[M,A,R,f]),l.useEffect(()=>{const e=L==null?void 0:L.current;return e&&e.addEventListener("contextmenu",ee),()=>{e&&e.removeEventListener("contextmenu",ee)}},[L,u,ee]),l.useEffect(()=>{!f&&he.current===f||(he.current=f,f?(j&&j.left!==void 0&&j.top!==void 0&&O({x:j.left,y:j.top}),X(!0)):oe())},[f,j]),l.useEffect(()=>{var e;if(M){let t=b.x,n=b.y;const s=Re(x.current,document.documentElement,t,n);(s.includes("left")||s.includes("right"))&&(t=t-(((e=x==null?void 0:x.current)==null?void 0:e.offsetWidth)||0)),s.includes("bottom")&&(n=Le(x.current,null,{X:!1,Y:!0},{top:n,left:t}).top),(t!==b.x||n!==b.y)&&O({x:t,y:n}),ne(x.current),document.addEventListener("mousedown",ie)}else document.removeEventListener("mousedown",ie);return()=>document.removeEventListener("mousedown",ie)},[M,b]),l.useEffect(()=>{ce.current&&ce.current.focus()},[p]),l.useEffect(()=>{const e=Y?l.Children.toArray(Y).filter(n=>l.isValidElement(n)&&n.type===fe):null,t=e!=null&&e.length?Pe(e):W;B.current=Be(t)},[W,Y]),l.useImperativeHandle(T,()=>({...Ne,element:g.current})),l.useEffect(()=>{var e,t,n,s,r;if(c.length>0){const a=c[c.length-1].parentIndex.join("-"),o=(e=h.current)==null?void 0:e.get(a);if(H.isDevice){ne(o);return}const v=c[c.length-1];if(v.positionChanged){ne(o);return}let E=v.position.x,S=v.position.y;const I=Re(o,document.documentElement,z==="rtl"?E-((o==null?void 0:o.offsetWidth)||0):E,S);(I.includes("left")||I.includes("right"))&&(E=we(v.currentTarget,z==="rtl"?"right":"left","top").left,E=z==="rtl"?E:E-((o==null?void 0:o.offsetWidth)||0)),z==="rtl"&&!I.includes("right")&&!I.includes("left")&&(E=E-(((n=(t=h.current)==null?void 0:t.get(a))==null?void 0:n.offsetWidth)||0)),I.includes("bottom")&&(S=Le(o,null,{X:!1,Y:!0},{top:S,left:E}).top);const d=c.length>1?c[c.length-2].parentIndex.join("-"):"",w=((s=h.current)==null?void 0:s.size)===1?x.current:(r=h.current)==null?void 0:r.get(d);if(w&&!I.includes("right")){const k=w.offsetWidth-w.clientWidth;k>5&&(E+=z==="rtl"?-k:k)}v.position.x!==E||v.position.y!==S?q(k=>k.map((_,de)=>{var se;return de===k.length-1?((se=h.current)==null||se.clear(),{..._,position:{x:E,y:S},positionChanged:!0}):_})):ne(o)}},[c]),l.useEffect(()=>{const e=t=>{M&&U(t)};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[M]);const oe=l.useCallback(()=>{var e;X(!1),q([]),(e=h==null?void 0:h.current)==null||e.clear(),P({focusedItems:null,hoveredItems:null})},[]),U=l.useCallback(e=>{R==null||R(e),!(R&&f===!0)&&oe()},[R,f,oe]),ie=e=>{var t;(t=g.current)!=null&&t.contains(e.target)||U(e)},Ee=e=>{if(!l.isValidElement(e)||e.type!==fe)return null;const{children:t,text:n,id:s,icon:r,url:a,separator:o,disabled:v,...E}=e.props,S={text:n,id:s,icon:r,url:a,separator:o,disabled:v};if(t){const I=typeof t=="function"?t:l.Children.toArray(t).filter(w=>l.isValidElement(w)&&w.type!==fe);I.length>0&&(S.children=typeof I!="function"&&I.length===1?I[0]:I);const d=l.Children.toArray(t).map(Ee).filter(Boolean);d.length>0&&(S.items=d)}return Object.keys(E).length>0&&(S.htmlAttributes=E),S},Pe=e=>{if(!e)return W;const t=l.Children.toArray(e).map(Ee).filter(Boolean);return t.length>0?t:W},Be=e=>{if(!H.isDevice)return e;const t=n=>n.map(s=>{var r,a;if(s.items&&s.items.length>0){const o=s.items.length>0&&((a=(r=s.items[0])==null?void 0:r.icon)==null?void 0:a.key)==="previous";let v=s.items;return o||(v=[{text:s.text,children:s.children,icon:Ze,separator:!1,items:[]},...s.items]),v=t(v),{...s,items:v}}return s});return t(e)},ge=(e,t)=>{var r;if(!t||!x.current)return;let n=b.x,s=b.y;if(!H.isDevice){const a=we(t,z==="rtl"?"left":"right","top");s=a.top,n=a.left}q(a=>[...a.filter(o=>o.parentIndex.length<e.length).map(o=>({...o,isVisible:!1})),{parentIndex:e,position:{x:n,y:s},isVisible:!0,currentTarget:t,positionChanged:!1}]),(r=h.current)==null||r.clear()},te=()=>{var e;c.length<1||(q(t=>{const n=t.filter((s,r)=>r!==t.length-1);return n.map((s,r)=>({...s,isVisible:r===n.length-1}))}),(e=h.current)==null||e.clear())},ne=e=>{var n;if(!e)return;if(D==null||D.duration&&D.duration<=0||(D==null?void 0:D.effect)==="None"||e.style.visibility==="visible"){e.style.visibility="visible",(n=x.current)==null||n.focus();return}const t=tt({duration:D.duration,timingFunction:D.easing,name:D.effect,begin:s=>{s!=null&&s.element&&(s.element.style.visibility="visible",D.effect==="SlideDown"&&(s.element.style.maxHeight=s.element.offsetHeight+"px",s.element.style.overflow="hidden"))},end:s=>{var r;s!=null&&s.element&&(D.effect==="SlideDown"&&(s.element.style.maxHeight=""),(r=x.current)==null||r.focus())}});e&&t.animate(e)},xe=()=>{var r,a;const e=p==null?void 0:p.focusedItems,t=e?G(e):[];if(t.length===0)return;let n=0;for(;n<t.length&&(t[n].separator||t[n].disabled);)n++;if(n>=t.length)return;P(o=>({focusedItems:[...e,n],hoveredItems:o==null?void 0:o.hoveredItems}));let s;if(c.length>0){const o=e==null?void 0:e.slice(0,-1);s=(r=h.current.get(o.join("-")))==null?void 0:r.children[e==null?void 0:e[e.length-1]]}else s=(a=x.current)==null?void 0:a.children[e==null?void 0:e[0]];ae(e,s)},ae=(e,t)=>{N.current&&clearTimeout(N.current),N.current=window.setTimeout(()=>{ge(e,t)},F)},We=e=>{const t=e.key;switch(t){case"Escape":e.preventDefault(),c.length>0?(te(),p.focusedItems&&p.focusedItems.length>1&&P(n=>{var s;return{focusedItems:(s=n==null?void 0:n.focusedItems)==null?void 0:s.slice(0,-1),hoveredItems:n==null?void 0:n.hoveredItems}})):U(e.nativeEvent);break;case"Enter":case" ":{const n=c.length>0?G(c[c.length-1].parentIndex):B.current,s=p.focusedItems&&p.focusedItems.length>0?n[p.focusedItems[p.focusedItems.length-1]]:void 0;if(!(s!=null&&s.items)||s.items.length===0){V==null||V({item:s,event:e}),U(e.nativeEvent);return}xe(),e.preventDefault();break}case"ArrowUp":e.preventDefault(),Ie(-1);break;case"ArrowDown":e.preventDefault(),Ie(1);break;case"ArrowLeft":e.preventDefault(),p.focusedItems&&p.focusedItems.length>1&&P(n=>{var s;return{focusedItems:(s=n==null?void 0:n.focusedItems)==null?void 0:s.slice(0,-1),hoveredItems:n==null?void 0:n.hoveredItems}}),c.length>0&&te();break;case"ArrowRight":e.preventDefault(),xe();break;case"Home":e.preventDefault(),ue("first");break;case"End":e.preventDefault(),ue("last");break;default:t.length===1&&/[a-zA-Z0-9]/.test(t)&&(e.preventDefault(),ue("character",t.toLowerCase()));break}},ue=(e,t)=>{var E,S,I;const n=c.length>0?G(c[c.length-1].parentIndex):B.current;if(!(n!=null&&n.length))return;const s=c.length>0?[...((E=c[c.length-1])==null?void 0:E.parentIndex)||[]]:[],r=((S=p==null?void 0:p.focusedItems)==null?void 0:S.length)===s.length+1?p.focusedItems[p.focusedItems.length-1]:-1,a=d=>d&&!d.separator&&!d.disabled,o=(d,w)=>d.text&&typeof d.text=="string"&&d.text.toLowerCase().startsWith(w);let v=-1;switch(e){case"first":v=n.findIndex(a);break;case"last":v=((I=n.map((d,w)=>({item:d,idx:w})).reverse().find(({item:d})=>a(d)))==null?void 0:I.idx)??-1;break;case"character":if(!t||typeof t!="string"||t.length!==1)return;{const d=Math.max(0,r+1),k=[...n.slice(d),...n.slice(0,d)].find(_=>a(_)&&o(_,t));k&&(v=n.indexOf(k))}break}v>=0&&(P==null||P(d=>({focusedItems:[...s,v],hoveredItems:(d==null?void 0:d.hoveredItems)||null})))},Ie=e=>{const t=c.length>0?G(c[c.length-1].parentIndex):B.current;if(t.length===0)return;const n=c.length>0?[...c[c.length-1].parentIndex]:[],s=p.focusedItems&&p.focusedItems.length===n.length+1?p.focusedItems[p.focusedItems.length-1]:null;let r=s===null?e>0?0:t.length-1:(s+e+t.length)%t.length,a=0;for(;r<t.length&&(t[r].separator||t[r].disabled)&&a<t.length;)r=(r+e+t.length)%t.length,a++;a>=t.length||P(o=>({focusedItems:[...n,r],hoveredItems:o==null?void 0:o.hoveredItems}))},G=l.useCallback(e=>e.reduce((t,n)=>{var s;return((s=t[n])==null?void 0:s.items)||[]},B.current),[]),Ze=l.useMemo(()=>i.jsx(Oe,{d:at,"aria-label":"Previous"},"previous"),[]),qe=e=>y?e.children||y(e):i.jsxs(i.Fragment,{children:[e.icon&&i.jsx("span",{className:["sf-menu-icon sf-icon sf-icon-size",typeof e.icon=="string"?e.icon:""].filter(Boolean).join(" "),children:typeof e.icon!="string"&&e.icon}),e.children||e.text]}),De=(e,t)=>e.map((n,s)=>{var be,Se,Ce;const r=[...t,s],a=n.items?n.items.length>0:!1,o=n.disabled===!0,v=H.isDevice&&((be=n.icon)==null?void 0:be.key)==="previous",{className:E,...S}=n.htmlAttributes||{},I=r.join("-")===((Se=p.focusedItems)==null?void 0:Se.join("-")),d=r.join("-")===((Ce=p.hoveredItems)==null?void 0:Ce.join("-")),w=!n.icon&&e.find((C,re)=>re!==s&&C.icon)!==void 0,k=c.some(C=>t.length===0?C.parentIndex[0]===s:t.length===C.parentIndex.length-1&&C.parentIndex.slice(0,-1).join("-")===t.join("-")&&C.parentIndex[C.parentIndex.length-1]===s),_=["sf-menu-item sf-align-center sf-ellipsis",n.separator&&"sf-separator",o&&"sf-disabled",v&&"sf-menu-header",(I||d)&&"sf-focused",k&&a&&"sf-has-submenu",w&&"sf-blank-icon",E].filter(Boolean).join(" "),de=C=>{var re,Me;if(P(J=>({focusedItems:J==null?void 0:J.focusedItems,hoveredItems:r})),!a){c.length===r.length?te():c.length>r.length&&(q(c.slice(0,r.length-1)),(re=h==null?void 0:h.current)==null||re.clear());return}if(!H.isDevice&&a&&!Z&&!o){if(c&&c.find(J=>J.parentIndex.join("-")===r.join("-")))return;(Me=h==null?void 0:h.current)==null||Me.clear(),ae(r,C.currentTarget)}},se=C=>{C.preventDefault(),!o&&(v?te():a?H.isDevice?ge(r,C.currentTarget):Z&&ae(r,C.currentTarget):(V==null||V({item:n,event:C}),U(C.nativeEvent)))};return i.jsx(it,{item:n,itemClasses:_,isFocused:I,hasSubmenu:a,isDisabled:o,isSelected:k,isSeparator:!!n.separator,onMouseEnter:de,onClick:se,getContent:qe,focusedItemRef:ce,attributes:S},r.join("-"))}),ze=()=>c.map(({parentIndex:e,position:t,isVisible:n})=>{const s=G(e),r=e.join("-");return i.jsx("ul",{ref:a=>{a&&h.current&&h.current.set(r,a)},className:"sf-menu-parent",style:{left:t.x,top:t.y,display:H.isDevice&&!n?"none":"block",visibility:"hidden"},tabIndex:0,role:"menu",children:De(s,e)},`submenu-${r}`)}),Ke=l.useMemo(()=>["sf-contextmenu","sf-control",z==="rtl"?"sf-rtl":"",Q].filter(Boolean).join(" "),[z]),ye=typeof document<"u"?document.body:null;return ye?i.jsx(i.Fragment,{children:M&&Ye.createPortal(i.jsxs("div",{ref:g,className:Ke,onKeyDown:We,...m,children:[i.jsx("ul",{className:"sf-menu-parent",style:{top:b.y,left:b.x,display:H.isDevice&&c.length>0?"none":"block",visibility:"hidden"},role:"menu",tabIndex:0,ref:x,children:B.current&&B.current.length>0&&De(B.current,[])}),ze()]}),ye)}):null}),gt={title:"Scheduler/ContextMenu",parameters:{docs:{description:{component:"Meta configuration for the Storybook stories"}}}},le={parameters:{controls:{disable:!0}},render:()=>{const $=y=>{A(y.value)},T=[{text:"New Event",id:"Add",icon:i.jsx(rt,{})},{text:"New Recurring Event",id:"AddRecurrence",icon:i.jsx(Ge,{})},{text:"Today",id:"Today",icon:i.jsx(nt,{})}],W=[{text:"Edit Event",id:"Edit",icon:i.jsx(je,{})},{text:"Delete Event",id:"Delete",icon:i.jsx(ke,{})}],F=[{text:"Edit Event",id:"EditRecurrenceEvent",icon:i.jsx(je,{}),items:[{text:"Edit Occurrence",id:"EditOccurrence"},{text:"Edit Series",id:"EditSeries"}]},{text:"Delete Event",id:"DeleteRecurrenceEvent",icon:i.jsx(ke,{}),items:[{text:"Delete Occurrence",id:"DeleteOccurrence"},{text:"Delete Series",id:"DeleteSeries"}]}],u=l.useRef(null),R=l.useRef(null),[V,f]=l.useState(!1),[j,D]=l.useState(T),[Z,A]=l.useState(new Date(2021,0,10)),K=y=>{R.current=y},L=y=>{var c,q,N;const m=(y==null?void 0:y.target)??null;if(!u.current||!m)return;const g=u.current.element.querySelector(".sf-selected-cell"),x=u.current.element.querySelector(".sf-appointment-active");g==null||g.classList.remove("sf-selected-cell"),x==null||x.classList.remove("sf-appointment-active");const M=((c=m.closest)==null?void 0:c.call(m,".sf-appointment"))??null;if(M){M.classList.add("sf-appointment-active");const h=u.current.getEventDetails(M);h&&(h.recurrenceRule||h.recurrenceID)?D(F):D(W),f(!0);return}const b=!!((q=m.closest)!=null&&q.call(m,".sf-month-view"))?".sf-work-cells, .sf-all-day-cell":".sf-work-cells, .sf-all-day-cell, .sf-header-cells",O=((N=m.closest)==null?void 0:N.call(m,b))??null;O&&(O.classList.add("sf-selected-cell"),D(T),f(!0))},Q=()=>{f(!1)},Y=y=>{var M;const m=(M=y==null?void 0:y.item)==null?void 0:M.id;let g;if(!u.current||!m)return;const x=u.current.element.querySelector(".sf-appointment-active");switch(x&&(g=u.current.getEventDetails(x)),m){case"Today":{A(new Date);break}case"Add":case"AddRecurrence":{const X=u.current.element.querySelector(".sf-selected-cell"),b=u.current.getCellDetails(X);if(m==="Add"&&u.current.openEditor(m,b),m==="AddRecurrence"){const O={startTime:b.startTime,endTime:b.endTime,isAllDay:b.isAllDay,recurrenceRule:"FREQ=DAILY;INTERVAL=1;"};u.current.openEditor("Add",O)}break}case"Edit":{u.current.openEditor(m,g);break}case"EditOccurrence":case"EditSeries":{if(!g)break;u.current.openEditor(m,g);break}case"Delete":{u.current.deleteEvent(g);break}case"DeleteOccurrence":{if(!g)break;u.current.deleteEvent(g,"DeleteOccurrence");break}case"DeleteSeries":{if(!g)break;u.current.deleteEvent(g,"DeleteSeries");break}}};return i.jsx(i.Fragment,{children:i.jsx("div",{className:"control-section",children:i.jsxs("div",{className:"schedulerr-control",ref:K,children:[i.jsxs(Xe,{ref:u,height:"550px",width:"100%",selectedDate:Z,eventSettings:{dataSource:_e},onSelectedDateChange:$,children:[i.jsx(Ue,{}),i.jsx($e,{}),i.jsx(Qe,{})]}),i.jsx(ut,{open:V,targetRef:R,items:j,onOpen:L,onClose:Q,onSelect:Y})]})})})}};var Te,Ve,He;le.parameters={...le.parameters,docs:{...(Te=le.parameters)==null?void 0:Te.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => {
    const onSelectedDateChange = (event: SchedulerDateChangeEvent) => {
      setSelectedDate(event.value);
    };
    const cellMenuItems: MenuItemProps[] = [{
      text: 'New Event',
      id: 'Add',
      icon: <AddNotesIcon />
    }, {
      text: 'New Recurring Event',
      id: 'AddRecurrence',
      icon: <RepeatIcon />
    }, {
      text: 'Today',
      id: 'Today',
      icon: <DayIcon />
    }];
    const eventMenuItems: MenuItemProps[] = [{
      text: 'Edit Event',
      id: 'Edit',
      icon: <EditIcon />
    }, {
      text: 'Delete Event',
      id: 'Delete',
      icon: <DeleteNotesIcon />
    }];
    const recurrenceEventMenuItems: MenuItemProps[] = [{
      text: 'Edit Event',
      id: 'EditRecurrenceEvent',
      icon: <EditIcon />,
      items: [{
        text: 'Edit Occurrence',
        id: 'EditOccurrence'
      }, {
        text: 'Edit Series',
        id: 'EditSeries'
      }]
    }, {
      text: 'Delete Event',
      id: 'DeleteRecurrenceEvent',
      icon: <DeleteNotesIcon />,
      items: [{
        text: 'Delete Occurrence',
        id: 'DeleteOccurrence'
      }, {
        text: 'Delete Series',
        id: 'DeleteSeries'
      }]
    }];
    const schedulerRef = useRef<IScheduler | null>(null);
    const targetRef = useRef<HTMLElement | null>(null);
    const [open, setOpen] = useState(false);
    const [menu, setMenu] = useState<MenuItemProps[]>(cellMenuItems);
    const [selectedDate, setSelectedDate] = useState<Date>(new Date(2021, 0, 10));

    // Callback ref to capture the wrapper element as the target
    const setContainerRef = (el: HTMLDivElement | null) => {
      targetRef.current = el as HTMLElement | null;
    };
    const onContextMenuBeforeOpen = (args: Event) => {
      const target = args?.target as HTMLElement ?? null;
      if (!schedulerRef.current || !target) {
        return;
      }
      const selectedElement = schedulerRef.current.element.querySelector('.sf-selected-cell');
      const selectedEvent = schedulerRef.current.element.querySelector('.sf-appointment-active');
      selectedElement?.classList.remove('sf-selected-cell');
      selectedEvent?.classList.remove('sf-appointment-active');
      const appointment: HTMLElement = target.closest?.('.sf-appointment') ?? null;
      if (appointment) {
        appointment.classList.add('sf-appointment-active');
        const eventDetails = schedulerRef.current.getEventDetails(appointment);
        if (eventDetails && (eventDetails.recurrenceRule || eventDetails.recurrenceID)) {
          setMenu(recurrenceEventMenuItems);
        } else {
          setMenu(eventMenuItems);
        }
        setOpen(true);
        return;
      }
      const isMonthView: boolean = !!target.closest?.('.sf-month-view');
      const cellSelector: string = isMonthView ? '.sf-work-cells, .sf-all-day-cell' : '.sf-work-cells, .sf-all-day-cell, .sf-header-cells';
      const cell: HTMLElement | null = target.closest?.(cellSelector) ?? null;
      if (cell) {
        cell.classList.add('sf-selected-cell');
        setMenu(cellMenuItems);
        setOpen(true);
      }
    };
    const onContextMenuClose = () => {
      setOpen(false);
    };
    const onContextMenuSelect = (args: ContextMenuSelectEvent) => {
      const type: string = args?.item?.id;
      let selectedEvent: EventModel;
      if (!schedulerRef.current || !type) {
        return;
      }
      const activeEvent: HTMLElement = schedulerRef.current.element.querySelector('.sf-appointment-active');
      if (activeEvent) {
        selectedEvent = schedulerRef.current.getEventDetails(activeEvent);
      }
      switch (type) {
        case 'Today':
          {
            setSelectedDate(new Date());
            break;
          }
        case 'Add':
        case 'AddRecurrence':
          {
            const selectedElements: HTMLElement = schedulerRef.current.element.querySelector('.sf-selected-cell');
            const activeCellDetails = schedulerRef.current.getCellDetails(selectedElements);
            if (type === 'Add') {
              schedulerRef.current.openEditor(type, activeCellDetails);
            }
            if (type === 'AddRecurrence') {
              const cellInfo: EventModel = {
                startTime: activeCellDetails.startTime,
                endTime: activeCellDetails.endTime,
                isAllDay: activeCellDetails.isAllDay,
                recurrenceRule: 'FREQ=DAILY;INTERVAL=1;'
              };
              schedulerRef.current.openEditor('Add', cellInfo);
            }
            break;
          }
        case 'Edit':
          {
            schedulerRef.current.openEditor(type, selectedEvent);
            break;
          }
        case 'EditOccurrence':
        case 'EditSeries':
          {
            if (!selectedEvent) {
              break;
            }
            schedulerRef.current.openEditor(type, selectedEvent);
            break;
          }
        case 'Delete':
          {
            schedulerRef.current.deleteEvent(selectedEvent);
            break;
          }
        case 'DeleteOccurrence':
          {
            if (!selectedEvent) {
              break;
            }
            schedulerRef.current.deleteEvent(selectedEvent, 'DeleteOccurrence');
            break;
          }
        case 'DeleteSeries':
          {
            if (!selectedEvent) {
              break;
            }
            schedulerRef.current.deleteEvent(selectedEvent, 'DeleteSeries');
            break;
          }
      }
    };
    return <>\r
        <div className="control-section">\r
          <div className="schedulerr-control" ref={setContainerRef}>\r
                <Scheduler ref={schedulerRef} height={'550px'} width={'100%'} selectedDate={selectedDate} eventSettings={{
            dataSource: scheduleData
          }} onSelectedDateChange={onSelectedDateChange}>\r
                    <DayView />\r
                    <WeekView />\r
                    <MonthView />\r
                </Scheduler>\r
              <ContextMenu open={open} targetRef={targetRef} items={menu} onOpen={onContextMenuBeforeOpen} onClose={onContextMenuClose} onSelect={onContextMenuSelect} />\r
            </div>\r
        </div>\r
        </>;
  }
}`,...(He=(Ve=le.parameters)==null?void 0:Ve.docs)==null?void 0:He.source}}};const xt=["ContextMenuSample"];export{le as ContextMenuSample,xt as __namedExportsOrder,gt as default};
