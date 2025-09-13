import Image from 'next/image';
import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { events } from '@/lib/data';

export default function EventsPage() {
  return (
    <div className="flex flex-col">
      <Header title="Events" />
      <main className="flex-1 p-4 md:p-8">
        <Tabs defaultValue="all">
          <div className="flex items-center">
            <TabsList>
              <TabsTrigger value="all">All Events</TabsTrigger>
              <TabsTrigger value="foryou">For You</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
            </TabsList>
            <div className="ml-auto flex items-center gap-2">
              <Button size="sm" variant="outline">
                Host an Event
              </Button>
            </div>
          </div>
          <TabsContent value="all">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-6">
              {events.map((event) => (
                <Card key={event.id}>
                  <CardHeader className="p-0">
                    <Image
                      src={event.imageUrl}
                      alt={`Image for ${event.name}`}
                      width={600}
                      height={400}
                      data-ai-hint={event.imageHint}
                      className="rounded-t-lg object-cover aspect-[3/2]"
                    />
                  </CardHeader>
                  <CardContent className="p-6 space-y-2">
                    <CardTitle>{event.name}</CardTitle>
                    <div className="text-sm text-muted-foreground space-x-4">
                      <span>{event.date}</span>
                      <span>&bull;</span>
                      <span>{event.location}</span>
                    </div>
                    <CardDescription>{event.description}</CardDescription>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Register Now</Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
