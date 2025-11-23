import { useState, useEffect } from 'react'
import axios from 'axios'
import { Copy, Share2, Pizza, Plus, Minus, Loader2, Home, Edit2, Trash2, Check } from 'lucide-react'

function App() {
  const API = 'http://localhost:7000/api'

  const [bills, setBills] = useState([])
  const [currentBill, setCurrentBill] = useState(null)
  const [billId, setBillId] = useState('')
  const [restoName, setRestoName] = useState('')
  const [note, setNote] = useState('')
  const [items, setItems] = useState([])
  const [participants, setParticipants] = useState([])
  const [newItem, setNewItem] = useState({ name: '', price: '', qty: 1 })
  const [newPerson, setNewPerson] = useState('')
  const [tax, setTax] = useState(11)
  const [service, setService] = useState(5)
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  // Edit mode
  const [editingItem, setEditingItem] = useState(null)
  const [editingPerson, setEditingPerson] = useState(null)

  useEffect(() => {
    loadBills()
  }, [])

  const loadBills = async () => {
    try {
      const res = await axios.get(`${API}/bills`)
      setBills(res.data.data || [])
    } catch (err) { console.log('Belum ada bill') }
  }

  const openBill = async (bill) => {
    setCurrentBill(bill)
    setBillId(bill.id)
    setRestoName(bill.restoName || 'Resto')
    await loadBillData(bill.id)
  }

  const loadBillData = async (id) => {
    try {
      const [itemRes, partRes] = await Promise.all([
        axios.get(`${API}/bills/${id}/items`),
        axios.get(`${API}/bills/${id}/participants`)
      ])
      setItems(itemRes.data.data.map(i => ({ ...i, assignments: [] })))
      setParticipants(partRes.data.data)
      setResult(null)
      // Load assignments
      const assignRes = await axios.get(`${API}/bills/${id}/items`)
      // Ganti assignments dari backend
      setItems(assignRes.data.data.map(i => ({ ...i, assignments: i.assignments || [] })))
    } catch (err) { console.log(err) }
  }

  const createBill = async () => {
    if (!restoName.trim()) return alert('Isi nama resto dulu bray!')
    setLoading(true)
    try {
      const restoRes = await axios.post(`${API}/restos`, { name: restoName })
      const billRes = await axios.post(`${API}/bills`, {
        restoId: restoRes.data.data.id,
        note: note || ''
      })
      const newBill = { ...billRes.data.data, restoName }
      setCurrentBill(newBill)
      setBillId(newBill.id)
      setBills([newBill, ...bills])
      setItems([])
      setParticipants([])
    } catch (err) { alert('Gagal buat bill') }
    finally { setLoading(false) }
  }

  const addItem = async () => {
    if (!newItem.name || !newItem.price) return
    try {
      const res = await axios.post(`${API}/bills/${billId}/items`, {
        name: newItem.name,
        price: Number(newItem.price),
        quantity: Number(newItem.qty) || 1
      })
      setItems([...items, { ...res.data.data, assignments: [] }])
      setNewItem({ name: '', price: '', qty: 1 })
    } catch (err) { alert('Gagal tambah item') }
  }

  const updateItem = async (itemId, field, value) => {
    try {
      await axios.put(`${API}/bills/${billId}/items/${itemId}`, { [field]: value })
      setItems(items.map(i => i.id === itemId ? { ...i, [field]: value } : i))
    } catch (err) { alert('Gagal update') }
  }

  const deleteItem = async (id) => {
    if (!confirm('Yakin hapus item ini?')) return
    await axios.delete(`${API}/bills/${billId}/items/${id}`)
    setItems(items.filter(i => i.id !== id))
  }

  const addParticipant = async () => {
    if (!newPerson.trim()) return
    try {
      const res = await axios.post(`${API}/bills/${billId}/participants`, { name: newPerson })
      setParticipants([...participants, res.data.data])
      setNewPerson('')
    } catch (err) { alert('Gagal tambah orang') }
  }

  const updateParticipant = async (id, name) => {
    await axios.put(`${API}/bills/${billId}/participants/${id}`, { name })
    setParticipants(participants.map(p => p.id === id ? { ...p, name } : p))
    setEditingPerson(null)
  }

  const deleteParticipant = async (id) => {
    if (!confirm('Yakin hapus orang ini?')) return
    await axios.delete(`${API}/bills/${billId}/participants/${id}`)
    setParticipants(participants.filter(p => p.id !== id))
  }

  // INI FITUR KLIK + = 1 BAGIAN (KAYAK SPLITWISE!)
  const updateAssignment = async (itemId, participantId, delta) => {
    const current = items.find(i => i.id === itemId)?.assignments?.find(a => a.participantId === participantId)?.qtyTaken || 0
    let newQty = current + delta
    if (newQty < 0) newQty = 0

    if (newQty === 0) {
      setItems(items.map(i => i.id === itemId ? { ...i, assignments: i.assignments.filter(a => a.participantId !== participantId) } : i))
      return
    }

    try {
      await axios.post(`${API}/bills/${billId}/items/${itemId}/assign/${participantId}`, { quantityTaken: newQty })
      setItems(items.map(i => i.id === itemId ? {
        ...i,
        assignments: [...i.assignments.filter(a => a.participantId !== participantId), { participantId, qtyTaken: newQty, participantName: participants.find(p => p.id === participantId)?.name }]
      } : i))
    } catch (err) { console.log(err) }
  }

  const calculate = async () => {
    setLoading(true)
    try {
      await axios.patch(`${API}/bills/${billId}/tax-service`, { taxPercent: +tax || 0, servicePercent: +service || 0 })
      const res = await axios.get(`${API}/bills/${billId}/result`)
      setResult(res.data.data)
    } catch (err) { alert('Gagal hitung') }
    finally { setLoading(false) }
  }

  const formatRupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(n)

  const shareWA = () => {
    const text = encodeURIComponent(`*SPLIT BILL - ${restoName.toUpperCase()}*\n\n` +
      result.results.map(r => `${r.participant}\n${formatRupiah(r.amountToPay)}`).join('\n\n') +
      `\n\n*Total: ${formatRupiah(result.grandTotal)}*`)
    window.open(`https://wa.me/?text=${text}`, '_blank')
  }

     // HOMEPAGE LIST BILL — TOMBOL PASTI MUNCUL 1000%!
  if (!currentBill && bills.length > 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 to-black text-white p-10">
        <div className="text-center mb-16">
          <h1 className="text-8xl font-black mb-4">SplitBill</h1>
          <p className="text-3xl">Pilih bill atau buat baru</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {bills.map(b => (
            <div
              key={b.id}
              className="relative group bg-white/10 backdrop-blur-xl rounded-3xl p-10 cursor-pointer hover:scale-105 transition-all shadow-2xl border-4 border-white/20"
            >
              {/* KLIK CARD = BUKA BILL */}
              <div onClick={() => openBill(b)} className="pr-32">
                <h3 className="text-4xl font-bold mb-4">
                  {b.restoName || 'Resto Tanpa Nama'}
                </h3>
                <p className="text-xl opacity-80">ID: {b.id.slice(0, 8)}...</p>
              </div>

              {/* TOMBOL EDIT & DELETE — SELALU MUNCUL, PAKE NAMA RESTO BUAT CARI ID */}
              {b.restoName && b.restoName !== 'Tanpa Resto' && (
                <div className="absolute top-8 right-8 flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300 z-50">
                  {/* EDIT RESTO */}
                  <button
                    onClick={async (e) => {
                      e.stopPropagation()
                      const newName = prompt("Edit nama resto:", b.restoName)
                      if (!newName?.trim() || newName.trim() === b.restoName) return

                      try {
                        const res = await axios.get(`${API}/restos`)
                        const resto = res.data.data.find(r => r.name === b.restoName)
                        if (!resto) return alert("Resto gak ketemu di database!")

                        await axios.put(`${API}/restos/${resto.id}`, { name: newName.trim() })
                        alert("Resto berhasil diupdate!")
                        loadBills()
                      } catch (err) {
                        alert(err.response?.data?.message || "Gagal update resto")
                      }
                    }}
                    className="bg-yellow-500 hover:bg-yellow-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all"
                    title="Edit nama resto"
                  >
                    <Edit2 className="w-8 h-8" />
                  </button>

                  
                {/* HAPUS RESTO — VERSI DEWA, GAK PERNAH ERROR LAGI */}
                  <button
                    onClick={async (e) => {
  e.stopPropagation()
  if (!confirm("Yakin hapus resto ini?")) return

  try {
    // CARI SEMUA RESTO
    const { data } = await axios.get(`${API}/restos`)
    const targetResto = data.data.find(r => 
      r.name === b.restoName && r.deleted === false
    )

    if (!targetResto) throw new Error("Resto gak ketemu!")

    await axios.delete(`${API}/restos/${targetResto.id}`)
    alert("Resto berhasil diarsipkan!")
    loadBills()
  } catch (err) {
    alert(err.response?.data?.message || err.message || "Gagal hapus")
  }
}}  
                    className="bg-red-600 hover:bg-red-700 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all"
                    title="Hapus resto"
                  >
                    <Trash2 className="w-8 h-8" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* TOMBOL BUAT BILL BARU */}
        <div className="text-center mt-16">
          <button 
            onClick={() => setCurrentBill({})} 
            className="bg-gradient-to-r from-orange-500 to-red-600 px-20 py-10 rounded-3xl text-5xl font-black shadow-2xl hover:scale-105 transition-all"
          >
            + Buat Bill Baru
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-100">
      {/* HEADER */}
      <div className="bg-white/90 backdrop-blur-2xl sticky top-0 z-50 shadow-2xl">
        <div className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <button onClick={() => { setCurrentBill(null); loadBills() }}>
              <Home className="w-12 h-12 text-orange-600" />
            </button>
            <div className="bg-gradient-to-br from-orange-500 to-red-600 p-4 rounded-3xl">
              <Pizza className="w-14 h-14 text-white" />
            </div>
            <div>
              <h1 className="text-5xl font-black text-orange-600">SplitBill</h1>
              <p className="text-2xl font-bold">{restoName || 'Resto'}</p>
            </div>
          </div>
          {billId && (
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-10 py-5 rounded-full font-mono text-2xl font-bold flex items-center gap-4 shadow-2xl">
              {billId.slice(0, 8)}...
              <Copy className="w-8 h-8 cursor-pointer" onClick={() => navigator.clipboard.writeText(billId)} />
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-8">
        {!billId ? (
          <div className="text-center mt-32">
            <h2 className="text-8xl font-black mb-10">Buat Bill Baru</h2>
            <input
              placeholder="Nama Resto"
              value={restoName}
              onChange={e => setRestoName(e.target.value)}
              className="w-full max-w-2xl px-12 py-10 text-4xl rounded-3xl border-4 border-orange-300 focus:border-orange-600 focus:ring-8 focus:ring-orange-200 mb-10"
            />
            <button onClick={createBill} disabled={loading} className="bg-gradient-to-r from-orange-500 to-red-600 text-white text-5xl px-24 py-12 rounded-3xl font-black shadow-2xl hover:scale-105 transition-all">
              {loading ? <Loader2 className="mx-auto animate-spin w-16 h-16" /> : 'BUAT BILL SEKARANG!'}
            </button>
          </div>
        ) : (
          <>
            {/* ITEMS */}
            {items.map(item => (
              <div key={item.id} className="bg-white rounded-3xl shadow-2xl p-10 mb-10">
                <div className="flex justify-between items-center mb-8">
                  {editingItem === item.id ? (
                    <input defaultValue={item.name} onBlur={e => { updateItem(item.id, 'name', e.target.value); setEditingItem(null) }} autoFocus className="text-4xl font-black bg-gray-100 px-4 py-2 rounded-xl" />
                  ) : (
                    <h3 className="text-4xl font-black flex items-center gap-4">
                      {item.name} × {item.quantity}
                      <Edit2 className="w-8 h-8 cursor-pointer text-blue-600" onClick={() => setEditingItem(item.id)} />
                      <Trash2 className="w-8 h-8 cursor-pointer text-red-600" onClick={() => deleteItem(item.id)} />
                    </h3>
                  )}
                  <span className="text-4xl font-black text-orange-600">{formatRupiah(item.price * item.quantity)}</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {participants.map(p => {
                    const qty = item.assignments.find(a => a.participantId === p.id)?.qtyTaken || 0
                    return (
                      <div key={p.id} className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-3xl p-8 text-center shadow-xl">
                        <p className="text-2xl font-bold text-purple-800 mb-4">{p.name}</p>
                        <div className="flex items-center justify-center gap-6">
                          <button onClick={() => updateAssignment(item.id, p.id, -1)} className="bg-white rounded-full p-4 shadow-lg hover:scale-110 transition-all">
                            <Minus className="w-8 h-8" />
                          </button>
                          <span className="text-7xl font-black w-32">{qty}</span>
                          <button onClick={() => updateAssignment(item.id, p.id, 1)} className="bg-white rounded-full p-4 shadow-lg hover:scale-110 transition-all">
                            <Plus className="w-8 h-8" />
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* TAMBAH ITEM & ORANG */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
              <div className="bg-white rounded-3xl shadow-2xl p-10">
                <h3 className="text-4xl font-bold mb-8">Tambah Menu</h3>
                <input placeholder="Nama item" value={newItem.name} onChange={e => setNewItem({ ...newItem, name: e.target.value })} className="w-full px-8 py-6 text-2xl rounded-3xl border-4 mb-6" />
                <div className="grid grid-cols-2 gap-6">
                  <input type="number" placeholder="Harga" value={newItem.price} onChange={e => setNewItem({ ...newItem, price: e.target.value })} className="px-8 py-6 text-2xl rounded-3xl border-4" />
                  <input type="number" placeholder="Qty" value={newItem.qty} onChange={e => setNewItem({ ...newItem, qty: e.target.value })} className="px-8 py-6 text-2xl rounded-3xl border-4" />
                </div>
                <button onClick={addItem} className="w-full bg-gradient-to-r from-orange-500 to-red-600 text-white text-3xl py-8 rounded-3xl mt-8 font-black shadow-2xl">TAMBAH ITEM</button>
              </div>

              <div className="bg-white rounded-3xl shadow-2xl p-10">
                <h3 className="text-4xl font-bold mb-8">Orang-orang</h3>
                <div className="flex gap-6 mb-8">
                  <input placeholder="Nama orang" value={newPerson} onChange={e => setNewPerson(e.target.value)} onKeyPress={e => e.key === 'Enter' && addParticipant()} className="flex-1 px-8 py-6 text-2xl rounded-3xl border-4" />
                  <button onClick={addParticipant} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-12 py-6 text-2xl rounded-3xl font-black shadow-2xl">Tambah</button>
                </div>
                <div className="flex flex-wrap gap-4">
                  {participants.map(p => (
                    <div key={p.id} className="bg-gradient-to-br from-purple-600 to-pink-600 text-white px-10 py-6 rounded-full text-2xl font-bold flex items-center gap-4 shadow-xl">
                      {editingPerson === p.id ? (
                        <input defaultValue={p.name} onBlur={e => { updateParticipant(p.id, e.target.value); setEditingPerson(null) }} autoFocus className="bg-white/20 px-4 rounded text-black" />
                      ) : p.name}
                      <Edit2 className="w-6 h-6 cursor-pointer" onClick={() => setEditingPerson(p.id)} />
                      <Trash2 className="w-6 h-6 cursor-pointer" onClick={() => deleteParticipant(p.id)} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* HITUNG */}
            <div className="bg-white rounded-3xl shadow-2xl p-16 text-center">
              <div className="grid grid-cols-3 gap-12 items-end">
                <div>
                  <p className="text-3xl font-bold mb-4">Tax (%)</p>
                  <input type="number" value={tax} onChange={e => setTax(e.target.value)} className="w-full text-8xl font-black text-center border-8 border-orange-400 rounded-3xl py-8" />
                </div>
                <div>
                  <p className="text-3xl font-bold mb-4">Service (%)</p>
                  <input type="number" value={service} onChange={e => setService(e.target.value)} className="w-full text-8xl font-black text-center border-8 border-orange-400 rounded-3xl py-8" />
                </div>
                <div>
                  <button onClick={calculate} disabled={loading} className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-6xl py-16 rounded-3xl font-black shadow-2xl hover:scale-105 transition-all">
                    {loading ? <Loader2 className="mx-auto animate-spin w-20 h-20" /> : 'HITUNG SPLIT!'}
                  </button>
                </div>
              </div>
            </div>

            {/* HASIL */}
            {result && (
              <div className="bg-gradient-to-br from-black via-purple-900 to-black text-white rounded-3xl shadow-2xl p-20 mt-20 text-center">
                <h2 className="text-8xl font-black mb-12">HASIL AKHIR</h2>
                <p className="text-9xl font-black text-emerald-400 mb-20">{formatRupiah(result.grandTotal)}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                  {result.results.map(r => (
                    <div key={r.participant} className="bg-white/10 backdrop-blur-xl rounded-3xl p-16 shadow-2xl">
                      <p className="text-5xl font-bold mb-6">{r.participant}</p>
                      <p className="text-7xl font-black text-emerald-400">{formatRupiah(r.amountToPay)}</p>
                    </div>
                  ))}
                </div>
                <button onClick={shareWA} className="mt-20 bg-green-600 hover:bg-green-700 px-20 py-10 rounded-3xl text-5xl font-black flex items-center gap-6 mx-auto shadow-2xl">
                  <Share2 className="w-16 h-16" /> SHARE KE WHATSAPP
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App 