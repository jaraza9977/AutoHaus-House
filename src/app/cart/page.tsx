import { ShoppingCart } from "lucide-react";

export default function CartPage() {
    return (
        <div className="container py-24 text-center">
            <ShoppingCart className="mx-auto h-16 w-16 text-muted-foreground" />
            <h1 className="mt-4 text-4xl font-bold font-headline">Your Cart is Empty</h1>
            <p className="mt-2 text-lg text-muted-foreground">Looks like you haven't added anything yet.</p>
        </div>
    );
}
