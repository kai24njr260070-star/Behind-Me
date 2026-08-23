/* ==========================================================================
   ローディング画面 制御
   ========================================================================== */
(function () {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // すでに同じセッションで読み込み済みの場合はローダーを即座に削除（アニメーションをスキップ）
  if (sessionStorage.getItem('loadedBefore')) {
    loader.remove();
    return;
  }

  const HIDE_DELAY = 3000;

  function hideLoader() {
    loader.classList.add('hide');
    loader.addEventListener('transitionend', () => {
      loader.remove();
    }, { once: true });
    
    // 初回ロード完了を記録
    sessionStorage.setItem('loadedBefore', 'true');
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
   roles.html 専用スクリプト
   - 役職 / アイテム タブの切り替え
   - 陣営フィルター（すべて / 市民陣営 / 人狼陣営）
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {

  /* ---- ページタブ切り替え (役職一覧 / アイテム一覧) ---- */
  const pageTabs = document.querySelectorAll(".rpage-tab");
  const pageSections = document.querySelectorAll(".rpage-section");

  pageTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      pageTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");

      const targetId = tab.dataset.target;
      pageSections.forEach(sec => {
        sec.classList.toggle("active", sec.id === targetId);
      });
    });
  });

  /* ---- 陣営フィルター ---- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const roleCards = document.querySelectorAll(".role-card[data-alignment]");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.dataset.filter;
      roleCards.forEach(card => {
        if (filter === "all" || card.dataset.alignment === filter) {
          card.style.display = "";
          // フェードイン
          card.style.opacity = "0";
          card.style.transform = "translateY(12px)";
          requestAnimationFrame(() => {
            card.style.transition = "opacity 0.4s ease, transform 0.4s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          });
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  /* ---- スクロールフェードイン ---- */
  const revealEls = document.querySelectorAll(".scroll-reveal");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach(el => observer.observe(el));

  /* ---- ナビバースクロール変化 ---- */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });
});
