/* ==========================================================================
   ローディング画面 制御
   ========================================================================== */
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // ページ読み込み完了後、アニメーション時間（3秒）経過でフェードアウト
  const HIDE_DELAY = 3000; // ms

  function hideLoader() {
    loader.classList.add('hide');
    // フェードアウト完了後にDOM削除
    loader.addEventListener('transitionend', () => {
      loader.remove();
    }, { once: true });
  }

  if (document.readyState === 'complete') {
    setTimeout(hideLoader, HIDE_DELAY);
  } else {
    window.addEventListener('load', () => {
      setTimeout(hideLoader, HIDE_DELAY);
    });
  }
})();

/* ==========================================================================
   Deck Guide (船内施設) データの定義と切り替え制御
   ========================================================================== */
const DECK_DATA = {
  dining: {
    title: "大食堂 (Grand Dining)",
    desc: "煌びやかなシャンデリアが照らす、豪華客船の中心地。乗客が一堂に会する場所であり、昼間の話し合い（会議）がここで行われる。しかし、人通りの多さに反して、死角となる物陰も多く存在し、夜間は危険な殺害現場へと変貌する。",
    tags: [
      { text: "主要議論場所", type: "safety" },
      { text: "死角あり", type: "danger" }
    ]
  },
  bridge: {
    title: "操舵室 (Command Bridge)",
    desc: "船の針路を決める最上階のコマンドセンター。計器盤や無線装置が並び、外部との通信を試みたり船のシステムを復旧するためのタスクが集中する。視界は開けているが、他のエリアから孤立しているため背後に注意が必要。",
    tags: [
      { text: "脱出・通信タスク", type: "safety" },
      { text: "高警戒エリア", type: "danger" }
    ]
  },
  engine: {
    title: "機関室 (Engine Room)",
    desc: "巨大なピストンと蒸気パイプが唸りを上げる船の心臓部。絶え間ない重低音と機械音が響き渡り、ここで誰かが叫び声を上げても他のエリアに届くことはない。人狼が最も暗躍しやすい薄暗い危険エリア。",
    tags: [
      { text: "妨害復旧タスク", type: "safety" },
      { text: "極度危険エリア", type: "danger" }
    ]
  },
  deck: {
    title: "プロムナード (Promenade)",
    desc: "夜風が吹き抜けるオープンデッキ。満天の星と静かな海が広がるが、一歩誤れば冷たい洋上へ突き落とされる危険が潜む。人狼の目撃証言が得られやすい一方で、見回りが少なく死体の発見が遅れることもある。",
    tags: [
      { text: "逃走ルート", type: "safety" },
      { text: "死体発見遅延", type: "danger" }
    ]
  }
};

document.addEventListener("DOMContentLoaded", () => {
  /* ==========================================================================
     デッキ切り替え機能の実装
     ========================================================================== */
  const tabs = document.querySelectorAll(".deck-tab");
  const artBlocks = document.querySelectorAll(".deck-art");
  const titleEl = document.getElementById("deck-title");
  const descEl = document.getElementById("deck-desc");
  const tagsContainer = document.querySelector(".deck-tags");

  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      // 1. アクティブなタブの切り替え
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const deckKey = tab.dataset.deck;
      const data = DECK_DATA[deckKey];

      if (data) {
        // 2. ビジュアルの切り替え (SVG)
        artBlocks.forEach(block => {
          block.classList.remove("active");
        });
        const targetArt = document.getElementById(`art-${deckKey}`);
        if (targetArt) {
          targetArt.classList.add("active");
        }

        // 3. テキスト情報の更新
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;

        // 4. タグの更新
        tagsContainer.innerHTML = "";
        data.tags.forEach(tag => {
          const span = document.createElement("span");
          span.className = `tag tag-${tag.type}`;
          span.textContent = tag.text;
          tagsContainer.appendChild(span);
        });
      }
    });
  });

  /* ==========================================================================
     スクロール連動アニメーション (Scroll Reveal)
     ========================================================================== */
  const revealElements = document.querySelectorAll(".scroll-reveal");

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target); // 一度表示されたら監視を終了
      }
    });
  }, {
    threshold: 0.15, // 要素の15%が画面に入ったら発火
    rootMargin: "0px 0px -50px 0px" // 画面下部から少し入ったところで発火
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ==========================================================================
     ナビゲーションバーのスクロール時の演出
     ========================================================================== */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.padding = "12px 50px";
      navbar.style.background = "rgba(255, 255, 255, 0.98)";
      navbar.style.boxShadow = "0 2px 20px rgba(15, 23, 42, 0.08)";
    } else {
      navbar.style.padding = "20px 50px";
      navbar.style.background = "rgba(255, 255, 255, 0.85)";
      navbar.style.boxShadow = "none";
    }
  });
});
