import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { Plus, Trash2, Edit2, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AdminDashboard() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Project>>({});
  
  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await fetch('/api/projects');
      const data = await res.json();
      setProjects(data);
    } catch (error) {
      console.error("Gagal memuat proyek", error);
    }
  };

  const handleSave = async (id?: string) => {
    if (!editForm.title || !editForm.description) {
      alert("Judul dan Deskripsi wajib diisi.");
      return;
    }
    const method = id ? 'PUT' : 'POST';
    const url = id ? `/api/projects/${id}` : '/api/projects';
    
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(editForm)
    });
    
    setIsEditing(null);
    setEditForm({});
    fetchProjects();
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Apakah Anda yakin ingin menghapus proyek ini?')) return;
    await fetch(`/api/projects/${id}`, { method: 'DELETE' });
    fetchProjects();
  };

  return (
    <div className="w-full h-full bg-[#0a0f1e] text-slate-200 pt-24 overflow-y-auto">
      <div className="max-w-6xl mx-auto px-6 pb-20">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-200">Dasbor Admin</h1>
            <p className="text-slate-500 mt-1 uppercase tracking-[0.2em] text-xs font-bold">Manage your projects</p>
          </div>
          <button 
            onClick={() => {
              setIsEditing('new');
              setEditForm({ title: '', description: '', imageUrl: '', link: '' });
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-md flex items-center gap-2 transition-all font-medium shadow-sm active:scale-95 text-sm"
          >
            <Plus size={18} />
            <span>Tambah Proyek</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          <AnimatePresence>
            {isEditing === 'new' && (
              <motion.div 
                key="new-project"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-slate-900 border border-white/10 rounded-2xl p-6 shadow-sm flex flex-col gap-4 relative z-10"
              >
                <h3 className="font-semibold text-lg border-b border-white/10 pb-3 mb-2 text-slate-200">Proyek Baru</h3>
                <input 
                  type="text" placeholder="Judul Proyek" 
                  className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-200 placeholder:text-slate-500"
                  value={editForm.title || ''} onChange={e => setEditForm({...editForm, title: e.target.value})}
                />
                <textarea 
                  placeholder="Deskripsi" rows={3}
                  className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm resize-none focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-200 placeholder:text-slate-500"
                  value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})}
                />
                <input 
                  type="text" placeholder="URL Gambar (Unsplash disarankan)" 
                  className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-200 placeholder:text-slate-500"
                  value={editForm.imageUrl || ''} onChange={e => setEditForm({...editForm, imageUrl: e.target.value})}
                />
                <input 
                  type="text" placeholder="Tautan / URL Proyek" 
                  className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-slate-200 placeholder:text-slate-500"
                  value={editForm.link || ''} onChange={e => setEditForm({...editForm, link: e.target.value})}
                />
                <div className="flex gap-3 justify-end mt-4">
                  <button onClick={() => setIsEditing(null)} className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">Batal</button>
                  <button onClick={() => handleSave()} className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 shadow-sm transition-all active:scale-95">Simpan Proyek</button>
                </div>
              </motion.div>
            )}

            {projects.map((project) => (
              <motion.div 
                key={project.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-slate-900 border border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col group relative"
              >
                {isEditing === project.id ? (
                  <div className="p-6 flex flex-col gap-4 h-full">
                    <h3 className="font-semibold text-lg border-b border-white/10 pb-3 mb-2 text-slate-200">Edit Proyek</h3>
                    <input 
                      type="text" placeholder="Judul Proyek"
                      className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-200 placeholder:text-slate-500"
                      value={editForm.title !== undefined ? editForm.title : project.title} 
                      onChange={e => setEditForm({...editForm, title: e.target.value})}
                    />
                    <textarea 
                      placeholder="Deskripsi" rows={3} 
                      className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm resize-none focus:ring-2 focus:ring-indigo-500 outline-none text-slate-200 placeholder:text-slate-500"
                      value={editForm.description !== undefined ? editForm.description : project.description} 
                      onChange={e => setEditForm({...editForm, description: e.target.value})}
                    />
                    <input 
                      type="text" placeholder="URL Gambar"
                      className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-200 placeholder:text-slate-500"
                      value={editForm.imageUrl !== undefined ? editForm.imageUrl : project.imageUrl} 
                      onChange={e => setEditForm({...editForm, imageUrl: e.target.value})}
                    />
                    <input 
                      type="text" placeholder="Tautan / URL Proyek"
                      className="w-full bg-slate-800 border border-white/5 rounded-lg px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-200 placeholder:text-slate-500"
                      value={editForm.link !== undefined ? editForm.link : project.link} 
                      onChange={e => setEditForm({...editForm, link: e.target.value})}
                    />
                    <div className="flex gap-3 justify-end mt-auto pt-4">
                      <button onClick={() => setIsEditing(null)} className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors">Batal</button>
                      <button onClick={() => handleSave(project.id)} className="px-4 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 shadow-sm transition-all active:scale-95">Simpan Perubahan</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="h-52 relative overflow-hidden bg-slate-800 flex items-center justify-center border-b border-white/5">
                      {project.imageUrl ? (
                        <img src={project.imageUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                      ) : (
                        <ImageIcon className="text-slate-600" size={32} />
                      )}
                      
                      {/* Overlay actions */}
                      <div className="absolute top-3 right-3 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button 
                          onClick={() => { setIsEditing(project.id); setEditForm(project); }}
                          className="p-2.5 bg-slate-900/90 backdrop-blur-sm text-slate-300 hover:text-indigo-400 rounded-lg shadow-sm transition-colors border border-white/10 active:scale-95"
                          title="Edit Proyek"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button 
                          onClick={() => handleDelete(project.id)}
                          className="p-2.5 bg-slate-900/90 backdrop-blur-sm text-slate-300 hover:text-red-400 rounded-lg shadow-sm transition-colors border border-white/10 active:scale-95"
                          title="Hapus Proyek"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-semibold text-lg text-slate-200 leading-tight mb-2">{project.title}</h3>
                      <p className="text-sm text-slate-400 line-clamp-3 leading-relaxed mb-6">{project.description}</p>
                      
                      <div className="mt-auto pt-4 border-t border-white/5 flex items-center">
                        <a href={project.link} target="_blank" rel="noreferrer" className="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors inline-flex items-center gap-1">
                          Lihat Proyek <span>&rarr;</span>
                        </a>
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
        
        {projects.length === 0 && isEditing !== 'new' && (
          <div className="text-center py-24 border-2 border-dashed border-white/10 rounded-2xl mt-4">
            <h3 className="text-xl font-medium text-slate-200 mb-2">Belum ada proyek</h3>
            <p className="text-slate-500 max-w-sm mx-auto">Tambahkan proyek pertama Anda agar dapat ditampilkan di galeri portofolio 3D.</p>
            <button 
              onClick={() => {
                setIsEditing('new');
                setEditForm({ title: '', description: '', imageUrl: '', link: '' });
              }}
              className="mt-6 bg-slate-800 border border-white/5 hover:bg-slate-700 text-slate-200 px-5 py-2.5 rounded-xl inline-flex items-center gap-2 transition-all font-medium shadow-sm"
            >
              <Plus size={18} />
              <span>Tambah Proyek Pertama</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
