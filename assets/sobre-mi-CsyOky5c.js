import{e as d,s as a,c as b,a as t,b as u}from"./index-BwlhCHpk.js";function c({etiqueta:o,datos:i,hueco:e,contacto:r,ancho:p}){let s;if(r){const l=a.contacto.correo,_=u(l),n=a.redes.find($=>$.texto==="LinkedIn");s=`${b()?`<li>${_}</li>`:""}${n?`<li>${t(n)}</li>`:""}<li>${t(a.sobre_mi.cv)}</li>`}else e?s=`<li><span class="pendiente">${e}</span></li>`:s=i.map(l=>`<li>${l}</li>`).join("");return`<div class="sobre__cuarto${p==="doble"?" sobre__cuarto--doble":""}"><p class="sobre__etiqueta">${o}</p><ul>${s}</ul></div>`}function f(){var e;const o=a.sobre_mi,i=d("main","sobre carcasa reticula");return i.innerHTML=`
    <h1 class="solo-lectores">Sobre mí</h1>
    <div class="sobre__texto provisional-bloque" title="Borrador: lo corrige Diego">
      ${o.parrafos.map(r=>`<p>${r}</p>`).join("")}
    </div>
    <figure class="sobre__retrato pieza--hueco"><figcaption class="hueco__texto">${o.retrato.hueco}</figcaption></figure>
    <div class="sobre__fila">${o.ficha.map(c).join("")}</div>
    <div class="sobre__fila provisional-bloque">${o.herramientas.map(c).join("")}</div>
    ${(e=o.mas)!=null&&e.length?`<div class="sobre__fila">${o.mas.map(c).join("")}</div>`:""}`,{nodo:i}}export{f as montarSobreMi};
