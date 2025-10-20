import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { ChefHat, Loader2, Sparkles } from 'lucide-react';

const RecipeAssistant = () => {
  const [ingredients, setIngredients] = useState('');
  const [recipe, setRecipe] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const suggestedIngredients = [
    'Chicken, tomatoes, garlic, olive oil',
    'Pasta, cream, mushrooms, parmesan',
    'Eggs, milk, cheese, bread',
    'Rice, vegetables, soy sauce',
    'Flour, butter, sugar, eggs',
  ];

  const handleGenerateRecipe = async () => {
    if (!ingredients.trim()) {
      toast({
        title: 'No ingredients',
        description: 'Please enter some ingredients first',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setRecipe('');

    try {
      const { data, error } = await supabase.functions.invoke('generate-recipe', {
        body: { ingredients: ingredients.trim() },
      });

      if (error) {
        throw error;
      }

      if (data?.error) {
        throw new Error(data.error);
      }

      setRecipe(data.recipe);
      toast({
        title: 'Recipe generated!',
        description: 'Your personalized recipe is ready',
      });
    } catch (error: any) {
      console.error('Error generating recipe:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to generate recipe. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setIngredients(suggestion);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navbar />
      
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <ChefHat className="h-12 w-12 text-primary" />
            <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              AI Recipe Assistant
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            Enter your available ingredients and let AI create a delicious recipe for you
          </p>
        </div>

        <Card className="mb-6 shadow-elegant">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Your Ingredients
            </CardTitle>
            <CardDescription>
              List the ingredients you have available (separate with commas)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="e.g., chicken breast, tomatoes, garlic, olive oil, basil..."
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              rows={4}
              className="resize-none"
            />
            
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Try these suggestions:</p>
              <div className="flex flex-wrap gap-2">
                {suggestedIngredients.map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="text-xs"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              onClick={handleGenerateRecipe}
              disabled={isLoading || !ingredients.trim()}
              className="w-full"
              size="lg"
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating your recipe...
                </>
              ) : (
                <>
                  <ChefHat className="mr-2 h-4 w-4" />
                  Generate Recipe
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {recipe && (
          <Card className="shadow-elegant animate-fade-in">
            <CardHeader>
              <CardTitle className="text-2xl">Your Recipe</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <div className="whitespace-pre-wrap text-foreground leading-relaxed">
                  {recipe}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {!recipe && !isLoading && (
          <Card className="border-dashed">
            <CardContent className="py-12 text-center">
              <ChefHat className="h-16 w-16 mx-auto text-muted-foreground/50 mb-4" />
              <p className="text-muted-foreground">
                Your AI-generated recipe will appear here
              </p>
            </CardContent>
          </Card>
        )}
      </main>
    </div>
  );
};

export default RecipeAssistant;
