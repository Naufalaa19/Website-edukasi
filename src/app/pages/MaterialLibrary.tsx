import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, ChevronRight, Share2 } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { materialGroups, materialReferences, materials, type MaterialBlock } from '../data/validatedMaterials';
import { materialMedia, type MediaImage } from '../data/materialMedia';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabaseClient';

type Item = (typeof materials)[number];

function MaterialCard({ material }: { material: Item }) {
  return (
    <Link
      id={`topik-${material.id}`}
      to={`/materi/${material.id}`}
      className="group block h-full scroll-mt-24 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl target:border-teal-400 target:ring-2 target:ring-teal-200"
    >
      <div className="relative aspect-video overflow-hidden bg-teal-50">
        <img src={material.image} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        <span className="absolute left-3 top-3 rounded-full bg-teal-500 px-3 py-1 text-xs font-medium text-white">{material.category}</span>
      </div>
      <div className="p-5">
        <h3 className="mb-4 line-clamp-2 text-gray-900 transition-colors group-hover:text-teal-600" style={{ fontSize: '0.95rem', fontWeight: 600, lineHeight: 1.4 }}>
          {material.title}
        </h3>
        <div className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-50 py-2.5 text-sm font-medium text-teal-700 transition-all duration-300 group-hover:bg-teal-600 group-hover:text-white">
          Baca Materi →
        </div>
      </div>
    </Link>
  );
}

export function MaterialCatalog({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? 'h2' : 'h1';
  return (
    <section id="materi" className="scroll-mt-16 bg-gray-50 px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-1.5 text-sm font-medium text-teal-700">
            <BookOpen size={15} /> Materi Edukasi
          </div>
          <Heading className="mb-4 text-gray-900" style={{ fontSize: '2.25rem', fontWeight: 700 }}>Kesehatan Gigi dan Mulut</Heading>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">Materi untuk orang tua, disusun sesuai dokumen Uji Kelayakan Materi.</p>
        </div>

        {preview ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {materials.slice(0, 6).map((m) => <MaterialCard key={m.id} material={m} />)}
          </div>
        ) : (
          <div className="space-y-14">
            {materialGroups.map((group, index) => (
              <div key={group.title} id={`kelompok-${index + 1}`} className="scroll-mt-24">
                <div className="mb-6 flex items-center gap-3">
                  <span className="h-8 w-1.5 rounded-full bg-teal-500" />
                  <h2 className="text-gray-900" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{group.title}</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {materials.filter((m) => m.category === group.title).map((m) => <MaterialCard key={m.id} material={m} />)}
                </div>
              </div>
            ))}
          </div>
        )}

        {preview ? (
          <div className="mt-10 text-center">
            <Link to="/materi" className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-teal-700">
              Lihat Semua Materi <ArrowRight size={16} />
            </Link>
          </div>
        ) : (
          <details className="mt-14 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <summary className="flex cursor-pointer items-center gap-2 text-sm font-semibold text-gray-700"><BookOpen size={16} className="text-teal-600" /> Daftar Pustaka</summary>
            <ol className="mt-4 list-decimal space-y-2 break-words pl-5 text-xs leading-relaxed text-gray-500">
              {materialReferences.map((reference) => <li key={reference}>{reference}</li>)}
            </ol>
          </details>
        )}
      </div>
    </section>
  );
}

function MaterialContent({ block }: { block: MaterialBlock }) {
  switch (block.type) {
    case 'paragraph':
      return <p className="mb-4 leading-relaxed text-gray-600">{block.text}</p>;
    case 'heading':
      return <h2 className="mb-3 mt-8 text-gray-900" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{block.text}</h2>;
    case 'list':
      return (
        <ul className="mb-5 space-y-2.5">
          {block.items.map((item) => (
            <li key={item} className="flex items-start gap-3 text-gray-600">
              <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-teal-500" />
              <span className="text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ul>
      );
    case 'steps':
      return (
        <ol className="mb-5 space-y-3">
          {block.items.map((item, i) => (
            <li key={item} className="flex items-start gap-3 text-gray-600">
              <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-teal-100 text-xs font-semibold text-teal-700">{i + 1}</span>
              <span className="text-sm leading-relaxed">{item}</span>
            </li>
          ))}
        </ol>
      );
    case 'table':
      return (
        <div tabIndex={0} role="region" aria-label={block.headers[0]} className="my-5 overflow-x-auto rounded-2xl border border-gray-100">
          <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
            <thead className="bg-teal-600 text-white">
              <tr>{block.headers.map((label, i) => <th key={i} scope="col" className="p-3 font-semibold">{label}</th>)}</tr>
            </thead>
            <tbody>
              {block.rows.map(([label, ...cells], i) => (
                <tr key={label} className={`align-top ${i % 2 === 0 ? 'bg-teal-50/50' : 'bg-white'}`}>
                  <th scope="row" className="p-3 font-semibold text-teal-800">{label}</th>
                  {cells.map((cell, j) => <td key={j} className="p-3 leading-relaxed text-gray-600">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

function Photo({ image, priority = false }: { image: MediaImage; priority?: boolean }) {
  return (
    <figure className="my-6">
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
        <img src={image.src} alt={image.alt} loading={priority ? 'eager' : 'lazy'} className="mx-auto max-h-[28rem] w-full bg-gray-100 object-contain" />
      </div>
      <figcaption className="mt-2 px-2 text-center text-xs leading-relaxed text-gray-500">
        <span className="italic">{image.caption}</span>
        <span className="block text-[11px] text-gray-400">
          Foto: {image.by ? `${image.by} · ` : ''}<a href={image.url} target="_blank" rel="noreferrer noopener" className="underline hover:text-teal-600">Wikimedia Commons</a> · {image.license}
        </span>
      </figcaption>
    </figure>
  );
}

function PhotoGroup({ images }: { images: MediaImage[] }) {
  if (images.length === 1) return <Photo image={images[0]} />;
  return (
    <div className="my-6 grid items-start gap-4 sm:grid-cols-2">
      {images.map((image) => (
        <figure key={image.src}>
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm">
            <img src={image.src} alt={image.alt} loading="lazy" className="mx-auto max-h-72 w-full bg-gray-100 object-contain" />
          </div>
          <figcaption className="mt-2 px-1 text-xs leading-relaxed text-gray-500">
            <span className="italic">{image.caption}</span>
            <span className="block text-[11px] text-gray-400">
              Foto: {image.by ? `${image.by} · ` : ''}<a href={image.url} target="_blank" rel="noreferrer noopener" className="underline hover:text-teal-600">Wikimedia Commons</a> · {image.license}
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

function VideoCard({ video }: { video: { id: string; title: string; channel: string } }) {
  return (
    <div className="my-8 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-md">
      <div className="relative aspect-video bg-gray-900">
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
          title={video.title}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
      <div className="bg-gray-50 p-4">
        <p className="mb-1 text-sm font-semibold text-gray-800">{video.title}</p>
        <p className="text-sm text-gray-500">
          Video edukasi · {video.channel} ·{' '}
          <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noreferrer noopener" className="text-teal-600 underline hover:text-teal-700">Tonton di YouTube</a>
        </p>
      </div>
    </div>
  );
}

// Sisipkan foto tambahan setelah paragraf materi; sisanya dikelompokkan setelah paragraf terakhir.
function ArticleBody({ material }: { material: Item }) {
  const media = materialMedia[material.id];
  const extras = media?.extras ?? [];
  const slots = material.content.flatMap((block, i) => (block.type === 'paragraph' ? [i] : []));
  const after = new Map<number, MediaImage[]>();
  extras.forEach((image, n) => {
    const at = slots.length ? slots[Math.floor((n * slots.length) / extras.length)] : material.content.length - 1;
    after.set(at, [...(after.get(at) ?? []), image]);
  });
  return (
    <div>
      {material.content.map((block, i) => (
        <div key={`${material.id}-${i}`}>
          <MaterialContent block={block} />
          {after.has(i) && <PhotoGroup images={after.get(i)!} />}
        </div>
      ))}
      {media && <VideoCard video={media.video} />}
    </div>
  );
}

export function MaterialLibrary() {
  return <div className="min-h-screen bg-white"><Header /><main className="pt-16"><MaterialCatalog /></main><Footer /></div>;
}

function ReadingConfirmation({ id }: { id: string }) {
  const { user, isAdmin } = useAuth();
  const uid = user?.id === 'preview-tamu' ? undefined : user?.id; // tamu pratinjau tidak punya akun
  const [status, setStatus] = useState<'checking' | 'unread' | 'saving' | 'read' | 'error'>('checking');

  useEffect(() => {
    if (!uid || isAdmin) return;
    let active = true;
    void (async () => {
      const { data, error } = await supabase.from('material_reads').select('material_id')
        .eq('user_id', uid).eq('material_id', id).maybeSingle();
      if (active) setStatus(error ? 'error' : data ? 'read' : 'unread');
    })();
    return () => { active = false; };
  }, [id, uid, isAdmin]);

  if (!uid || isAdmin) return null;

  async function confirm() {
    setStatus('saving');
    const { error } = await supabase.from('material_reads')
      .upsert({ material_id: id }, { onConflict: 'user_id,material_id', ignoreDuplicates: true });
    setStatus(error ? 'error' : 'read');
  }

  return (
    <div className="mt-8 rounded-2xl border border-teal-100 bg-teal-50 p-5">
      <p className="mb-3 text-sm text-teal-800">Konfirmasi setelah selesai membaca. Status ini tercatat di akun Anda dan dapat dilihat peneliti.</p>
      <button type="button" disabled={status === 'checking' || status === 'saving' || status === 'read'} onClick={confirm}
        className="inline-flex items-center gap-2 rounded-full bg-teal-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-700 disabled:opacity-70">
        <Check size={16} /> {status === 'read' ? 'Sudah dibaca' : status === 'saving' ? 'Menyimpan…' : 'Tandai sudah dibaca'}
      </button>
      {status === 'error' && <p role="alert" className="mt-2 text-sm text-red-700">Status belum dapat dipastikan. Periksa koneksi lalu coba lagi.</p>}
    </div>
  );
}

export function MaterialDetail() {
  const { id } = useParams();
  const material = materials.find((item) => item.id === id);
  const [shareStatus, setShareStatus] = useState<{ id: string; message: string }>();
  const related = materials.filter((item) => item.id !== id && item.category === material?.category);
  const returnTo = material ? `/materi#topik-${material.id}` : '/materi';

  if (id === 'karang-gigi' || id === 'scaling-gigi') return <Navigate to="/materi/perawatan-gusi" replace />;

  async function share() {
    if (!material) return;
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: material.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setShareStatus({ id: material.id, message: 'Tautan berhasil disalin.' });
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) {
        setShareStatus({ id: material.id, message: 'Tidak dapat membagikan tautan. Salin alamat dari bilah browser.' });
      }
    }
  }

  if (!material) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="flex min-h-[70vh] items-center justify-center px-4 pt-16 text-center">
          <div>
            <div className="mb-4 text-6xl">🦷</div>
            <h1 className="mb-2 text-gray-800" style={{ fontSize: '1.5rem', fontWeight: 700 }}>Materi Tidak Ditemukan</h1>
            <p className="mb-6 text-gray-500">Pilih topik yang tercantum di daftar materi terbaru.</p>
            <Link to="/materi" className="rounded-full bg-teal-600 px-6 py-3 text-white transition-colors hover:bg-teal-700">Ke Daftar Materi</Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-teal-700 to-cyan-800 pt-16">
        <div className="absolute right-0 top-0 h-72 w-72 -translate-y-1/2 translate-x-1/2 rounded-full bg-white/5" />
        <div className="absolute bottom-0 left-0 h-80 w-80 -translate-x-1/2 translate-y-1/2 rounded-full bg-white/5" />
        <div className="relative mx-auto max-w-4xl px-6 py-12 md:py-16">
          <span className="mb-3 inline-block rounded-full bg-teal-400/90 px-3 py-1 text-xs font-medium text-white">{material.category}</span>
          <h1 className="leading-tight text-white" style={{ fontSize: 'clamp(1.4rem, 3.2vw, 2.2rem)', fontWeight: 700 }}>{material.title}</h1>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="border-b border-gray-100 bg-gray-50">
        <div className="mx-auto flex max-w-4xl items-center gap-2 px-4 py-3 text-sm text-gray-500">
          <Link to="/" className="transition-colors hover:text-teal-600">Beranda</Link>
          <ChevronRight size={14} />
          <Link to="/materi" className="transition-colors hover:text-teal-600">Materi</Link>
          <ChevronRight size={14} />
          <span className="max-w-xs truncate text-teal-600">{material.title}</span>
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-3">
          <article className="min-w-0 lg:col-span-2">
            <Link to={returnTo} className="group mb-6 inline-flex items-center gap-2 text-sm text-teal-600 hover:text-teal-700">
              <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" /> Kembali ke Daftar Materi
            </Link>

            {materialMedia[material.id] && <Photo image={materialMedia[material.id].hero} priority />}

            <ArticleBody material={material} />

            <ReadingConfirmation key={material.id} id={material.id} />

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gray-100 pt-6">
              <div>
                <p className="mb-1 text-sm font-medium text-gray-700">Bagikan materi ini:</p>
                <p className="text-xs text-gray-400">Bantu sebarkan informasi kesehatan gigi</p>
              </div>
              <div className="flex items-center gap-3">
                <button type="button" onClick={share} className="flex items-center gap-2 rounded-full bg-teal-50 px-5 py-2.5 text-sm text-teal-700 transition-colors hover:bg-teal-100">
                  <Share2 size={14} /> Bagikan
                </button>
                {shareStatus?.id === material.id && <span role="status" className="text-sm text-gray-600">{shareStatus.message}</span>}
              </div>
            </div>
          </article>

          <aside className="lg:col-span-1">
            <h3 className="mb-4 text-gray-800" style={{ fontSize: '0.95rem', fontWeight: 600 }}>Materi Lainnya</h3>
            <div className="space-y-4">
              {related.map((item) => (
                <Link key={item.id} to={`/materi/${item.id}`} className="group flex gap-3">
                  <img src={item.image} alt="" className="h-16 w-16 flex-shrink-0 rounded-xl object-cover transition-opacity group-hover:opacity-90" />
                  <div>
                    <span className="text-xs font-medium text-teal-600">{item.category}</span>
                    <p className="mt-0.5 line-clamp-3 text-xs leading-snug text-gray-700 transition-colors group-hover:text-teal-600">{item.title}</p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-6 rounded-2xl bg-teal-600 p-5 text-white">
              <div className="mb-2 text-2xl">🦷</div>
              <p className="mb-1 text-sm font-semibold">Ada pertanyaan tentang gigi Anda?</p>
              <p className="mb-4 text-xs text-teal-100">Diskusikan di papan komentar atau hubungi kami.</p>
              <Link to="/komentar" className="block rounded-xl bg-white py-2 text-center text-xs font-semibold text-teal-700 transition-colors hover:bg-teal-50">
                Buka Papan Komentar
              </Link>
            </div>
          </aside>
        </div>
      </div>

      <Footer />
    </div>
  );
}
