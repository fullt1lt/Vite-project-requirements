export function initChecklist() {
  const boxes = document.querySelectorAll('input[name="requirement"]');
  const counters = document.querySelectorAll("[data-count-for]");
  const bar = document.querySelector("#progress-bar");
  const total = document.querySelector("#total");
  const hint = document.querySelector("#progress-hint");
  const complete = document.querySelector("#progress-complete");

  bar.max = boxes.length;

  function updateProgress() {
    let checked = 0;

    counters.forEach((counter) => {
      const section = document.getElementById(counter.dataset.countFor);
      const count = section.querySelectorAll("input:checked").length;
      counter.textContent = count;
      checked += count;
    });

    bar.value = checked;
    total.textContent = `${checked} / ${boxes.length}`;
    hint.hidden = checked === boxes.length;
    complete.hidden = checked !== boxes.length;
  }

  boxes.forEach((box) => {
    const key = `project-checklist:${box.value}`;
    box.checked = localStorage.getItem(key) === "true";

    box.addEventListener("change", () => {
      localStorage.setItem(key, box.checked);
      updateProgress();
    });
  });

  updateProgress();
}
