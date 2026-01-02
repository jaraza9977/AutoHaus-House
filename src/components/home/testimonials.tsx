import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { testimonialsData } from '@/lib/placeholder-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export function Testimonials() {
  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">What Our Customers Say</h2>
          <p className="mt-4 text-lg text-muted-foreground">Real stories from satisfied clients.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonialsData.map((testimonial) => {
            const avatar = getPlaceholderImage(testimonial.avatarId);
            return (
              <Card key={testimonial.id} className="border-0 bg-secondary/50">
                <CardContent className="p-8">
                  <blockquote className="text-lg text-foreground italic">
                    "{testimonial.comment}"
                  </blockquote>
                  <div className="mt-6 flex items-center gap-4">
                    <Avatar>
                      <AvatarImage src={avatar.imageUrl} alt={testimonial.name} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
