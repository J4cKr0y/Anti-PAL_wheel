/* components/ZoneSoutien.tsx */

import '../styles/ZoneSoutien.css';

export function ZoneSoutien() {
  return (
    <section className="page-bingo__soutien">
  <p>
      💜 Merci d'avoir joué à Litto-Bingo !
  </p>

  <p>
      Ce projet est développé sur mon temps libre pour rendre la lecture plus
      amusante et motivante. Si vous avez apprécié cette expérience et souhaitez
      soutenir les futures améliorations, vous pouvez m'offrir un café.
  </p>

  <a
    href="https://ko-fi.com/jackyroyer"
    target="_blank"
    rel="noopener noreferrer"
    className="page-bingo__bouton-kofi"
  >
	☕ M'offrir un café sur Ko-fi
  </a>
</section>

  );
}
