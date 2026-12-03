/* =========================================================
   EZASSEMBLY - REDIMENSIONADO 3D EN HERRAJES Y PIEZAS
========================================================= */
(function () {
  function fitHardwareCanvases() {
    const stages = document.querySelectorAll(
      "#view-herrajes .hw-3d-stage, #view-herrajes .hw-compare-stage, #view-piezas .part-thumb, #view-piezas .part-detail-stage"
    );

    stages.forEach((stage) => {
      stage.querySelectorAll("img, .img-slot-box").forEach((badImg) => {
        if (!badImg.src || badImg.naturalWidth === 0) {
          badImg.remove();
        }
      });

      const canvas = stage.querySelector("canvas");
      if (canvas) {
        const rect = stage.getBoundingClientRect();
        const w = Math.max(120, Math.round(rect.width) || stage.clientWidth || 240);
        const h = Math.max(110, Math.round(rect.height) || stage.clientHeight || 140);
        canvas.style.width = "100%";
        canvas.style.height = "100%";
        canvas.style.display = "block";
        if (canvas.width === 0 || canvas.height === 0) {
          canvas.width = w;
          canvas.height = h;
        }
      }
    });

    window.dispatchEvent(new Event("resize"));
  }

  document.addEventListener("click", (e) => {
    if (
      e.target.closest("[data-view='view-herrajes']") ||
      e.target.closest("[data-view='view-piezas']") ||
      e.target.closest("#herrajes-tabs-row button")
    ) {
      setTimeout(fitHardwareCanvases, 80);
      setTimeout(fitHardwareCanvases, 250);
    }
  });

  window.addEventListener("resize", () => setTimeout(fitHardwareCanvases, 100));

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => setTimeout(fitHardwareCanvases, 150));
  } else {
    setTimeout(fitHardwareCanvases, 150);
  }
})();
