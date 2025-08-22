import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../modules/ui/card';
import { Badge } from '../modules/ui/badge';
import { Button } from '../modules/ui/button';
import { Clock, Zap, Target } from 'lucide-react';

interface Meal {
  id: string;
  name: string;
  image: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  analyzedAt: string;
  confidence: number;
}

export const RecentMeals = () => {
  // Mock data for recent meals
  const recentMeals: Meal[] = [
    {
      id: '1',
      name: 'Grilled Salmon with Vegetables',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
      calories: 450,
      protein: 35,
      carbs: 12,
      fat: 28,
      analyzedAt: '2 hours ago',
      confidence: 94
    },
    {
      id: '2',
      name: 'Caesar Salad with Chicken',
      image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&h=300&fit=crop',
      calories: 320,
      protein: 28,
      carbs: 8,
      fat: 22,
      analyzedAt: '5 hours ago',
      confidence: 87
    },
    {
      id: '3',
      name: 'Pasta Carbonara',
      image: 'https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcSIAj39UZkK7sAGcW5Q7k7EFcSYwMjnBJtROUVV7WHrbImgr012Irq5GP6n2h-9EJDk-lygo-j8JlReaqv-IZXYra0JkwVuk5VrAV6-nA',
      calories: 620,
      protein: 22,
      carbs: 58,
      fat: 32,
      analyzedAt: '1 day ago',
      confidence: 91
    },
    {
      id: '4',
      name: 'Avocado Toast with Eggs',
      image: 'https://images.unsplash.com/photo-1525351326368-efbb5cb6814d?w=400&h=300&fit=crop',
      calories: 380,
      protein: 16,
      carbs: 24,
      fat: 26,
      analyzedAt: '1 day ago',
      confidence: 89
    },
    {
      id: '5',
      name: 'Smoothie Bowl',
      image: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?w=400&h=300&fit=crop',
      calories: 285,
      protein: 8,
      carbs: 45,
      fat: 12,
      analyzedAt: '2 days ago',
      confidence: 85
    },
    {
      id: '6',
      name: 'Beef Stir Fry',
      image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
      calories: 540,
      protein: 42,
      carbs: 18,
      fat: 34,
      analyzedAt: '3 days ago',
      confidence: 92
    }
  ];

  return (
    <section id="recent" className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 font-bold">Recent Meal Analysis</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Track your nutritional intake and meal patterns with detailed analysis history.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentMeals.map((meal) => (
            <Card key={meal.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative">
                <img
                  src={meal.image}
                  alt={meal.name}
                  className="w-full h-full object-cover"
                />
                <Badge
                  variant="secondary"
                  className="absolute top-2 right-2 bg-background/90"
                >
                  {meal.confidence}% confidence
                </Badge>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg leading-tight">{meal.name}</CardTitle>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 mr-1" />
                  {meal.analyzedAt}
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                {/* Calories */}
                <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg">
                  <div className="flex items-center">
                    <Zap className="h-4 w-4 mr-2 text-primary" />
                    <span className="text-sm">Calories</span>
                  </div>
                  <span className="font-semibold">{meal.calories}</span>
                </div>

                {/* Macros */}
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 border rounded">
                    <p className="text-xs text-muted-foreground">Protein</p>
                    <p className="font-semibold">{meal.protein}g</p>
                  </div>
                  <div className="p-2 border rounded">
                    <p className="text-xs text-muted-foreground">Carbs</p>
                    <p className="font-semibold">{meal.carbs}g</p>
                  </div>
                  <div className="p-2 border rounded">
                    <p className="text-xs text-muted-foreground">Fat</p>
                    <p className="font-semibold">{meal.fat}g</p>
                  </div>
                </div>

                <Button variant="outline" size="sm" className="w-full">
                  <Target className="h-4 w-4 mr-2" />
                  View Details
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg">
            View All Meals
          </Button>
        </div>
      </div>
    </section>
  );
}