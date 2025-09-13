"use client";

import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2 } from "lucide-react";
import { alumniProfiles, events } from "@/lib/data";
import { generatePersonalizedNotification } from "@/ai/flows/generate-personalized-notifications";
import { useToast } from "@/hooks/use-toast";

export function NotificationGenerator() {
  const [selectedAlumniId, setSelectedAlumniId] = useState<string>("");
  const [selectedEventId, setSelectedEventId] = useState<string>("");
  const [generatedMessage, setGeneratedMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!selectedAlumniId || !selectedEventId) {
      toast({
        title: "Selection Required",
        description: "Please select an alumni profile and an event.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    setGeneratedMessage("");

    try {
      const selectedAlumni = alumniProfiles.find(
        (a) => a.id === selectedAlumniId
      );
      const selectedEvent = events.find((e) => e.id === selectedEventId);

      if (!selectedAlumni || !selectedEvent) {
        throw new Error("Invalid selection.");
      }

      const input = {
        userProfile: selectedAlumni.profile,
        eventDetails: {
          eventName: selectedEvent.name,
          eventDescription: selectedEvent.description,
          eventDate: selectedEvent.date,
          eventLocation: selectedEvent.location,
          relevantIndustries: selectedEvent.relevantIndustries,
        },
      };

      const result = await generatePersonalizedNotification(input);
      setGeneratedMessage(result.notificationMessage);
    } catch (error) {
      console.error("Error generating notification:", error);
      toast({
        title: "Generation Failed",
        description:
          "There was an error generating the notification. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="alumni-select">Select Alumni Profile</Label>
          <Select value={selectedAlumniId} onValueChange={setSelectedAlumniId}>
            <SelectTrigger id="alumni-select">
              <SelectValue placeholder="Choose an alumni..." />
            </SelectTrigger>
            <SelectContent>
              {alumniProfiles.map((alumni) => (
                <SelectItem key={alumni.id} value={alumni.id}>
                  {alumni.name} ({alumni.profile.industry})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="event-select">Select Event</Label>
          <Select value={selectedEventId} onValueChange={setSelectedEventId}>
            <SelectTrigger id="event-select">
              <SelectValue placeholder="Choose an event..." />
            </SelectTrigger>
            <SelectContent>
              {events.map((event) => (
                <SelectItem key={event.id} value={event.id}>
                  {event.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button onClick={handleGenerate} disabled={isLoading}>
        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
        Generate Notification
      </Button>
      <div className="space-y-2">
        <Label htmlFor="generated-message">Generated Message</Label>
        <Textarea
          id="generated-message"
          value={generatedMessage}
          readOnly
          placeholder="AI-generated message will appear here..."
          className="min-h-32 bg-muted/50"
        />
      </div>
    </div>
  );
}
