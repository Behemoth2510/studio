'use client';

import { useState } from 'react';
import type { FormEvent } from 'react';
import { suggestUpdate } from '@/app/actions';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Textarea } from './ui/textarea';
import type { AssessProfileUpdateOutput } from '@/ai/flows/community-profile-updates';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Loader2, ThumbsDown, ThumbsUp, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export function UpdateSuggestion() {
  const [relationship, setRelationship] = useState('');
  const [updateText, setUpdateText] = useState('');
  const [rating, setRating] = useState(50);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AssessProfileUpdateOutput | null>(null);
  const [feedback, setFeedback] = useState<'good' | 'bad' | null>(null);
  const { toast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!relationship || !updateText) {
      toast({
        title: 'Missing Information',
        description: 'Please fill out all fields before submitting.',
        variant: 'destructive',
      });
      return;
    }
    
    setIsLoading(true);
    setAiResult(null);
    setFeedback(null);

    const result = await suggestUpdate({
      userRelationshipToPet: relationship,
      proposedUpdate: updateText,
      communityRatingOfUser: rating,
      currentProfileVisibility: 'public', // Hardcoded for demo
    });

    setIsLoading(false);

    if (result.success) {
      setAiResult(result.data);
    } else {
      toast({
        title: 'AI Suggestion Failed',
        description: result.error,
        variant: 'destructive',
      });
    }
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="font-headline flex items-center gap-2">
          <Wand2 className="text-accent" />
          Suggest an Update (AI Powered)
        </CardTitle>
        <CardDescription>
          Saw this animal recently? Propose an update to its profile. Our AI will assess your suggestion.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="relationship">Your Relationship to Pet</Label>
              <Select onValueChange={setRelationship} value={relationship}>
                <SelectTrigger id="relationship">
                  <SelectValue placeholder="Select relationship" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="owner">Owner</SelectItem>
                  <SelectItem value="rescuer">Rescuer / NGO</SelectItem>
                  <SelectItem value="vet">Veterinarian</SelectItem>
                  <SelectItem value="stranger">Community Member</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rating">Your Community Rating (0-100)</Label>
              <Input
                id="rating"
                type="number"
                min="0"
                max="100"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="update-text">Proposed Update</Label>
            <Textarea
              id="update-text"
              placeholder="e.g., 'I saw this dog today near the library. It seems to have a slight limp on its left hind leg but was otherwise friendly.'"
              value={updateText}
              onChange={(e) => setUpdateText(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Get AI Suggestion
          </Button>
        </form>

        {aiResult && (
          <div className="mt-6 space-y-4">
            <Alert>
              <Wand2 className="h-4 w-4" />
              <AlertTitle>AI Visibility Recommendation: <span className="text-primary">{aiResult.visibilityRecommendation}</span></AlertTitle>
              <AlertDescription>
                {aiResult.justification}
              </AlertDescription>
            </Alert>
            <div className="flex items-center gap-4">
                <p className="text-sm text-muted-foreground">Was this suggestion helpful?</p>
                <Button variant={feedback === 'good' ? 'default' : 'outline'} size="sm" onClick={() => setFeedback('good')}>
                    <ThumbsUp className="mr-2 h-4 w-4"/> Good
                </Button>
                <Button variant={feedback === 'bad' ? 'destructive' : 'outline'} size="sm" onClick={() => setFeedback('bad')}>
                    <ThumbsDown className="mr-2 h-4 w-4"/> Bad
                </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
