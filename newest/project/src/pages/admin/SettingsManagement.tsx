import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Save } from 'lucide-react';
import Layout from '../../components/layout/Layout';
import { getSettings, updateSettings } from '../../api';
import toast from 'react-hot-toast';

const SettingsManagement = () => {
  const queryClient = useQueryClient();
  
  const { data: settings, isLoading } = useQuery({
    queryKey: ['settings'],
    queryFn: getSettings
  });

  const updateMutation = useMutation({
    mutationFn: updateSettings,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['settings'] });
      toast.success('Settings updated successfully');
    }
  });

  if (isLoading) {
    return (
      <Layout>
        <div className="container-custom py-8">
          <div className="text-center">Loading...</div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-custom py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Settings Management</h1>
          <button
            onClick={() => updateMutation.mutate(settings)}
            className="btn btn-primary"
          >
            <Save size={20} className="mr-2" />
            Save Changes
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Categories Section */}
          <div className="bg-white rounded-lg shadow-soft p-6">
            <h2 className="text-xl font-semibold mb-4">Categories</h2>
            {/* Add category management UI */}
          </div>

          {/* Brands Section */}
          <div className="bg-white rounded-lg shadow-soft p-6">
            <h2 className="text-xl font-semibold mb-4">Brands</h2>
            {/* Add brand management UI */}
          </div>

          {/* Installation Services */}
          <div className="bg-white rounded-lg shadow-soft p-6">
            <h2 className="text-xl font-semibold mb-4">Installation Services</h2>
            {/* Add installation services management UI */}
          </div>

          {/* Store Branches */}
          <div className="bg-white rounded-lg shadow-soft p-6">
            <h2 className="text-xl font-semibold mb-4">Store Branches</h2>
            {/* Add store branches management UI */}
          </div>

          {/* Homepage Settings */}
          <div className="bg-white rounded-lg shadow-soft p-6 md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Homepage Settings</h2>
            {/* Add homepage settings UI (carousel, featured sections, etc.) */}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SettingsManagement;