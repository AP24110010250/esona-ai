import { useEffect, useState } from 'react';
import { Sparkles, MessageCircle } from 'lucide-react';
import type { Page, MoodRecord } from '../types';
import { supabase } from '../lib/supabase';

const YT_API_KEY = 'AIzaSyAeBWSuosylyf-hX3ZiYrIWFnmsnRIrV00';

interface ReportPageProps {
  onNavigate: (page: Page) => void;
  moodId: string | null;
}

export function ReportPage({ onNavigate, moodId }: ReportPageProps) {
  const [mood, setMood] = useState<MoodRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMood();
    // eslint-disable-next-line
  }, [moodId]);

  const loadMood = async () => {
    if (!moodId) {
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('mood_records')
      .select('*')
      .eq('id', moodId)
      .maybeSingle();

    if (error) {
      console.error('Error loading mood:', error);
    } else if (data) {
      setMood(data);
    }
    setLoading(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 75) return 'text-green-600';
    if (score >= 50) return 'text-blue-600';
    return 'text-orange-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 75) return 'bg-green-100';
    if (score >= 50) return 'bg-blue-100';
    return 'bg-orange-100';
  };

  // ----------- Accurate mood-based music suggestion from YouTube -------------
  const playRelaxingMusic = async () => {
    // Use the detected mood label in the search
    let moodLabel = mood?.mood_type ?? "relaxing";
    // "Energetic and positive music", etc.
    let moodQuery = `${moodLabel} music`;

    // Optional: Add context based on score/energy
    if (mood?.mood_score !== undefined && mood.mood_score < 60) {
      moodQuery += " uplifting happy";
    } else if (mood?.energy_level && mood.energy_level.toLowerCase() === "high") {
      moodQuery += " energetic motivational";
    }

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=1&q=${encodeURIComponent(moodQuery)}&key=${YT_API_KEY}`
    );
    const data = await response.json();
    if (data.items && data.items.length > 0) {
      window.open(`https://www.youtube.com/watch?v=${data.items[0].id.videoId}`, '_blank');
    } else {
      alert("No suggestion found!");
    }
  };
  // ---------------------------------------------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-50">
        <p className="text-gray-600 text-xl">Loading your mood report...</p>
      </div>
    );
  }

  if (!mood) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-50 to-cyan-50">
        <p className="text-gray-600 text-xl mb-4">No Mood Report Found</p>
        <p className="mb-6 text-gray-500">Start by recording your mood to see your report.</p>
        <button
          onClick={() => onNavigate('record')}
          className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
        >
          Start Recording
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-cyan-50 py-12 px-4">
      <button
        onClick={() => onNavigate('home')}
        className="text-teal-600 hover:text-teal-700 font-medium mb-8 transition-colors"
      >
        ← Back to Home
      </button>
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl shadow-xl p-12 mb-12">
          <div className="flex flex-row items-center mb-10">
            <Sparkles className="w-12 h-12 text-teal-500 mr-6" />
            <h2 className="text-4xl font-bold text-gray-900">
              Your Mood Report
            </h2>
          </div>
          <p className="mb-8 text-xl text-gray-700">
            Here's your emotional summary based on the tone, pitch, and energy of your voice.
          </p>
          <div className={`rounded-lg py-3 px-5 mb-6 font-semibold text-lg ${getScoreBgColor(mood.mood_score)} ${getScoreColor(mood.mood_score)}`}>
            Mood Detected: {mood.mood_type} <br />
            Mood Score: {mood.mood_score} / 100 <br />
            Energy Level: {mood.energy_level}
          </div>
          <div className="mb-8 text-gray-600 text-lg">
            AI Insight: <span className="italic">"{mood.ai_insight}"</span>
          </div>
          <div className="flex space-x-4 mt-10">
            <button
              onClick={() => onNavigate('suggestions')}
              className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-xl p-6 transition-all transform hover:scale-105 shadow-lg"
            >
              Get Calming Suggestions
            </button>
            <button
              onClick={playRelaxingMusic}
              className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl p-6 transition-all transform hover:scale-105 shadow-lg"
            >
              Play Relaxing Music
            </button>
            <button
              onClick={() => onNavigate('record')}
              className="bg-teal-500 hover:bg-teal-600 text-white rounded-xl p-6 transition-all transform hover:scale-105 shadow-lg"
            >
              Talk Again
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
