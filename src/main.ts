import { series } from "./data.js";

window.addEventListener("DOMContentLoaded", () => {
  const seriesTbody: HTMLElement = document.getElementById("series")!;
  const promedioTemporadasElm: HTMLElement = document.getElementById("promedio-temporadas")!;

  mostrarSeries(series);
  mostrarPromedioTemporadas(series);

  function mostrarSeries(series: any[]): void {
    let tbodySeries = "";
    series.forEach(serie => {
      tbodySeries += `
        <tr>
          <td>${serie.id}</td>
          <td><a href="#" class="serie-link" data-id="${serie.id}">${serie.name}</a></td>
          <td>${serie.channel}</td>
          <td>${serie.seasons}</td>
        </tr>
      `;
    });
    seriesTbody.innerHTML = tbodySeries;

    const links = document.querySelectorAll(".serie-link");
    links.forEach(link => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const id = parseInt((event.currentTarget as HTMLElement).getAttribute("data-id")!);
        mostrarDetalleSerie(id);
      });
    });
  }

  function mostrarPromedioTemporadas(series: any[]): void {
    const promedio = calcularPromedioTemporadas(series);
    promedioTemporadasElm.innerHTML = `<strong>Promedio de temporadas: ${promedio}</strong>`;
  }

  function calcularPromedioTemporadas(series: any[]): number {
    const totalSeasons = series.reduce((acc, serie) => acc + serie.seasons, 0);
    return Math.round(totalSeasons / series.length);
  }

  function mostrarDetalleSerie(id: number): void {
    const serie = series.find(s => s.id === id);
    if (!serie) return;

    const detalleCard = document.getElementById("detalle-serie")!;
    const img = document.getElementById("imagen-serie") as HTMLImageElement;
    const titulo = document.getElementById("titulo-serie")!;
    const canal = document.getElementById("canal-serie")!;
    const descripcion = document.getElementById("descripcion-serie")!;
    const link = document.getElementById("link-serie") as HTMLAnchorElement;

    img.src = serie.image;
    img.alt=serie.image;
    img.classList.add("img-fluid");
    titulo.textContent = serie.name;
    canal.textContent = `${serie.channel} — ${serie.seasons} temporadas`;
    descripcion.textContent = serie.description;
    link.href = serie.link;

    detalleCard.style.display = "block";
  }
});
