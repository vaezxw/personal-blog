<template>
  <div v-if="showPets" class="footer-pets-wrap" aria-hidden="true">
    <div class="pets-fade"></div>
    <div class="pets-row">
      <!-- 1. 柴犬 -->
      <svg class="pet pet-1" viewBox="0 0 96 76">
        <defs>
          <radialGradient id="shibaFur" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#f6ba6f" />
            <stop offset="100%" stop-color="#d48436" />
          </radialGradient>
        </defs>
        <path d="M18 32 L12 8 L36 22 Z" fill="#d48436" />
        <path d="M19 28 L16 14 L30 23 Z" fill="#ffe1c4" />
        <path d="M78 32 L84 8 L60 22 Z" fill="#d48436" />
        <path d="M77 28 L80 14 L66 23 Z" fill="#ffe1c4" />
        <ellipse cx="48" cy="48" rx="34" ry="27" fill="url(#shibaFur)" />
        <path d="M22 52 Q48 38 74 52 Q74 74 48 74 Q22 74 22 52 Z" fill="#fff5e6" />
        <circle cx="35" cy="42" r="4.2" fill="#2b1e16" />
        <circle cx="33.5" cy="40.5" r="1.4" fill="#fff" />
        <circle cx="61" cy="42" r="4.2" fill="#2b1e16" />
        <circle cx="59.5" cy="40.5" r="1.4" fill="#fff" />
        <ellipse cx="26" cy="51" rx="5.5" ry="3.2" fill="#f99" opacity="0.45" />
        <ellipse cx="70" cy="51" rx="5.5" ry="3.2" fill="#f99" opacity="0.45" />
        <ellipse cx="48" cy="50" rx="5" ry="3.5" fill="#2b1e16" />
        <path d="M43 57 Q48 62 53 57" fill="none" stroke="#2b1e16" stroke-width="2.2" stroke-linecap="round" />
      </svg>

      <!-- 2. 橘猫 -->
      <svg class="pet pet-2" viewBox="0 0 96 76">
        <defs>
          <radialGradient id="catFur" cx="48%" cy="32%" r="72%">
            <stop offset="0%" stop-color="#ffd08a" />
            <stop offset="100%" stop-color="#ea8c3f" />
          </radialGradient>
        </defs>
        <path d="M20 34 L16 10 L38 22 Z" fill="#ea8c3f" />
        <path d="M22 29 L20 16 L32 23 Z" fill="#ffb8b8" />
        <path d="M76 34 L80 10 L58 22 Z" fill="#ea8c3f" />
        <path d="M74 29 L76 16 L64 23 Z" fill="#ffb8b8" />
        <ellipse cx="48" cy="49" rx="33" ry="26" fill="url(#catFur)" />
        <path d="M40 24 L44 33 M48 22 L48 33 M56 24 L52 33" stroke="#c86820" stroke-width="3" stroke-linecap="round" />
        <circle cx="35" cy="45" r="4.5" fill="#261c17" />
        <circle cx="33.4" cy="43.4" r="1.5" fill="#fff" />
        <circle cx="61" cy="45" r="4.5" fill="#261c17" />
        <circle cx="59.4" cy="43.4" r="1.5" fill="#fff" />
        <path d="M44 51 L52 51 L48 56 Z" fill="#e86f7c" />
        <path d="M48 56 Q44 61 40 58 M48 56 Q52 61 56 58" fill="none" stroke="#261c17" stroke-width="2" stroke-linecap="round" />
        <path d="M16 50 L28 52 M15 57 L28 56 M80 50 L68 52 M81 57 L68 56" stroke="#8c4b1e" stroke-width="1.6" stroke-linecap="round" opacity="0.6" />
      </svg>

      <!-- 3. 垂耳白兔 -->
      <svg class="pet pet-3" viewBox="0 0 96 76">
        <defs>
          <radialGradient id="bunnyFur" cx="48%" cy="35%" r="70%">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="100%" stop-color="#e5e9f2" />
          </radialGradient>
        </defs>
        <ellipse cx="26" cy="24" rx="10" ry="20" transform="rotate(-12 26 24)" fill="#f0f2f8" stroke="#d9dfec" stroke-width="1.2" />
        <ellipse cx="26" cy="25" rx="5.5" ry="13" transform="rotate(-12 26 25)" fill="#fbcfe8" />
        <ellipse cx="70" cy="24" rx="10" ry="20" transform="rotate(12 70 24)" fill="#f0f2f8" stroke="#d9dfec" stroke-width="1.2" />
        <ellipse cx="70" cy="25" rx="5.5" ry="13" transform="rotate(12 70 25)" fill="#fbcfe8" />
        <ellipse cx="48" cy="50" rx="32" ry="25" fill="url(#bunnyFur)" stroke="#dde2ee" stroke-width="1.2" />
        <circle cx="36" cy="46" r="4" fill="#3b2f35" />
        <circle cx="34.6" cy="44.6" r="1.4" fill="#fff" />
        <circle cx="60" cy="46" r="4" fill="#3b2f35" />
        <circle cx="58.6" cy="44.6" r="1.4" fill="#fff" />
        <ellipse cx="27" cy="53" rx="6" ry="3.2" fill="#f9a8d4" opacity="0.55" />
        <ellipse cx="69" cy="53" rx="6" ry="3.2" fill="#f9a8d4" opacity="0.55" />
        <circle cx="48" cy="52" r="3" fill="#f472b6" />
        <path d="M44 58 Q48 61 52 58" fill="none" stroke="#3b2f35" stroke-width="2" stroke-linecap="round" />
      </svg>

      <!-- 4. 国宝熊猫 -->
      <svg class="pet pet-4" viewBox="0 0 96 76">
        <circle cx="24" cy="24" r="11" fill="#1f2937" />
        <circle cx="72" cy="24" r="11" fill="#1f2937" />
        <ellipse cx="48" cy="48" rx="34" ry="27" fill="#ffffff" stroke="#e2e8f0" stroke-width="1.2" />
        <ellipse cx="33" cy="46" rx="10" ry="8.5" transform="rotate(-14 33 46)" fill="#1f2937" />
        <ellipse cx="63" cy="46" rx="10" ry="8.5" transform="rotate(14 63 46)" fill="#1f2937" />
        <circle cx="34" cy="45" r="3.4" fill="#ffffff" />
        <circle cx="34.8" cy="44.5" r="1.8" fill="#0f172a" />
        <circle cx="62" cy="45" r="3.4" fill="#ffffff" />
        <circle cx="61.2" cy="44.5" r="1.8" fill="#0f172a" />
        <ellipse cx="48" cy="53" rx="4.8" ry="3.3" fill="#1f2937" />
        <path d="M43 59 Q48 63 53 59" fill="none" stroke="#1f2937" stroke-width="2" stroke-linecap="round" />
        <ellipse cx="22" cy="55" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.45" />
        <ellipse cx="74" cy="55" rx="4.5" ry="2.6" fill="#fda4af" opacity="0.45" />
      </svg>

      <!-- 5. 小狐狸 -->
      <svg class="pet pet-5" viewBox="0 0 96 76">
        <defs>
          <radialGradient id="foxFur" cx="48%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#fb923c" />
            <stop offset="100%" stop-color="#c2410c" />
          </radialGradient>
        </defs>
        <path d="M16 34 L10 6 L38 22 Z" fill="#c2410c" />
        <path d="M18 28 L15 13 L31 23 Z" fill="#fef3c7" />
        <path d="M80 34 L86 6 L58 22 Z" fill="#c2410c" />
        <path d="M78 28 L81 13 L65 23 Z" fill="#fef3c7" />
        <ellipse cx="48" cy="49" rx="33" ry="26" fill="url(#foxFur)" />
        <path d="M16 54 Q34 40 48 54 Q62 40 80 54 Q74 74 48 74 Q22 74 16 54 Z" fill="#fffbeb" />
        <circle cx="35" cy="45" r="4" fill="#1c1917" />
        <circle cx="33.6" cy="43.6" r="1.4" fill="#fff" />
        <circle cx="61" cy="45" r="4" fill="#1c1917" />
        <circle cx="59.6" cy="43.6" r="1.4" fill="#fff" />
        <ellipse cx="48" cy="54" rx="4.8" ry="3.2" fill="#1c1917" />
        <path d="M44 60 Q48 63 52 60" fill="none" stroke="#1c1917" stroke-width="2" stroke-linecap="round" />
      </svg>

      <!-- 6. 小企鹅 -->
      <svg class="pet pet-6" viewBox="0 0 96 76">
        <defs>
          <radialGradient id="pengBody" cx="48%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#334155" />
            <stop offset="100%" stop-color="#0f172a" />
          </radialGradient>
        </defs>
        <ellipse cx="48" cy="50" rx="31" ry="27" fill="url(#pengBody)" />
        <ellipse cx="48" cy="55" rx="23" ry="20" fill="#f8fafc" />
        <circle cx="35" cy="44" r="4.2" fill="#0f172a" />
        <circle cx="33.6" cy="42.6" r="1.5" fill="#fff" />
        <circle cx="61" cy="44" r="4.2" fill="#0f172a" />
        <circle cx="59.6" cy="42.6" r="1.5" fill="#fff" />
        <ellipse cx="26" cy="52" rx="5" ry="2.8" fill="#fca5a5" opacity="0.55" />
        <ellipse cx="70" cy="52" rx="5" ry="2.8" fill="#fca5a5" opacity="0.55" />
        <path d="M40 50 Q48 44 56 50 L48 59 Z" fill="#f59e0b" />
      </svg>

      <!-- 7. 小考拉 -->
      <svg class="pet pet-7" viewBox="0 0 96 76">
        <circle cx="20" cy="36" r="14" fill="#94a3b8" />
        <circle cx="20" cy="36" r="7.5" fill="#e2e8f0" />
        <circle cx="76" cy="36" r="14" fill="#94a3b8" />
        <circle cx="76" cy="36" r="7.5" fill="#e2e8f0" />
        <ellipse cx="48" cy="49" rx="31" ry="26" fill="#94a3b8" />
        <circle cx="34" cy="44" r="4" fill="#1e293b" />
        <circle cx="32.6" cy="42.6" r="1.4" fill="#fff" />
        <circle cx="62" cy="44" r="4" fill="#1e293b" />
        <circle cx="60.6" cy="42.6" r="1.4" fill="#fff" />
        <ellipse cx="48" cy="51" rx="7.5" ry="9" fill="#334155" />
        <ellipse cx="45.5" cy="47.5" rx="2.4" ry="1.4" fill="#64748b" />
      </svg>

      <!-- 8. 小青蛙 -->
      <svg class="pet pet-8" viewBox="0 0 96 76">
        <defs>
          <radialGradient id="frogFur" cx="48%" cy="32%" r="72%">
            <stop offset="0%" stop-color="#86efac" />
            <stop offset="100%" stop-color="#22c55e" />
          </radialGradient>
        </defs>
        <circle cx="30" cy="27" r="11.5" fill="#22c55e" />
        <circle cx="66" cy="27" r="11.5" fill="#22c55e" />
        <ellipse cx="48" cy="50" rx="34" ry="24" fill="url(#frogFur)" />
        <circle cx="30" cy="27" r="6" fill="#ffffff" />
        <circle cx="30.5" cy="27" r="3.4" fill="#0f172a" />
        <circle cx="29.4" cy="25.6" r="1.2" fill="#fff" />
        <circle cx="66" cy="27" r="6" fill="#ffffff" />
        <circle cx="65.5" cy="27" r="3.4" fill="#0f172a" />
        <circle cx="64.4" cy="25.6" r="1.2" fill="#fff" />
        <ellipse cx="26" cy="49" rx="6" ry="3.2" fill="#f9a8d4" opacity="0.6" />
        <ellipse cx="70" cy="49" rx="6" ry="3.2" fill="#f9a8d4" opacity="0.6" />
        <path d="M36 53 Q48 62 60 53" fill="none" stroke="#14532d" stroke-width="2.4" stroke-linecap="round" />
      </svg>
    </div>
  </div>
</template>

<script setup>
import { useSitePrefs } from '../composables/useSitePrefs.js'
const { showPets } = useSitePrefs()
</script>

<style scoped>
.footer-pets-wrap {
  position: sticky;
  bottom: 0;
  z-index: 25;
  pointer-events: none;
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  margin-bottom: -14px;
  overflow: hidden;
  padding-top: 12px;
}

.pets-fade {
  position: absolute;
  inset: auto 0 0 0;
  height: 28px;
  background: linear-gradient(180deg, transparent 0%, var(--body-base-2) 100%);
  z-index: 2;
}

.pets-row {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  gap: clamp(0px, 0.4vw, 6px);
  max-width: 780px;
  width: 100%;
  padding: 0 1rem;
}

.pet {
  width: clamp(52px, 8.2vw, 80px);
  height: auto;
  flex-shrink: 0;
  transform: translateY(10px);
  filter: drop-shadow(0 -4px 10px rgba(15, 23, 42, 0.14));
  transition: transform 0.28s cubic-bezier(0.34, 1.56, 0.64, 1);
  pointer-events: auto;
  cursor: pointer;
}

.pet:hover {
  transform: translateY(-4px) scale(1.08);
}

.pet-2, .pet-5, .pet-7 {
  transform: translateY(12px);
}

.pet-3, .pet-4 {
  transform: translateY(8px);
}

@media (max-width: 760px) {
  .footer-pets-wrap {
    margin-bottom: 0;
    padding-bottom: calc(3.8rem + env(safe-area-inset-bottom, 0px));
  }
  .pet-6, .pet-7, .pet-8 {
    display: none;
  }
  .pets-fade {
    display: none;
  }
}
</style>
