// Søyler animasjon
const bars = document.querySelectorAll('.bar');
bars.forEach(bar => {
  let value = parseFloat(getComputedStyle(bar).getPropertyValue('--value'));
  let height = value * 10; // juster skala
  bar.style.height = '0px';
  setTimeout(() => {
    bar.style.height = height + 'px';
  }, 100);

  // Hover tooltip
  const tooltip = bar.querySelector('.tooltip');
  bar.addEventListener('mouseenter', () => {
    const goals = bar.dataset.goals;
    const assists = bar.dataset.assists;
    tooltip.textContent = `Mål: ${goals} | Assists: ${assists}`;
  });
  bar.addEventListener('mouseleave', () => {
    tooltip.textContent = '';
  });
});

