import{l as d,I as p,s as c,c as i,f as $,a as _,b as h,Q as l}from"./index-BjHMIrbM.js";function m(e,a){const s=d(a,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.460.1 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];p(e,c({name:"arrow-down"},()=>s,{get iconNode(){return o},children:(r,u)=>{var t=i(),n=$(t);_(n,a,"default",{}),h(r,t)},$$slots:{default:!0}}))}function v(e,a){const s=d(a,["children","$$slots","$$events","$$legacy"]);/**
 * @license lucide-svelte v0.460.1 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const o=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];p(e,c({name:"arrow-up"},()=>s,{get iconNode(){return o},children:(r,u)=>{var t=i(),n=$(t);_(n,a,"default",{}),h(r,t)},$$slots:{default:!0}}))}const f={async list(e={}){const a=await l("local_ccdash_get_tenant_portals",{search:e.search??"",page:e.page??0,perpage:e.perpage??25},void 0,void 0,15e3);return{portals:Array.isArray(a?.portals)?a.portals:[],page:a?.page??0,perpage:a?.perpage??25,total:a?.total??0,hasmore:a?.hasmore??0}},async setState(e,a){return l("local_ccdash_save_tenant_portal",{tenantid:e,published:a.published===void 0?-1:a.published?1:0,enabled:a.enabled===void 0?-1:a.enabled?1:0})}};export{v as A,m as a,f as t};
