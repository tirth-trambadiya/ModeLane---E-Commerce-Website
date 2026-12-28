import React, { useState } from 'react';
import { User, MapPin, Plus, Check, ShieldCheck, Mail, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateProfile, addAddress, isAdmin } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [profileMsg, setProfileMsg] = useState(null);

  // New address modal state
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    postalCode: '',
    country: 'India',
    isDefault: false,
  });
  const [addrMsg, setAddrMsg] = useState(null);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setProfileMsg(null);

    if (password && password !== confirmPassword) {
      setProfileMsg({ type: 'error', text: 'Passwords do not match.' });
      return;
    }

    try {
      const payload = { name, email };
      if (password) payload.password = password;
      await updateProfile(payload);
      setProfileMsg({ type: 'success', text: 'Profile updated successfully.' });
      setPassword('');
      setConfirmPassword('');
    } catch (err) {
      setProfileMsg({ type: 'error', text: err.response?.data?.message || 'Update failed.' });
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    setAddrMsg(null);

    try {
      await addAddress(newAddress);
      setAddressModalOpen(false);
      setNewAddress({
        fullName: user?.name || '',
        phone: '',
        street: '',
        city: '',
        state: '',
        postalCode: '',
        country: 'India',
        isDefault: false,
      });
      alert('Address added to your profile!');
    } catch (err) {
      setAddrMsg(err.response?.data?.message || 'Failed to save address.');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="pb-6 border-b border-stone-200">
        <div className="flex items-center gap-3">
          <h1 className="font-editorial text-3xl sm:text-4xl text-stone-900">
            Account & Preferences
          </h1>
          {isAdmin && (
            <span className="px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold uppercase tracking-wider">
              Admin Member
            </span>
          )}
        </div>
        <p className="text-xs text-stone-500 mt-1">
          Manage your personal details, credentials, and saved shipping destinations.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Personal Details & Password Form */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm">
          <h2 className="font-editorial text-xl font-bold text-stone-900 pb-4 border-b border-stone-100 flex items-center gap-2">
            <User className="w-5 h-5 text-stone-700" />
            <span>Personal Profile</span>
          </h2>

          {profileMsg && (
            <div
              className={`mt-4 p-3 text-xs rounded-md ${
                profileMsg.type === 'success'
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                  : 'bg-rose-50 text-rose-800 border border-rose-200'
              }`}
            >
              {profileMsg.text}
            </div>
          )}

          <form onSubmit={handleUpdateProfile} className="mt-6 space-y-4 text-xs">
            <div>
              <label className="block text-stone-700 font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
              />
            </div>

            <div>
              <label className="block text-stone-700 font-medium mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
              />
            </div>

            <div className="pt-2 border-t border-stone-100">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400 block mb-3">
                Update Security Password (optional)
              </span>

              <div className="space-y-3">
                <div>
                  <label className="block text-stone-700 font-medium mb-1">New Password</label>
                  <input
                    type="password"
                    placeholder="Leave blank to keep unchanged"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-medium mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="Confirm new password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-md focus:outline-none focus:ring-1 focus:ring-stone-900"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-3 bg-stone-900 hover:bg-stone-800 text-white rounded-md text-xs font-semibold uppercase tracking-widest transition-colors shadow-md"
            >
              Save Profile Changes
            </button>
          </form>
        </div>

        {/* Saved Addresses Section */}
        <div className="bg-white p-6 sm:p-8 rounded-xl border border-stone-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-stone-100">
              <h2 className="font-editorial text-xl font-bold text-stone-900 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-stone-700" />
                <span>Saved Destinations</span>
              </h2>
              <button
                onClick={() => setAddressModalOpen(true)}
                className="text-xs font-semibold uppercase tracking-wider text-amber-800 hover:underline flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Address</span>
              </button>
            </div>

            <div className="mt-6 space-y-4">
              {user?.addresses && user.addresses.length > 0 ? (
                user.addresses.map((addr, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-lg border border-stone-200 bg-stone-50/60 text-xs space-y-1 relative"
                  >
                    {addr.isDefault && (
                      <span className="absolute top-3 right-3 px-2 py-0.5 bg-stone-900 text-white text-[9px] font-bold uppercase rounded">
                        Default
                      </span>
                    )}
                    <p className="font-semibold text-stone-900">{addr.fullName}</p>
                    <p className="text-stone-600">{addr.street}</p>
                    <p className="text-stone-600">
                      {addr.city}, {addr.state} - {addr.postalCode}
                    </p>
                    <p className="text-stone-500 pt-1">Phone: {addr.phone}</p>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-stone-400 text-xs">
                  No delivery addresses saved yet. Add your default address for one-click checkout.
                </div>
              )}
            </div>
          </div>

          <div className="pt-6 border-t border-stone-100 text-xs text-stone-500 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-stone-600" />
            <span>Saved addresses are privately encrypted and never shared.</span>
          </div>
        </div>
      </div>

      {/* Add Address Modal */}
      {addressModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-stone-100">
            <h3 className="font-editorial text-xl font-bold text-stone-900">
              Add New Shipping Destination
            </h3>

            {addrMsg && (
              <div className="mt-3 p-2 bg-rose-50 text-rose-700 text-xs rounded">
                {addrMsg}
              </div>
            )}

            <form onSubmit={handleAddAddress} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newAddress.fullName}
                    onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 mb-1">Phone Number</label>
                  <input
                    type="tel"
                    required
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-stone-700 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={newAddress.street}
                  onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                  className="w-full p-2 border border-stone-300 rounded focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-stone-700 mb-1">City</label>
                  <input
                    type="text"
                    required
                    value={newAddress.city}
                    onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 mb-1">State</label>
                  <input
                    type="text"
                    required
                    value={newAddress.state}
                    onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-stone-700 mb-1">Postal Code</label>
                  <input
                    type="text"
                    required
                    value={newAddress.postalCode}
                    onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
                    className="w-full p-2 border border-stone-300 rounded focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={newAddress.isDefault}
                    onChange={(e) => setNewAddress({ ...newAddress, isDefault: e.target.checked })}
                    className="accent-stone-900"
                  />
                  <span>Set as default shipping address</span>
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-stone-100">
                <button
                  type="button"
                  onClick={() => setAddressModalOpen(false)}
                  className="px-4 py-2 text-stone-600 hover:text-black"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-stone-900 text-white rounded font-semibold uppercase tracking-wider hover:bg-stone-800"
                >
                  Save Address
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilePage;
