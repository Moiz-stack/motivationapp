import { View, Text, StyleSheet, TouchableOpacity, Alert, Platform, Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Info, Heart, Star, Coffee, Github } from 'lucide-react-native';

export default function Settings() {
  const handleAbout = () => {
    Alert.alert(
      'About Daily Motivation',
      'A minimalist app designed to inspire you with carefully curated motivational quotes. All quotes are stored locally for offline access.\n\nVersion 1.0.0\n\nBuilt with ❤️ using React Native & Expo',
      [{ text: 'Got it!' }]
    );
  };

  const handleFeedback = () => {
    Alert.alert(
      'Share Feedback',
      'We\'d love to hear from you! Your feedback helps us make the app better.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Feedback', onPress: () => console.log('Feedback feature coming soon!') }
      ]
    );
  };

  const handleRate = () => {
    Alert.alert(
      'Rate the App',
      'If you\'re enjoying Daily Motivation, please consider rating us on the App Store!',
      [
        { text: 'Maybe Later', style: 'cancel' },
        { text: 'Rate Now', onPress: () => console.log('Rating feature coming soon!') }
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.appIconContainer}>
          <Heart size={32} color="#FFFFFF" />
        </View>
        <Text style={styles.appName}>Daily Motivation</Text>
        <Text style={styles.tagline}>Simple • Inspiring • Offline</Text>
        <View style={styles.versionBadge}>
          <Text style={styles.versionText}>v1.0.0</Text>
        </View>
      </View>

      <View style={styles.content}>
        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>What makes us special</Text>
          <View style={styles.featuresList}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Star size={16} color="#F59E0B" />
              </View>
              <Text style={styles.featureText}>30+ handpicked motivational quotes</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Coffee size={16} color="#8B5CF6" />
              </View>
              <Text style={styles.featureText}>Works completely offline</Text>
            </View>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Heart size={16} color="#EF4444" />
              </View>
              <Text style={styles.featureText}>Clean, distraction-free design</Text>
            </View>
          </View>
        </View>

        {/* Settings Cards */}
        <View style={styles.cardsContainer}>
          <TouchableOpacity style={styles.card} onPress={handleAbout}>
            <View style={styles.cardLeft}>
              <View style={[styles.cardIcon, { backgroundColor: '#EEF2FF' }]}>
                <Info size={20} color="#6366F1" />
              </View>
              <View>
                <Text style={styles.cardTitle}>About this app</Text>
                <Text style={styles.cardSubtitle}>Learn more about Daily Motivation</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={handleRate}>
            <View style={styles.cardLeft}>
              <View style={[styles.cardIcon, { backgroundColor: '#FEF3C7' }]}>
                <Star size={20} color="#F59E0B" />
              </View>
              <View>
                <Text style={styles.cardTitle}>Rate the app</Text>
                <Text style={styles.cardSubtitle}>Help others discover inspiration</Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.card} onPress={handleFeedback}>
            <View style={styles.cardLeft}>
              <View style={[styles.cardIcon, { backgroundColor: '#ECFDF5' }]}>
                <Heart size={20} color="#10B981" />
              </View>
              <View>
                <Text style={styles.cardTitle}>Send feedback</Text>
                <Text style={styles.cardSubtitle}>Share your thoughts with us</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Made with passion for daily inspiration
          </Text>
          <Text style={styles.footerSubtext}>
            Thank you for choosing Daily Motivation ✨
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
  appIconContainer: {
    width: 72,
    height: 72,
    borderRadius: 20,
    backgroundColor: '#6366F1',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    shadowColor: '#6366F1',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  appName: {
    fontSize: 24,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  tagline: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 16,
  },
  versionBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  versionText: {
    fontSize: 12,
    color: '#6B7280',
    fontWeight: '500',
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 32,
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
    textAlign: 'center',
  },
  featuresList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F8FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  featureText: {
    fontSize: 14,
    color: '#374151',
    fontWeight: '500',
    flex: 1,
  },
  cardsContainer: {
    gap: 12,
    marginBottom: 32,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  cardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  cardTitle: {
    fontSize: 16,
    color: '#111827',
    fontWeight: '600',
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#6B7280',
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    paddingTop: 20,
  },
  footerText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 8,
    fontWeight: '500',
  },
  footerSubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});