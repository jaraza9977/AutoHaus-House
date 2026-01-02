'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AddProductForm, ProductType } from './add-product-form';

export function AdminDashboard() {
  return (
    <div className="container max-w-7xl mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold font-headline tracking-tight sm:text-5xl">Admin Panel</h1>
        <p className="mt-4 text-xl text-muted-foreground">Manage your product catalog</p>
      </div>
      <Tabs defaultValue="add-car" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="add-car">Add Car</TabsTrigger>
          <TabsTrigger value="add-furniture">Add Furniture</TabsTrigger>
        </TabsList>
        <TabsContent value="add-car">
            <AddProductForm productType={ProductType.Car} />
        </TabsContent>
        <TabsContent value="add-furniture">
            <AddProductForm productType={ProductType.Furniture} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
