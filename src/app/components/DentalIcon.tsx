// File names follow the material IDs, so the illustrations also work in related lists.
const tones: Record<string, string> = {
  'karies-gigi': 'peach', gingivitis: 'rose', periodontitis: 'lilac', sariawan: 'rose',
  'bau-mulut': 'leaf', 'gigi-sensitif': 'sky', 'teknik-sikat-gigi': 'mint',
  'nutrisi-gigi': 'leaf', 'fluorida-topikal': 'sky', 'fissure-sealant': 'lilac',
  'periksa-dokter-gigi': 'mint', 'perawatan-karies': 'sky', 'perawatan-gusi': 'rose',
  'perawatan-sariawan': 'peach', 'perawatan-halitosis': 'mint',
  'perawatan-gigi-sensitif': 'sky', 'tumbuh-gigi-anak': 'mint',
  proteksi: 'mint', radang: 'peach', medis: 'sky', bersih: 'lilac',
  air: 'sky', sayur: 'leaf', jantung: 'rose', deteksi: 'mint',
};

export const dentalTone = (topic: string) => tones[topic];

export function DentalIcon({ topic }: { topic: string }) {
  return (
    <span className="dental-icon" aria-hidden="true" data-tone={dentalTone(topic)}>
      <img src={`/img/dental/${topic}.webp`} alt="" width="168" height="168" loading="lazy" />
    </span>
  );
}

export function DentalLogo() {
  return <img className="dental-logo" src="/img/dental/proteksi.webp" alt="" width="44" height="44" />;
}
