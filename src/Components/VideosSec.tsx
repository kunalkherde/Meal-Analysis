import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../modules/ui/card';
import { Badge } from '../modules/ui/badge';
import { Button } from '../modules/ui/button';
import { Clock, Eye, Play } from 'lucide-react';

// Define the Video type
interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  category: string;
  description: string;
}

export const VideosSection: React.FC = () => {
  const videos: Video[] = [
    {
      id: '1',
      title: 'Understanding Macronutrients: Complete Guide',
      thumbnail: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400&h=225&fit=crop',
      duration: '12:34',
      views: '125K',
      category: 'Education',
      description: 'Learn about proteins, carbs, and fats in your daily diet',
    },
    {
      id: '2',
      title: 'Meal Prep for Beginners: 5 Easy Recipes',
      thumbnail: 'https://images.unsplash.com/photo-1547496502-affa22d38842?w=400&h=225&fit=crop',
      duration: '18:45',
      views: '89K',
      category: 'Cooking',
      description: 'Simple meal prep strategies for busy weekdays',
    },
    {
      id: '3',
      title: 'Reading Nutrition Labels Like a Pro',
      thumbnail: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=225&fit=crop',
      duration: '8:22',
      views: '203K',
      category: 'Education',
      description: 'Decode food labels and make informed choices',
    },
    {
      id: '4',
      title: 'Plant-Based Protein Sources Explained',
      thumbnail: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=225&fit=crop',
      duration: '15:17',
      views: '156K',
      category: 'Nutrition',
      description: 'Complete guide to vegetarian and vegan proteins',
    },
    {
      id: '5',
      title: 'Portion Control: Visual Guide to Serving Sizes',
      thumbnail: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&h=225&fit=crop',
      duration: '10:55',
      views: '74K',
      category: 'Health',
      description: 'Learn proper portion sizes without weighing food',
    },
    {
      id: '6',
      title: 'Healthy Snacks for Weight Management',
      thumbnail: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400&h=225&fit=crop',
      duration: '14:28',
      views: '92K',
      category: 'Health',
      description: 'Nutritious snacks that support your goals',
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Education':
        return 'bg-blue-100 text-blue-800';
      case 'Cooking':
        return 'bg-orange-100 text-orange-800';
      case 'Nutrition':
        return 'bg-green-100 text-green-800';
      case 'Health':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <section id="videos" className="py-16 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="mb-4 mt-5">Nutrition & Cooking Videos</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Learn from our expert-curated video content covering nutrition basics, 
            meal preparation, and healthy eating strategies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-video relative group cursor-pointer">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="bg-white/90 rounded-full p-3">
                    <Play className="h-8 w-8 text-black ml-1" />
                  </div>
                </div>

                {/* Duration Badge */}
                <Badge className="absolute bottom-2 right-2 bg-black/70 text-white">
                  {video.duration}
                </Badge>

                {/* Category Badge */}
                <Badge 
                  className={`absolute top-2 left-2 ${getCategoryColor(video.category)}`}
                  variant="secondary"
                >
                  {video.category}
                </Badge>
              </div>
              
              <CardHeader className="pb-3">
                <CardTitle className="text-lg leading-tight line-clamp-2">
                  {video.title}
                </CardTitle>
                <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Eye className="h-4 w-4 mr-1" />
                    {video.views}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {video.duration}
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {video.description}
                </p>

                <Button variant="outline" size="sm" className="w-full">
                  Watch Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button size="lg">
            Browse All Videos
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideosSection;
