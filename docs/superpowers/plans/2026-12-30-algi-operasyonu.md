# Algı Operasyonu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Tek telefonla oynanan Algı Operasyonu oyununu içeren, telefon ve PC uyumlu site.

**Architecture:** Sunucusuz React uygulaması. Kurallar saf bir reducer'da (`src/game/`), arayüz yalnızca
durumu çizer; her durum değişikliği localStorage'a yazılır.

**Tech Stack:** Vite, React, TypeScript, Vitest, @fontsource (big-shoulders-display, ibm-plex-sans). Router ve UI kütüphanesi yok.

**Spec:** `docs/superpowers/specs/2026-12-30-parti-oyunlari-design.md`

## Global Constraints
- Arayüz metinleri Türkçe. En az 3 oyuncu; kategorili modda en az 2 kategori açık.
- Varsayılan: kategorisiz, el kaldırma, "Çok kolay!" açık, yetişkin kategorisi dışındakiler açık.
- Renk, font ve yasaklar spec'teki "Görsel yön" bölümünden aynen alınır.
- Dokunma alanı >= 44px; 375px genişlikte yatay kaydırma yok; emoji ikon yok.

## Review Focus
1. Gizli oy ortasında yenileme: "Sıra sende" ekranına döner, verilmiş oy görünmez (Task 1, 3).
2. Bozuk veya eski sürüm kayıt: çökmeden boş kuruluma döner (Task 2).
3. Tur ortasında İddiacı veya Sanık çıkarılır: yeni tur çekilir (Task 1).
4. "ali" ile "ALİ" aynı isim sayılır, boş isim eklenmez (Task 1).
5. Oy düğmesine çift dokunma: tek oy sayılır (Task 1).

---

### Task 1: Proje iskeleti ve oyun kuralları
**Files:** Create: `package.json`, `index.html`, `src/game/{types,rules,reducer,categories}.ts`; Test: `src/game/reducer.test.ts`

**Interfaces (Produces):**
```ts
type Vote = 'yes' | 'no'; type Outcome = 'defendant' | 'claimant' | 'none'
type Player = { id: string; name: string }
type Settings = { categoryMode: boolean; categories: CategoryId[]; voteMethod: 'hands' | 'secret'; tooEasyRule: boolean }
type Round = { claimantId: string; defendantId: string; category: CategoryId | null; claimNo: number; votes: Record<string, Vote>; outcome: Outcome | null }
type GameState = { version: 1; phase: 'setup'|'claim'|'vote'|'handoff'|'ballot'|'result'; players: Player[]; settings: Settings; round: Round | null; roundNo: number }
initialState(): GameState
reducer(state: GameState, action: Action, rng?: () => number): GameState
// Action.type: addPlayer{name} | removePlayer{id} | updateSettings{patch} | start | tooEasy | toVote |
//   setVoteMethod{method} | handsResult{outcome} | openBallot | castVote{voterId, vote} | nextRound | endGame
voters(state): Player[]            // İddiacı ve Sanık hariç
tally(votes: Record<string,Vote>): Outcome   // yes>no 'defendant', no>yes 'claimant', eşit 'none'
```
`CategoryId` ve Türkçe adları `categories.ts` içinde, spec'teki 11 kategori.

- [ ] Vite + React + TS + Vitest kur, `git init`
- [ ] Testleri yaz: aynı (iddiacı, sanık) sırası üst üste gelmez (1000 tur; ters rol serbest); İddiacı != Sanık;
      kategori öncekinden farklı ve açık listeden; `tooEasy` ikiliyi ve kategoriyi korur, `claimNo` +1;
      `tally` üç sonuç; 3'ten az oyuncu veya kategorili modda 2'den az kategoriyle `start` durumu değiştirmez;
      "ali"/"ALİ" ve boş isim eklenmez (`toLocaleUpperCase('tr')`); rolü olan oyuncu çıkarılınca yeni tur;
      oyuncu 3'ün altına inerse `setup`; aynı seçmenin ikinci `castVote`'u yok sayılır;
      `setVoteMethod` toplanmış oyları siler; `ballot` fazı yalnızca `openBallot` ile açılır
- [ ] `npx vitest run` başarısız olsun, sonra reducer'ı yaz, testler geçsin
- [ ] Commit: "oyun kuralları"

### Task 2: Kayıt
**Files:** Create: `src/game/storage.ts`; Test: `src/game/storage.test.ts`
**Interfaces (Produces):** `load(): GameState`, `save(state: GameState): void` (anahtar `parti.algi.v1`)

- [ ] Testler: kaydet-yükle aynı durumu verir; `'{bozuk'` ve `version: 0` için `initialState()`;
      `ballot` fazında kaydedilen oyun `handoff` olarak yüklenir
- [ ] Başarısız gör, yaz, geçir
- [ ] Commit: "yenilemeye dayanıklı kayıt"

### Task 3: Ekranlar ve görsel tasarım
**Files:** Create: `src/main.tsx`, `src/App.tsx`, `src/styles.css`, `src/screens/{Home,Setup,Claim,VoteHands,VoteSecret,Result}.tsx`
**Interfaces (Consumes):** Task 1 reducer, Task 2 `load`/`save`

- [ ] `App`: hash ile `#/` (ana sayfa) ve `#/algi` (oyun); her durum değişiminde `save`
- [ ] Ana sayfa: "Tek Telefon" altında Algı Operasyonu; "Çok Telefon: yakında"
- [ ] Kurulum, iddia ("Çok kolay!", "Oylamaya geç"), oylama (şekil değiştirme düğmesi), sonuç, sonraki tur
- [ ] Oyun içi menü: oyuncu ekle/çıkar, oyunu bitir (onay sorar)
- [ ] `npm run build` hatasız; commit: "ekranlar"

### Task 4: Tarayıcıda doğrulama
- [ ] 375, 768 ve 1440 genişlikte her ekran: taşma yok, ekran görüntüsü al
- [ ] Baştan sona iki tur: biri el kaldırma, biri gizli oy; gizli oy ortasında yenile
- [ ] Spec'teki yasak listesine ve kontrast kuralına göre gözden geçir, düzelt, commit
