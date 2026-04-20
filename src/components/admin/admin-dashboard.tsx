'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AddProductForm, ProductType } from './add-product-form';
import { ProductList } from './product-list';
import type { Car, Furniture } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';

type Product = (Car | Furniture) & { id: string };

export function AdminDashboard() {
  const [editingCar, setEditingCar] = useState<Product | null>(null);
  const [editingFurniture, setEditingFurniture] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState('manage-cars');

  const handleEditCar = (product: Product) => {
    setEditingCar(product);
    setActiveTab('add-car');
  };

  const handleEditFurniture = (product: Product) => {
    setEditingFurniture(product);
    setActiveTab('add-furniture');
  };

  const handleCarSuccess = () => {
    setEditingCar(null);
    setActiveTab('manage-cars');
  };

  const handleFurnitureSuccess = () => {
    setEditingFurniture(null);
    setActiveTab('manage-furniture');
  };

  const handleCancelEdit = (type: 'car' | 'furniture') => {
    if (type === 'car') {
      setEditingCar(null);
      setActiveTab('manage-cars');
    } else {
      setEditingFurniture(null);
      setActiveTab('manage-furniture');
    }
  };

  return (
    <div className="container max-w-7xl mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Admin Panel</h1>
        <p className="mt-4 text-xl text-muted-foreground">Manage your product catalog</p>
      </div>
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="manage-cars">Manage Cars</TabsTrigger>
          <TabsTrigger value="add-car">
            {editingCar ? 'Edit Car' : 'Add Car'}
          </TabsTrigger>
          <TabsTrigger value="manage-furniture">Manage Furniture</TabsTrigger>
          <TabsTrigger value="add-furniture">
            {editingFurniture ? 'Edit Furniture' : 'Add Furniture'}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="manage-cars" className="space-y-4">
          <ProductList productType="cars" onEdit={handleEditCar} />
        </TabsContent>

        <TabsContent value="add-car" className="space-y-4">
          {editingCar && (
            <Button
              variant="outline"
              onClick={() => handleCancelEdit('car')}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Car List
            </Button>
          )}
          <AddProductForm
            productType={ProductType.Car}
            editProduct={editingCar}
            onSuccess={handleCarSuccess}
          />
        </TabsContent>

        <TabsContent value="manage-furniture" className="space-y-4">
          <ProductList productType="furniture" onEdit={handleEditFurniture} />
        </TabsContent>

        <TabsContent value="add-furniture" className="space-y-4">
          {editingFurniture && (
            <Button
              variant="outline"
              onClick={() => handleCancelEdit('furniture')}
              className="mb-4"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Furniture List
            </Button>
          )}
          <AddProductForm
            productType={ProductType.Furniture}
            editProduct={editingFurniture}
            onSuccess={handleFurnitureSuccess}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}
