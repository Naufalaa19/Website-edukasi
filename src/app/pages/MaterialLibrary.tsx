import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Share2 } from 'lucide-react';
import { Link, Navigate, useParams } from 'react-router';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';
import { materialGroups, materialReferences, materials, type MaterialBlock } from '../data/validatedMaterials';
import { useAuth } from '../lib/auth';
import { supabase } from '../lib/supabaseClient';

export function MaterialCatalog({ preview = false }: { preview?: boolean }) {
  const Heading = preview ? 'h2' : 'h1';
  return (
    <section id="materi" className="scroll-mt-16 bg-slate-50 px-4 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-teal-700"><BookOpen size={17} /> Materi Edukasi</p>
          <Heading className="mb-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Kesehatan Gigi dan Mulut</Heading>
          <p className="text-slate-600">Materi untuk orang tua, disusun sesuai dokumen Uji Kelayakan Materi.</p>
        </div>
        <div className="space-y-10">
          {materialGroups.map((group, index) => (
            <div key={group.title} id={`kelompok-${index + 1}`} className="scroll-mt-24">
              <h2 className="mb-4 text-xl font-bold text-slate-800">{group.title}</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {(preview ? group.materials.slice(0, 1) : group.materials).map((material) => (
                  <Link
                    id={`topik-${material.id}`}
                    key={material.id}
                    to={`/materi/${material.id}`}
                    className="group flex scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-teal-400 hover:shadow-md target:border-teal-500 target:ring-2 target:ring-teal-200"
                  >
                    <img src={material.image} alt="" loading="lazy" className="aspect-video w-full bg-teal-50 object-contain" />
                    <div className="flex flex-1 items-center justify-between gap-3 p-4 font-semibold text-slate-800 group-hover:text-teal-700">
                      {material.title}<ArrowRight size={16} className="shrink-0 text-teal-700" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        {preview ? (
          <Link to="/materi" className="mt-8 inline-flex items-center gap-2 rounded-full bg-teal-700 px-5 py-3 text-sm font-semibold text-white hover:bg-teal-800">
            Lihat semua materi <ArrowRight size={16} />
          </Link>
        ) : (
          <details className="mt-10 rounded-2xl border border-slate-200 bg-white p-5">
            <summary className="cursor-pointer font-semibold text-teal-800">Daftar Pustaka</summary>
            <ol className="mt-4 list-decimal space-y-2 break-words pl-5 text-sm text-slate-600">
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
      return <p className="leading-relaxed text-slate-700">{block.text}</p>;
    case 'heading':
      return <h2 className="pt-3 text-xl font-bold text-slate-900">{block.text}</h2>;
    case 'list':
    case 'steps': {
      const List = block.type === 'steps' ? 'ol' : 'ul';
      return <List className={`space-y-2 pl-6 leading-relaxed text-slate-700 ${List === 'ol' ? 'list-decimal' : 'list-disc'}`}>
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </List>;
    }
    case 'table':
      return <div tabIndex={0} role="region" aria-label={block.headers[0]} className="overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
          <thead className="bg-teal-50 text-teal-900">
            <tr>{block.headers.map((label, i) => <th key={i} scope="col" className="p-3">{label}</th>)}</tr>
          </thead>
          <tbody>
            {block.rows.map(([label, ...cells]) => <tr key={label} className="border-t border-slate-200 align-top">
              <th scope="row" className="p-3 font-semibold">{label}</th>
              {cells.map((cell, i) => <td key={i} className="p-3 text-slate-700">{cell}</td>)}
            </tr>)}
          </tbody>
        </table>
      </div>;
  }
}

export function MaterialLibrary() {
  return <><Header /><main className="pt-16"><MaterialCatalog /></main><Footer /></>;
}

function ReadingConfirmation({ id }: { id: string }) {
  const { user, isAdmin } = useAuth();
  const uid = user?.id;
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
    <div className="mt-8 rounded-xl border border-teal-100 bg-teal-50 p-4">
      <p className="mb-3 text-sm text-teal-900">Konfirmasi setelah selesai membaca. Status ini tercatat di akun Anda dan dapat dilihat peneliti.</p>
      <button type="button" disabled={status === 'checking' || status === 'saving' || status === 'read'} onClick={confirm}
        className="inline-flex items-center gap-2 rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800 disabled:opacity-70">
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

  return (
    <>
      <Header />
      <main className="mx-auto min-h-screen max-w-6xl px-4 pb-16 pt-24 sm:px-8">
        <Link to={returnTo} className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:underline">
          <ArrowLeft size={16} /> Kembali ke Daftar Materi
        </Link>
        {material ? (
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_16rem]">
            <article className="min-w-0">
              <p className="mb-2 text-sm font-semibold text-teal-700">{material.category}</p>
              <h1 className="mb-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{material.title}</h1>
              <figure className="mb-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                <img src={material.image} alt={material.imageAlt} className="aspect-video w-full object-contain" />
                <figcaption className="border-t border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">{material.imageAlt}</figcaption>
              </figure>
              <div className="space-y-5">
                {material.content.map((block, i) => <MaterialContent key={`${material.id}-${i}`} block={block} />)}
              </div>
              <ReadingConfirmation key={material.id} id={material.id} />
              <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5">
                <button type="button" onClick={share} className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-100"><Share2 size={15} /> Bagikan</button>
                {shareStatus?.id === material.id && <span role="status" className="text-sm text-slate-600">{shareStatus.message}</span>}
              </div>
            </article>
            <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
              <h2 className="mb-3 font-bold text-slate-900">Pilih materi lain</h2>
              <div className="space-y-3">
                {related.map((item) => <Link key={item.id} to={`/materi/${item.id}`} className="block text-sm text-slate-700 hover:text-teal-700 hover:underline">{item.title}</Link>)}
                <Link to={returnTo} className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700">Semua materi <ArrowRight size={15} /></Link>
              </div>
            </aside>
          </div>
        ) : (
          <div className="rounded-2xl bg-slate-50 p-8">
            <h1 className="text-2xl font-bold text-slate-900">Materi tidak lagi tersedia</h1>
            <p className="mt-2 text-slate-600">Pilih topik yang tercantum di daftar materi terbaru.</p>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
