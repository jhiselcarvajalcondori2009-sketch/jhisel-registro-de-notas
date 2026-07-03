let estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];

// guardar en memoria
function save(){
  localStorage.setItem("estudiantes", JSON.stringify(estudiantes));
}

// promedio
function promedio(n1,n2,n3){
  return ((n1+n2+n3)/3).toFixed(2);
}

// guardar estudiante
function guardar(){

  let nombre = document.getElementById("nombre").value;
  let apellido = document.getElementById("apellido").value;

  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  let n3 = parseFloat(document.getElementById("n3").value);
  let asis = parseFloat(document.getElementById("asis").value);

  if(!nombre || !apellido) return;

  let prom = promedio(n1,n2,n3);

  estudiantes.push({
    nombre,
    apellido,
    n1,n2,n3,
    asis,
    promedio: prom
  });

  save();
  render();

  // limpiar
  document.querySelectorAll("input").forEach(i => i.value = "");
}

// render
function render(){

  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  estudiantes.forEach(e=>{

    let estado = (e.promedio >= 51 && e.asis >= 75)
      ? "APROBADO"
      : "REPROBADO";

    let color = estado === "APROBADO" ? "ok" : "bad";

    lista.innerHTML += `
      <div class="card">
        <b>${e.nombre} ${e.apellido}</b><br>
        Notas: ${e.n1}, ${e.n2}, ${e.n3}<br>
        Asistencia: ${e.asis}%<br>
        Promedio: ${e.promedio}<br>
        <span class="${color}">${estado}</span>
      </div>
    `;
  });
}

render();