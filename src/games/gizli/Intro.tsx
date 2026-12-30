import { Board, type Tone } from './Board'
import { GREENS, TURNS } from './logic'

const INTRO_PAGES = 4
const SAMPLE = ['Elma', 'Gemi', 'Muz', 'Yılan', 'Kiraz', 'Kale']
const SAMPLE_TONES: Tone[] = ['g', undefined, 'g', 'x', 'g', undefined]

type Props = { page: number; onPage: (page: number) => void; onStart: () => void }

// Oyundan önce dört kısa sayfa: amaç, anahtar, örnek tur, ipucu kuralları.
export function Intro({ page, onPage, onStart }: Props) {
  const last = page === INTRO_PAGES - 1
  return (
    <section>
      <p className="category">Nasıl oynanır · {page + 1}/{INTRO_PAGES}</p>

      {page === 0 && (
        <>
          <h1>Gizli Kelimeler</h1>
          <p className="lead">İkiniz aynı takımsınız. Birlikte kazanır, birlikte kaybedersiniz.</p>
          <p>Ekrana 25 kelime gelir. Birbirinize ipucu vererek içlerindeki {GREENS} hedefi bulmaya çalışırsınız.</p>
          <ul className="facts">
            <li><strong>25</strong> kelime</li>
            <li><strong>{GREENS}</strong> hedef</li>
            <li><strong>{TURNS}</strong> tur</li>
          </ul>
        </>
      )}

      {page === 1 && (
        <>
          <h1>Gizli anahtar</h1>
          <p>Sıra sana gelince, yalnızca senin gördüğün bir anahtar açılır. Kartlar üç türlüdür:</p>
          <ul className="legend">
            <li><Board words={['Muz']} tone={() => 'g'} /><span><strong>Yeşil (9).</strong> Arkadaşının bulmasını istediklerin.</span></li>
            <li><Board words={['Yılan']} tone={() => 'x'} /><span><strong>Siyah (3).</strong> Arkadaşın dokunursa oyun biter.</span></li>
            <li><Board words={['Gemi']} tone={() => undefined} /><span><strong>Boş (13).</strong> Dokunursa tur biter.</span></li>
          </ul>
          <p>Arkadaşının anahtarı seninkinden farklıdır. Sende boş olan onda yeşil, sende yeşil olan onda siyah olabilir.</p>
        </>
      )}

      {page === 2 && (
        <>
          <h1>Örnek tur</h1>
          <p>Anahtarın şöyle olsun:</p>
          <Board words={SAMPLE} tone={pos => SAMPLE_TONES[pos]} />
          <ol className="steps">
            <li>İpucunu söyle: <strong>“Meyve, 3”</strong>. Tek kelime ve kaç kartı kastettiğin.</li>
            <li>Anahtarı gizle, telefonu ver.</li>
            <li>Arkadaşın bir karta dokunup açar. Yeşilse devam edebilir ya da turu bitirir.</li>
            <li>İpucu sırası ona geçer.</li>
          </ol>
        </>
      )}

      {page === 3 && (
        <>
          <h1>İpucu kuralları</h1>
          <ul className="steps">
            <li>Tek kelime ve bir sayı. Cümle kurma.</li>
            <li>Tahtadaki bir kelimeyi ya da onun bir parçasını söyleme.</li>
            <li>Kaş göz, parmak, vurgu yok. Arkadaşın düşünürken yorum yapma.</li>
            <li>Sayı bir sınır değildir: arkadaşın eski ipuçlarından kalanları da açabilir.</li>
          </ul>
          <p className="lead">{GREENS} yeşili {TURNS} turda bulursanız kazanırsınız. Siyah karta dokunursanız anında kaybedersiniz.</p>
        </>
      )}

      <button className="button primary" onClick={() => (last ? onStart() : onPage(page + 1))}>
        {last ? 'Oyuna başla' : 'İleri'}
      </button>
      <div className="intro-nav">
        {page > 0 && <button className="button ghost" onClick={() => onPage(page - 1)}>Geri</button>}
        {!last && <button className="button ghost" onClick={onStart}>Anlatımı geç</button>}
      </div>
    </section>
  )
}
