(() => {
  const STORAGE_KEY = 'malevolent_shrine_feedback_v1';

  const searchInput = document.getElementById('hub-search');
  const searchClear = document.getElementById('search-clear');
  const faqSection = document.getElementById('faq');
  const guidesSection = document.getElementById('guides');
  const faqCount = document.getElementById('faq-count');
  const guidesCount = document.getElementById('guides-count');
  const emptySearch = document.getElementById('empty-search');
  const emptyQuery = document.getElementById('empty-query');
  const emptyReset = document.getElementById('empty-reset');
  const brandLink = document.getElementById('brand-link');
  const playFreeBtn = document.getElementById('play-free-btn');

  const modalBackdrop = document.getElementById('hub-modal');
  const modalEyebrow = document.getElementById('modal-eyebrow');
  const modalTitle = document.getElementById('modal-title');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const allCards = Array.from(document.querySelectorAll('.accordion-card'));
  const faqCards = Array.from(document.querySelectorAll('#faq-list .accordion-card'));
  const guideCards = Array.from(document.querySelectorAll('#guides-list .accordion-card'));

  const modalContent = {
    'domain-expansion': {
      eyebrow: 'DOMAIN GUIDE · SEASON 3',
      title: 'Domain Expansion — Shrine of the Immortal Guard',
      html: `
        <p>Domain Expansion is the pinnacle barrier technique unlocked after clearing the <strong>Shibuya Incident</strong> storyline and reaching <strong>Sorcerer Rank 4</strong>.</p>
        <ul>
          <li><strong>Activation Cost:</strong> Requires at least 30% Cursed Energy reserve before entering the barrier.</li>
          <li><strong>Duration:</strong> Lasts 3 minutes or until you suffer lethal damage.</li>
          <li><strong>Extension:</strong> Use one <em>Domain Token</em> per week to reset and extend the active barrier timer.</li>
          <li><strong>Warning:</strong> Continuous Cursed Energy drain occurs inside the barrier — exiting or running dry leaves you exposed in an instant-kill field.</li>
        </ul>
      `,
    },
    'cursed-points': {
      eyebrow: 'ECONOMY & UPGRADES',
      title: 'Cursed Points Spending Priority',
      html: `
        <p>Spend your Cursed Points efficiently at the Shrine Altar so your energy pool keeps pace with Season 3 Shibuya encounters:</p>
        <ul>
          <li><strong>Tier 1:</strong> Max Energy Pool I &amp; II, Passive Energy Regeneration.</li>
          <li><strong>Tier 2:</strong> Weekly Domain Token bundle and Technique Cooldown Reduction.</li>
          <li><strong>Tier 3:</strong> Alternate Sorcerer Stances and Shrine cosmetic variants.</li>
        </ul>
      `,
    },
    'starter-sorcerer': {
      eyebrow: 'ROSTER OVERVIEW',
      title: 'Starter Sorcerer Comparison',
      html: `
        <ul>
          <li><strong>Yuji (Divergent Fist):</strong> Best overall starter — reliable melee parry window, low energy cost, strong Black Flash scaling.</li>
          <li><strong>Megumi (Ten Shadows):</strong> Tactical mid-range summon control; excels at holding subway chokepoints.</li>
          <li><strong>Nobara (Straw Doll):</strong> High single-target burst on marked elites, steeper positioning requirement.</li>
        </ul>
      `,
    },
    'energy-management': {
      eyebrow: 'TECHNIQUE MECHANICS',
      title: 'Stopping Rapid Cursed Energy Drain',
      html: `
        <p>If your energy bar collapses mid-fight, check these three common causes:</p>
        <ul>
          <li>Sustained aura toggles left active after clearing a wave.</li>
          <li>Excessive dash-cancels while maintaining a Domain barrier.</li>
          <li>Missing Cursed Residue charms in your passive talisman slots.</li>
        </ul>
      `,
    },
    'account-sync': {
      eyebrow: 'CROSS-PROGRESSION',
      title: 'Linking PC & Mobile Accounts',
      html: `
        <p>Open <strong>Settings &rarr; Account Sync</strong> on your primary device to generate a Shrine ID link code, then redeem it on your secondary phone or PC client to merge progress safely.</p>
      `,
    },
    beginner: {
      eyebrow: 'COLLECTION · 01',
      title: 'Beginner Guide — Your First 30 Minutes',
      html: `
        <ul>
          <li><strong>0–10 min:</strong> Complete the Station Concourse parry &amp; dodge tutorial.</li>
          <li><strong>10–20 min:</strong> Invest 400 Cursed Points into Max Energy Pool and Quick Recovery.</li>
          <li><strong>20–30 min:</strong> Clear Veil Perimeter solo to reach Sorcerer Rank 2.</li>
        </ul>
      `,
    },
    combos: {
      eyebrow: 'COLLECTION · 02',
      title: 'Cursed Energy & Technique Combos',
      html: `
        <p>Use <strong>Light &rarr; Light &rarr; Heavy Guard Break &rarr; Technique</strong> to cancel end-lag and maintain Black Flash resonance windows without over-spending energy.</p>
      `,
    },
    shibuya: {
      eyebrow: 'COLLECTION · 03',
      title: 'Shibuya Incident Stage-by-Stage Walkthrough',
      html: `
        <ul>
          <li><strong>Stage 1:</strong> Veil Perimeter — clear outer barrier scouts.</li>
          <li><strong>Stage 2:</strong> Fukutoshin Concourse — control staircase choke points.</li>
          <li><strong>Stage 3:</strong> B3F Platform Clash — shatter all four pylons before engaging the boss.</li>
          <li><strong>Stage 4:</strong> Shrine Descent — manage energy above 35% through ambush waves.</li>
          <li><strong>Stage 5:</strong> Finale Gauntlet — save Domain Expansion for phase two.</li>
        </ul>
      `,
    },
    farming: {
      eyebrow: 'COLLECTION · 04',
      title: 'Fastest Cursed Points Farming Routes',
      html: `
        <p>Run <strong>B3F Platform Clash (Hard)</strong> with a Cursed Resonance charm for the highest Cursed Points per minute and consistent Domain Token fragment drops.</p>
      `,
    },
    techniques: {
      eyebrow: 'TECHNIQUES · SEASON 3',
      title: 'Active Cursed Techniques & Barriers',
      html: `
        <p>Browse core technique mechanics directly on the hub, or jump straight to our Domain Expansion and Combo sections below.</p>
        <ul>
          <li><strong>Domain Expansion:</strong> Unlocks at Sorcerer Rank 4 after clearing Shibuya Incident.</li>
          <li><strong>Black Flash Chains:</strong> Triggered via Heavy Guard Break cancels.</li>
          <li><strong>Cursed Upkeep:</strong> Keep 30%+ reserve before opening a barrier.</li>
        </ul>
      `,
      actionLabel: 'Jump to Techniques & Combos',
      actionTarget: 'guide-combos',
    },
    events: {
      eyebrow: 'LIVE SCHEDULE',
      title: 'Season 3 — Shibuya Incident Events',
      html: `
        <ul>
          <li><strong>Shibuya Patrol Surge:</strong> Double Cursed Points in B3F Platform Clash every weekend.</li>
          <li><strong>Domain Token Trial:</strong> Weekly Rank 4+ barrier survival challenge.</li>
          <li><strong>Cursed Spirit Hunt:</strong> Daily rotating bounties across Fukutoshin Concourse.</li>
        </ul>
      `,
    },
    community: {
      eyebrow: 'COMMUNITY HUB',
      title: 'Join Fellow Sorcerers',
      html: `
        <p>Share Shibuya boss clears, compare combo frame data, and squad up for Rank 4 Domain runs with the community.</p>
        <ul>
          <li>Weekly speedrun leaderboards for Stage 3 &amp; Stage 5.</li>
          <li>Verified player-submitted builds and talisman loadouts.</li>
          <li>Live bug-triage and patch discussion threads.</li>
        </ul>
      `,
    },
    'play-free': {
      eyebrow: 'LIMITLESS SCHOOL',
      title: 'Play Free on PC, iOS & Android',
      html: `
        <p>Enter Season 3 of <strong>Limitless School</strong> with full cross-play and cross-progression across desktop and mobile.</p>
        <ul>
          <li><strong>PC Client:</strong> Windows 10/11 (64-bit) — controller and keyboard supported.</li>
          <li><strong>Mobile:</strong> iOS 15+ and Android 11+ with Shrine ID sync.</li>
        </ul>
        <button type="button" class="modal-cta" id="modal-start-btn">Jump to Beginner Guide</button>
      `,
    },
    support: {
      eyebrow: 'PLAYER SUPPORT',
      title: 'Report a Bug or Contact Support',
      html: `
        <p>Submit an issue with your platform and match details below:</p>
        <form class="support-form" id="support-form">
          <input type="text" class="support-input" id="support-topic" placeholder="Issue summary (e.g. Domain barrier freeze on B3F)" required>
          <textarea class="support-textarea" id="support-details" rows="3" placeholder="Steps to reproduce and device (PC / Mobile)..." required></textarea>
          <button type="submit" class="modal-cta">Submit Report</button>
          <div class="support-status" id="support-status" hidden></div>
        </form>
      `,
    },
    terms: {
      eyebrow: 'HUB INFORMATION',
      title: 'Terms of Use',
      html: `
        <p>This site is an unofficial Season 3 player reference hub for Jujutsu: Malevolent Shrine. All walkthroughs, mechanics notes, and builds are provided for community reference.</p>
      `,
    },
    privacy: {
      eyebrow: 'HUB INFORMATION',
      title: 'Privacy Notice',
      html: `
        <p>No personal data is collected or transmitted. Helpful-vote selections (Yes/No) are stored locally in your browser via <code>localStorage</code> and can be cleared at any time.</p>
      `,
    },
  };

  function setCardOpen(card, open) {
    const trigger = card.querySelector('.accordion-trigger');
    const panel = card.querySelector('.accordion-panel');
    if (!trigger || !panel) return;
    card.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  }

  allCards.forEach((card) => {
    const trigger = card.querySelector('.accordion-trigger');
    if (!trigger) return;
    trigger.addEventListener('click', () => {
      const willOpen = !card.classList.contains('is-open');
      setCardOpen(card, willOpen);
    });
  });

  // Feedback persistence
  function loadFeedback() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function saveFeedback(data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage restrictions
    }
  }

  function applyFeedbackUI(topic, vote) {
    const card = document.querySelector(`[data-item-id="${topic}"]`);
    if (!card || (vote !== 'yes' && vote !== 'no')) return;
    const bar = card.querySelector('.feedback-bar');
    const label = card.querySelector('.feedback-label');
    const actions = card.querySelector('.feedback-actions');
    if (bar) bar.classList.add('is-voted');
    if (label) label.hidden = true;
    if (actions) {
      const isLike = vote === 'yes';
      const iconPath = isLike
        ? '<path d="M7 10v12H3V10h4Zm3 12h7.2a2 2 0 0 0 1.97-1.66l1.14-7A2 2 0 0 0 18.34 11H14V6.5a2.5 2.5 0 0 0-2.5-2.5h-.25L8 11v11Z"/>'
        : '<path d="M7 14V2H3v12h4Zm3-12h7.2a2 2 0 0 1 1.97 1.66l1.14 7A2 2 0 0 1 18.34 13H14v4.5a2.5 2.5 0 0 1-2.5 2.5h-.25L8 13V2Z"/>';
      actions.innerHTML = `
        <span class="feedback-badge" aria-label="${isLike ? 'Like' : 'Dislike'}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPath}</svg>
          <span>${isLike ? 'Like' : 'Dislike'}</span>
        </span>
      `;
    }
  }

  const savedVotes = loadFeedback();
  Object.entries(savedVotes).forEach(([topic, vote]) => applyFeedbackUI(topic, vote));

  document.addEventListener('click', (event) => {
    const voteBtn = event.target.closest('.feedback-btn');
    if (voteBtn) {
      const { topic, vote } = voteBtn.dataset;
      const votes = loadFeedback();
      votes[topic] = vote;
      saveFeedback(votes);
      applyFeedbackUI(topic, vote);
      return;
    }

    const modalTrigger = event.target.closest('[data-modal-guide]');
    if (modalTrigger) {
      event.preventDefault();
      openModal(modalTrigger.dataset.modalGuide);
    }
  });

  // Search filtering
  function filterHub(rawQuery) {
    const query = rawQuery.trim().toLowerCase();
    searchClear.hidden = query.length === 0;

    let visibleFaq = 0;
    let visibleGuides = 0;

    faqCards.forEach((card) => {
      const text = `${card.textContent} ${card.dataset.keywords || ''}`.toLowerCase();
      const matches = query === '' || text.includes(query);
      card.hidden = !matches;
      if (matches) {
        visibleFaq += 1;
        if (query !== '') {
          setCardOpen(card, true);
        }
      }
    });

    guideCards.forEach((card) => {
      const text = `${card.textContent} ${card.dataset.keywords || ''}`.toLowerCase();
      const matches = query === '' || text.includes(query);
      card.hidden = !matches;
      if (matches) {
        visibleGuides += 1;
        if (query !== '') {
          setCardOpen(card, true);
        }
      }
    });

    if (query === '') {
      faqCards.forEach((card, index) => setCardOpen(card, index === 0));
      guideCards.forEach((card) => setCardOpen(card, false));
    }

    faqSection.hidden = visibleFaq === 0;
    guidesSection.hidden = visibleGuides === 0;

    faqCount.textContent = `${visibleFaq} ${visibleFaq === 1 ? 'topic' : 'topics'}`;
    guidesCount.textContent = `${visibleGuides} ${visibleGuides === 1 ? 'collection' : 'collections'}`;

    const totalVisible = visibleFaq + visibleGuides;
    emptySearch.hidden = totalVisible > 0;
    emptyQuery.textContent = rawQuery.trim();
  }

  searchInput.addEventListener('input', (e) => filterHub(e.target.value));

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    filterHub('');
    searchInput.focus();
  });

  emptyReset.addEventListener('click', () => {
    searchInput.value = '';
    filterHub('');
    searchInput.focus();
  });

  brandLink.addEventListener('click', (e) => {
    e.preventDefault();
    if (searchInput.value) {
      searchInput.value = '';
      filterHub('');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Modal helpers
  function openModal(key) {
    const entry = modalContent[key];
    if (!entry) return;
    modalEyebrow.textContent = entry.eyebrow;
    modalTitle.textContent = entry.title;
    modalBody.innerHTML = entry.html;

    if (entry.actionTarget) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'modal-cta';
      btn.textContent = entry.actionLabel || 'Open Section';
      btn.addEventListener('click', () => {
        closeModal();
        const card = document.querySelector(`[data-item-id="${entry.actionTarget}"]`);
        if (card) {
          setCardOpen(card, true);
          card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      modalBody.appendChild(btn);
    }

    const startBtn = document.getElementById('modal-start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        closeModal();
        const beginnerCard = document.querySelector('[data-item-id="guide-beginner"]');
        if (beginnerCard) {
          setCardOpen(beginnerCard, true);
          beginnerCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    }

    const supportForm = document.getElementById('support-form');
    if (supportForm) {
      supportForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const status = document.getElementById('support-status');
        if (status) {
          status.textContent = 'Report logged locally (#MS-S3-8421). Thank you for helping keep Shibuya stable.';
          status.hidden = false;
        }
        supportForm.reset();
      });
    }

    modalBackdrop.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  playFreeBtn.addEventListener('click', () => openModal('play-free'));
  modalClose.addEventListener('click', closeModal);

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.hidden) {
      closeModal();
    }
  });
})();
