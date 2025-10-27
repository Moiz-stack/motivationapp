import { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Platform } from 'react-native';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import * as Clipboard from 'expo-clipboard';
import { RefreshCw, Copy, Sparkles } from 'lucide-react-native';
import { StatusBar } from 'expo-status-bar';
import { motivationalQuotes, Quote } from '@/data/quotes';

const { width } = Dimensions.get('window');

export default function DailyMotivation() {
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);

  const [fontsLoaded] = useFonts({
    'Inter-Regular': Inter_400Regular,
    'Inter-Medium': Inter_500Medium,
    'Inter-SemiBold': Inter_600SemiBold,
  });

  const getRandomQuote = useCallback((): Quote => {
    const randomIndex = Math.floor(Math.random() * motivationalQuotes.length);
    return motivationalQuotes[randomIndex];
  }, []);

  const handleNextQuote = useCallback(() => {
    if (isLoading) return;
    
    setIsLoading(true);
    
    setTimeout(() => {
      let newQuote = getRandomQuote();
      // Ensure we don't get the same quote twice in a row
      while (currentQuote && newQuote.text === currentQuote.text && motivationalQuotes.length > 1) {
        newQuote = getRandomQuote();
      }
      setCurrentQuote(newQuote);
      setIsLoading(false);
    }, 300);
  }, [currentQuote, getRandomQuote, isLoading]);

  const handleCopyQuote = useCallback(async () => {
    if (!currentQuote || copyFeedback) return;
    
    try {
      const fullQuote = `"${currentQuote.text}" — ${currentQuote.author}`;
      await Clipboard.setStringAsync(fullQuote);
      setCopyFeedback(true);
      setTimeout(() => setCopyFeedback(false), 2000);
    } catch (error) {
      console.error('Failed to copy quote:', error);
    }
  }, [currentQuote, copyFeedback]);

  useEffect(() => {
    if (motivationalQuotes.length > 0) {
      setCurrentQuote(getRandomQuote());
    }
  }, [getRandomQuote]);

  if (!fontsLoaded || !currentQuote) {
    return (
      <View style={styles.loadingContainer}>
        <StatusBar style="dark" />
        <View style={styles.loadingContent}>
          <Sparkles size={32} color="#6366F1" />
          <Text style={styles.loadingText}>Loading inspiration...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerIcon}>
          <Sparkles size={24} color="#6366F1" />
        </View>
        <Text style={styles.headerTitle}>Daily Motivation</Text>
        <Text style={styles.headerSubtitle}>Find your daily dose of inspiration</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        {/* Quote Card */}
        <View style={styles.quoteContainer}>
          <View style={styles.quoteIconContainer}>
            <Text style={styles.quoteIcon}>"</Text>
          </View>
          
          <Text style={styles.quoteText}>
            {currentQuote.text}
          </Text>
          
          <View style={styles.authorContainer}>
            <View style={styles.authorLine} />
            <Text style={styles.authorText}>
              {currentQuote.author}
            </Text>
            <View style={styles.authorLine} />
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.copyButton]} 
            onPress={handleCopyQuote}
            activeOpacity={0.7}
            disabled={copyFeedback}
          >
            <Copy size={18} color={copyFeedback ? "#10B981" : "#6B7280"} />
            <Text style={[styles.buttonText, copyFeedback && styles.successText]}>
              {copyFeedback ? 'Copied!' : 'Copy'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.button, styles.nextButton]} 
            onPress={handleNextQuote}
            activeOpacity={0.7}
            disabled={isLoading}
          >
            <RefreshCw 
              size={18} 
              color="#FFFFFF"
              style={[isLoading && styles.rotatingIcon]} 
            />
            <Text style={styles.nextButtonText}>
              {isLoading ? 'Loading' : 'Next Quote'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Quote Counter */}
        <View style={styles.counterContainer}>
          <Text style={styles.counterText}>
            {motivationalQuotes.length} inspiring quotes available
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingContent: {
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
    marginTop: 12,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 24,
    paddingBottom: 32,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#EEF2FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#111827',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: '#6B7280',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
    justifyContent: 'center',
  },
  quoteContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 32,
    marginBottom: 32,
    shadowColor: '#6366F1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    position: 'relative',
  },
  quoteIconContainer: {
    position: 'absolute',
    top: -8,
    left: 24,
    backgroundColor: '#6366F1',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  quoteIcon: {
    fontSize: 24,
    fontFamily: 'Inter-SemiBold',
    color: '#FFFFFF',
    marginTop: -4,
  },
  quoteText: {
    fontSize: 18,
    fontFamily: 'Inter-Regular',
    color: '#1F2937',
    lineHeight: 28,
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  authorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  authorLine: {
    height: 1,
    backgroundColor: '#E5E7EB',
    flex: 1,
    maxWidth: 40,
  },
  authorText: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: '#6366F1',
    marginHorizontal: 16,
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    flex: 1,
    gap: 8,
  },
  copyButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  nextButton: {
    backgroundColor: '#6366F1',
    shadowColor: '#6366F1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    fontSize: 15,
    fontFamily: 'Inter-Medium',
    color: '#6B7280',
  },
  successText: {
    color: '#10B981',
  },
  nextButtonText: {
    fontSize: 15,
    fontFamily: 'Inter-Medium',
    color: '#FFFFFF',
  },
  rotatingIcon: {
    transform: [{ rotate: '180deg' }],
  },
  counterContainer: {
    alignItems: 'center',
    paddingTop: 16,
  },
  counterText: {
    fontSize: 12,
    fontFamily: 'Inter-Regular',
    color: '#9CA3AF',
    textAlign: 'center',
  },
});