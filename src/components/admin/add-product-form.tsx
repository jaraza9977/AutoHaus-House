'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, PlusCircle, X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { addDocumentNonBlocking, useFirestore } from '@/firebase';
import { collection, doc, updateDoc } from 'firebase/firestore';
import type { Car, Furniture } from '@/lib/types';
import { useEffect } from 'react';

export enum ProductType {
    Car = 'car',
    Furniture = 'furniture',
}

const specSchema = z.object({
  name: z.string().min(1, 'Spec name is required'),
  value: z.string().min(1, 'Spec value is required'),
});

const baseSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  price: z.coerce.number().positive('Price must be positive'),
  imageId: z.string().min(1, 'Main image ID is required'),
  description: z.string().min(1, 'Description is required'),
  specs: z.array(specSchema).optional(),
});

const carSchema = baseSchema.extend({
  brand: z.string().min(1, 'Brand is required'),
  model: z.string().min(1, 'Model is required'),
  year: z.coerce.number().int().min(1900).max(new Date().getFullYear() + 1),
  condition: z.enum(['New', 'Used']),
});

const furnitureSchema = baseSchema.extend({
  category: z.string().min(1, 'Category is required'),
  material: z.string().min(1, 'Material is required'),
  color: z.string().min(1, 'Color is required'),
});

const formSchema = z.discriminatedUnion('productType', [
  z.object({ productType: z.literal(ProductType.Car) }).merge(carSchema),
  z.object({ productType: z.literal(ProductType.Furniture) }).merge(furnitureSchema),
]);

type FormValues = z.infer<typeof formSchema>;

interface AddProductFormProps {
  productType: ProductType;
  editProduct?: (Car | Furniture) & { id: string } | null;
  onSuccess?: () => void;
}

export function AddProductForm({ productType, editProduct, onSuccess }: AddProductFormProps) {
  const { toast } = useToast();
  const firestore = useFirestore();

  const currentSchema = productType === ProductType.Car ? carSchema : furnitureSchema;

  const form = useForm({
    resolver: zodResolver(currentSchema),
    defaultValues:
      productType === ProductType.Car
        ? {
            productType,
            name: '',
            brand: '',
            model: '',
            year: new Date().getFullYear(),
            price: 0,
            condition: 'New',
            imageId: '',
            description: '',
            specs: [{ name: '', value: '' }],
          }
        : {
            productType,
            name: '',
            category: '',
            material: '',
            color: '',
            price: 0,
            imageId: '',
            description: '',
            specs: [{ name: '', value: '' }],
          },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'specs',
  });

  // Populate form when editing
  useEffect(() => {
    if (editProduct) {
      const formData: any = {
        name: editProduct.name,
        price: editProduct.price,
        imageId: editProduct.imageId,
        description: editProduct.description,
        specs: editProduct.specs && editProduct.specs.length > 0 ? editProduct.specs : [{ name: '', value: '' }],
      };

      if (productType === ProductType.Car && 'brand' in editProduct) {
        formData.brand = editProduct.brand;
        formData.model = editProduct.model;
        formData.year = editProduct.year;
        formData.condition = editProduct.condition;
      } else if (productType === ProductType.Furniture && 'category' in editProduct) {
        formData.category = editProduct.category;
        formData.material = editProduct.material;
        formData.color = editProduct.color;
      }

      form.reset(formData);
    }
  }, [editProduct, productType, form]);

  async function onSubmit(values: any) {
    const collectionName = productType === ProductType.Car ? 'cars' : 'furniture';
    try {
        const docData = { ...values };
        // galleryIds is not in the form, but your data structure has it.
        if (!editProduct) {
          docData.galleryIds = [];
        }
        delete docData.productType;

        if (editProduct) {
          // Update existing product
          const docRef = doc(firestore, collectionName, editProduct.id);
          await updateDoc(docRef, docData);
          toast({
            title: 'Product Updated!',
            description: `${values.name} has been updated successfully.`,
          });
        } else {
          // Add new product
          const collectionRef = collection(firestore, collectionName);
          await addDocumentNonBlocking(collectionRef, docData);
          toast({
            title: 'Product Added!',
            description: `${values.name} has been added to the catalog.`,
          });
        }

        form.reset();
        // Reset specs to have one empty field
        remove();
        append({ name: '', value: '' });
        
        if (onSuccess) {
          onSuccess();
        }

    } catch (error: any) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: `Failed to ${editProduct ? 'update' : 'add'} product: ${error.message}`,
        });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-2xl">
          {editProduct ? 'Edit' : 'Add a New'} {productType === ProductType.Car ? 'Car' : 'Furniture Item'}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Aura Electric Sedan" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="price"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Price (USD)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="e.g., 75000" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               {productType === ProductType.Car && (
                  <>
                    <FormField
                        control={form.control}
                        name="brand"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Brand</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., Aura" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="model"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Model</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., E-Class" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="year"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Year</FormLabel>
                            <FormControl>
                            <Input type="number" placeholder="e.g., 2024" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                     <FormField
                        control={form.control}
                        name="condition"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Condition</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="Select condition" />
                                        </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="New">New</SelectItem>
                                        <SelectItem value="Used">Used</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                            </FormItem>
                        )}
                        />
                  </>
               )}
               {productType === ProductType.Furniture && (
                   <>
                    <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Category</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., Sofas" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="material"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Material</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., Fabric" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="color"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Color</FormLabel>
                            <FormControl>
                            <Input placeholder="e.g., Light Gray" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />
                   </>
               )}
                <FormField
                    control={form.control}
                    name="imageId"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Main Image ID</FormLabel>
                        <FormControl>
                        <Input placeholder="From placeholder-images.json" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
            </div>
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Product description..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div>
                <h3 className="text-lg font-medium mb-4">Specifications</h3>
                <div className="space-y-4">
                {fields.map((field, index) => (
                    <div key={field.id} className="flex items-center gap-4">
                        <FormField
                            control={form.control}
                            name={`specs.${index}.name`}
                            render={({ field }) => (
                                <FormItem className="flex-1">
                                <FormLabel className={index !== 0 ? 'sr-only' : ''}>Spec Name</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., Width" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name={`specs.${index}.value`}
                            render={({ field }) => (
                                <FormItem className="flex-1">
                                <FormLabel className={index !== 0 ? 'sr-only' : ''}>Spec Value</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g., 220 cm" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={() => remove(index)}
                            className="mt-8"
                            disabled={fields.length === 1}
                        >
                            <X className="h-4 w-4" />
                        </Button>
                    </div>
                ))}
                </div>
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={() => append({ name: '', value: '' })}
                >
                    <PlusCircle className="mr-2 h-4 w-4" />
                    Add Specification
                </Button>
            </div>

            <Button type="submit" disabled={form.formState.isSubmitting} className="w-full !mt-8" size="lg">
              {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {editProduct ? 'Update Product' : 'Add Product'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
