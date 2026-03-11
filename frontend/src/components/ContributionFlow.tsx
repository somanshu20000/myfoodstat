import { useState } from 'react';
import { vendorsApi, dishesApi, testsApi } from '../lib/api';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { toast } from '@/components/ui/use-toast';

type Step = 'choose' | 'vendor' | 'dish' | 'test' | 'success';

export default function ContributionFlow() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('choose');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Vendor form
  const [vendorForm, setVendorForm] = useState({
    name: '', address: '', city: '', latitude: '', longitude: '',
    foodType: '', phone: '', operatingHours: '',
  });

  // Dish form
  const [dishForm, setDishForm] = useState({
    name: '', vendorId: '', calories: '', protein: '', carbs: '',
    fat: '', price: '', ingredients: '',
  });

  // Test form
  const [testForm, setTestForm] = useState({
    dishId: '', testType: '', result: 'PENDING', notes: '',
  });

  if (!user) {
    return (
      <div className="bg-zinc-900 border border-zinc-800 p-8 text-center">
        <div className="text-zinc-500 text-sm">Please log in to contribute food intelligence.</div>
      </div>
    );
  }

  const handleVendorSubmit = async () => {
    setLoading(true); setError('');
    try {
      await vendorsApi.create({
        ...vendorForm,
        latitude: parseFloat(vendorForm.latitude),
        longitude: parseFloat(vendorForm.longitude),
      });
      toast({
        title: 'Vendor submitted successfully',
        description: 'Thanks for contributing food intelligence.',
      });
      setStep('success');
      navigate('/map');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { error?: string } } };
      setError(err.response?.data?.error || 'Failed to add vendor');
    } finally {
      setLoading(false);
    }
  };

  const handleDishSubmit = async () => {
    setLoading(true); setError('');
    try {
      await dishesApi.create({
        ...dishForm,
        ingredients: dishForm.ingredients.split(',').map((s) => s.trim()).filter(Boolean),
      });
      setStep('success');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { error?: string } } };
      setError(err.response?.data?.error || 'Failed to add dish');
    } finally {
      setLoading(false);
    }
  };

  const handleTestSubmit = async () => {
    setLoading(true); setError('');
    try {
      const fd = new FormData();
      Object.entries(testForm).forEach(([k, v]) => v && fd.append(k, v));
      await testsApi.create(fd);
      setStep('success');
    } catch (e: unknown) {
      const err = e as { response?: { data?: { error?: string } } };
      setError(err.response?.data?.error || 'Failed to submit test');
    } finally {
      setLoading(false);
    }
  };

  const inputCls = 'bg-zinc-800 border border-zinc-700 text-white text-sm px-3 py-2 w-full focus:outline-none focus:border-amber-400 transition-colors font-mono placeholder:text-zinc-600';
  const inputBase = 'bg-zinc-900 border border-zinc-800 text-white rounded-none focus:border-amber-400 focus:outline-none font-mono text-sm px-3 py-2 w-full placeholder:text-zinc-600';
  const labelCls = 'text-[10px] tracking-widest uppercase text-amber-400 font-bold block mb-1';

  return (
    <div className="bg-zinc-950 border border-zinc-800 p-6 max-w-lg">
      <div className="text-[10px] tracking-[0.3em] text-amber-400 uppercase font-bold mb-4">
        ＋ Contribute Intelligence
      </div>

      {error && (
        <div className="bg-red-900/20 border border-red-800 text-red-400 text-xs p-3 mb-4">{error}</div>
      )}

      {step === 'choose' && (
        <div className="space-y-3">
          <p className="text-zinc-500 text-sm mb-4">What would you like to add?</p>
          {[
            { label: '🏪 Add a Vendor', desc: 'Document a new food vendor or stall', action: () => setStep('vendor') },
            { label: '🍽 Add a Dish', desc: 'Log a dish with nutrition info', action: () => setStep('dish') },
            { label: '🔬 Submit Food Test', desc: 'Report a food authenticity test result', action: () => setStep('test') },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className="w-full text-left bg-zinc-900 border border-zinc-800 hover:border-amber-400/50 p-4 transition-colors"
            >
              <div className="font-bold text-white text-sm">{item.label}</div>
              <div className="text-zinc-500 text-xs mt-0.5">{item.desc}</div>
            </button>
          ))}
        </div>
      )}

      {step === 'vendor' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Vendor Name', 'name', 'Sharma Chaat Corner'],
              ['City', 'city', 'Delhi'],
            ].map(([label, key, placeholder]) => (
              <div key={key}>
                <label className={labelCls}>{label}</label>
                <input className={inputBase} placeholder={placeholder}
                  value={vendorForm[key as keyof typeof vendorForm]}
                  onChange={(e) => setVendorForm((p) => ({ ...p, [key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div>
            <label className={labelCls}>Address</label>
            <input className={inputBase} placeholder="Street, Locality"
              value={vendorForm.address}
              onChange={(e) => setVendorForm((p) => ({ ...p, address: e.target.value }))} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[['Latitude', 'latitude', '28.6315'], ['Longitude', 'longitude', '77.2167']].map(([label, key, ph]) => (
              <div key={key}>
                <label className={labelCls}>{label}</label>
                <input className={inputCls} placeholder={ph} type="number"
                  value={vendorForm[key as keyof typeof vendorForm]}
                  onChange={(e) => setVendorForm((p) => ({ ...p, [key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div>
            <label className={labelCls}>Food Type</label>
            <select className={inputBase}
              value={vendorForm.foodType}
              onChange={(e) => setVendorForm((p) => ({ ...p, foodType: e.target.value }))}>
              <option value="">Select type</option>
              {['Street Food', 'South Indian', 'Mughlai', 'Chinese', 'Sweets', 'Beverages', 'Snacks', 'Hyderabadi', 'Fast Food'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep('choose')} className="flex-1 border border-zinc-700 text-zinc-400 text-xs py-2 hover:border-zinc-500">Back</button>
            <button
              onClick={handleVendorSubmit}
              disabled={loading}
              className="flex-1 bg-amber-400 text-black text-[11px] tracking-widest uppercase border border-amber-400 rounded-none w-full hover:bg-amber-300 disabled:opacity-50"
            >
              {loading ? 'LOADING...' : 'SUBMIT VENDOR'}
            </button>
          </div>
        </div>
      )}

      {step === 'dish' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[['Dish Name', 'name'], ['Vendor ID', 'vendorId']].map(([label, key]) => (
              <div key={key}>
                <label className={labelCls}>{label}</label>
                <input className={inputBase} placeholder={key === 'name' ? 'Pani Puri' : 'vendor-id'}
                  value={dishForm[key as keyof typeof dishForm]}
                  onChange={(e) => setDishForm((p) => ({ ...p, [key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[['Cal', 'calories'], ['Prot', 'protein'], ['Carbs', 'carbs'], ['Fat', 'fat']].map(([label, key]) => (
              <div key={key}>
                <label className={labelCls}>{label}</label>
                <input className={inputBase} type="number" placeholder="0"
                  value={dishForm[key as keyof typeof dishForm]}
                  onChange={(e) => setDishForm((p) => ({ ...p, [key]: e.target.value }))} />
              </div>
            ))}
          </div>
          <div>
            <label className={labelCls}>Ingredients (comma separated)</label>
            <input className={inputBase} placeholder="rice, lentils, spices"
              value={dishForm.ingredients}
              onChange={(e) => setDishForm((p) => ({ ...p, ingredients: e.target.value }))} />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep('choose')} className="flex-1 border border-zinc-700 text-zinc-400 text-xs py-2">Back</button>
            <button onClick={handleDishSubmit} disabled={loading}
              className="flex-1 bg-amber-400 text-black font-bold text-xs py-2 hover:bg-amber-300 disabled:opacity-50">
              {loading ? 'Submitting...' : 'Add Dish'}
            </button>
          </div>
        </div>
      )}

      {step === 'test' && (
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Dish ID</label>
            <input className={inputBase} placeholder="dish-id from platform"
              value={testForm.dishId}
              onChange={(e) => setTestForm((p) => ({ ...p, dishId: e.target.value }))} />
          </div>
          <div>
            <label className={labelCls}>Test Type</label>
            <select className={inputBase}
              value={testForm.testType}
              onChange={(e) => setTestForm((p) => ({ ...p, testType: e.target.value }))}>
              <option value="">Select test</option>
              {['Adulteration Check', 'Color Test', 'Starch Test', 'Fat Test', 'Microbial Test', 'Heavy Metal Screening', 'Pesticide Residue', 'pH Test'].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Result</label>
            <select className={inputBase}
              value={testForm.result}
              onChange={(e) => setTestForm((p) => ({ ...p, result: e.target.value }))}>
              <option value="PENDING">Pending</option>
              <option value="PASS">Pass</option>
              <option value="FAIL">Fail</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Observations</label>
            <textarea className={inputBase + ' h-20 resize-none'} placeholder="Describe your findings..."
              value={testForm.notes}
              onChange={(e) => setTestForm((p) => ({ ...p, notes: e.target.value }))} />
          </div>
          <div className="flex gap-3 pt-2">
            <button onClick={() => setStep('choose')} className="flex-1 border border-zinc-700 text-zinc-400 text-xs py-2">Back</button>
            <button onClick={handleTestSubmit} disabled={loading}
              className="flex-1 bg-amber-400 text-black font-bold text-xs py-2 hover:bg-amber-300 disabled:opacity-50">
              {loading ? 'Submitting...' : 'Submit Test'}
            </button>
          </div>
        </div>
      )}

      {step === 'success' && (
        <div className="text-center py-8">
          <div className="text-4xl mb-3">✓</div>
          <div className="text-emerald-400 font-bold text-lg mb-2">Contribution received</div>
          <p className="text-zinc-500 text-sm">Thank you for improving India's food intelligence.</p>
          <button onClick={() => { setStep('choose'); setError(''); }}
            className="mt-4 border border-zinc-700 text-zinc-400 text-xs px-4 py-2 hover:border-zinc-500">
            Add Another
          </button>
        </div>
      )}
    </div>
  );
}
