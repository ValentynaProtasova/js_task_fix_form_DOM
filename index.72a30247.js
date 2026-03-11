document.querySelectorAll("form").forEach(function(e){e.querySelectorAll("input").forEach(function(e){var l=e.name,t=l.charAt(0).toUpperCase()+l.slice(1);e.placeholder=t;var a=document.createElement("label");a.classList.add("field-label"),a.htmlFor=e.id,a.textContent=t,e.parentElement.appendChild(a)})});
//# sourceMappingURL=index.72a30247.js.map
