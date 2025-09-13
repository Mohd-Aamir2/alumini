import { Header } from "@/components/header";
import { NotificationGenerator } from "./notification-generator";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotificationsPage() {
  return (
    <div className="flex flex-col">
      <Header title="Notification Tool" />
      <main className="flex-1 p-4 md:p-8">
        <Card>
          <CardHeader>
            <CardTitle>Personalized Notification Generator</CardTitle>
            <CardDescription>
              Use our AI-powered tool to compose engaging and personalized notifications for upcoming events based on alumni profiles.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <NotificationGenerator />
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
