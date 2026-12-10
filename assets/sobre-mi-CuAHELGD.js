import{a as b,s as i,c as d,e as $,b as u}from"./index-BWIbgIAr.js";function t({etiqueta:o,datos:s,hueco:e,contacto:r,ancho:c}){let a;if(r){const l=i.contacto.correo,p=u(l),n=i.redes.find(_=>_.texto==="LinkedIn");a=`${d()?`<li>${p}</li>`:""}${n?`<li>${$(n)}</li>`:""}${i.sobre_mi.cv?`<li>${$(i.sobre_mi.cv)}</li>`:""}`}else e?a=`<li><span class="pendiente">${e}</span></li>`:a=s.map(l=>`<li>${l}</li>`).join("");return`<div class="sobre__cuarto${c==="doble"?" sobre__cuarto--doble":""}"><p class="sobre__etiqueta">${o}</p><ul>${a}</ul></div>`}function f(){var e,r;const o=i.sobre_mi,s=b("main","sobre carcasa reticula");return s.innerHTML=`
    <h1 class="solo-lectores">Sobre mí</h1>
    <div class="sobre__texto provisional-bloque" title="Borrador: lo corrige Diego">
      ${o.parrafos.map(c=>`<p>${c}</p>`).join("")}
    </div>
    ${(e=o.retrato)!=null&&e.hueco?`<figure class="sobre__retrato pieza--hueco"><figcaption class="hueco__texto">${o.retrato.hueco}</figcaption></figure>`:""}
    <div class="sobre__fila">${o.ficha.map(t).join("")}</div>
    <div class="sobre__fila provisional-bloque">${o.herramientas.map(t).join("")}</div>
    ${(r=o.mas)!=null&&r.length?`<div class="sobre__fila">${o.mas.map(t).join("")}</div>`:""}`,{nodo:s}}export{f as montarSobreMi};
