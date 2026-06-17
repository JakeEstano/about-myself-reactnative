import { StyleSheet, TouchableOpacity, Alert, View, Linking, ScrollView } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { Image } from 'expo-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Skill {
  id: string;
  name: string;
  icon: string;
}

const SKILLS: Skill[] = [
  { id: '1', name: 'React Native', icon: 'square.grid.2x2' },
  { id: '2', name: 'TypeScript', icon: 'text.badge.xmark' },
  { id: '3', name: 'React', icon: 'waveform.circle' },
  { id: '4', name: 'JavaScript', icon: 'curlybraces' },
  { id: '5', name: 'UI/UX Design', icon: 'paintpalette' },
  { id: '6', name: 'Mobile Dev', icon: 'iphone' },
];

interface Experience {
  id: string;
  title: string;
  description: string;
  tech: string[];
}

const EXPERIENCES: Experience[] = [
  {
    id: '1',
    title: 'Nicolites Montessori School — Library System',
    description:
      'Comprehensive library management system with user authentication, borrowing records, and admin dashboard.',
    tech: ['Web App', 'Authentication', 'Database'],
  },
  {
    id: '2',
    title: 'Tuklas Nasugbu',
    description:
      'Tourism and travel guide website showcasing Nasugbu, Batangas with attraction listings and visit planning.',
    tech: ['Web Design', 'Tourism Platform', 'Responsive UI'],
  },
  {
    id: '3',
    title: 'EGGonomics — Egg Delivery Service',
    description:
      'Farm-fresh egg delivery platform connecting local farmers with customers, featuring product catalog and home delivery.',
    tech: ['E-Commerce', 'UI/UX Design', 'Product Mgmt'],
  },
];

const CONTACT_LINKS = [
  {
    label: 'Email',
    icon: 'envelope.fill' as const,
    value: 'estano.jake.r@gmail.com',
    action: () => Linking.openURL('mailto:estano.jake.r@gmail.com'),
  },
  {
    label: 'LinkedIn',
    icon: 'person.crop.square.fill' as const,
    value: 'linkedin.com/in/estanojake',
    action: () => Linking.openURL('https://www.linkedin.com/in/estanojake'),
  },
  {
    label: 'GitHub',
    icon: 'chevron.left.forwardslash.chevron.right' as const,
    value: 'github.com/JakeEstano',
    action: () => Linking.openURL('https://github.com/JakeEstano'),
  },
];

export default function PortfolioScreen(): JSX.Element {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const themeColor = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();

  const cardBg = isDark ? 'rgba(255,255,255,0.05)' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.07)';
  const subtleText = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)';
  const bodyText = isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.72)';

  const handleContactPress = (): void => {
    Alert.alert('Get in Touch', 'Choose a way to connect:', [
      { text: 'Email', onPress: CONTACT_LINKS[0].action },
      { text: 'LinkedIn', onPress: CONTACT_LINKS[1].action },
      { text: 'GitHub', onPress: CONTACT_LINKS[2].action },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={[styles.contentContainer, { paddingTop: insets.top + 16 }]}
      showsVerticalScrollIndicator={false}>

      {/* ── Profile Card ────────────────────────────── */}
      <ThemedView style={[styles.profileCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <View style={styles.avatarWrapper}>
          <Image
            source={require('@/assets/images/profile.png')}
            style={[styles.avatar, { borderColor: isDark ? '#1A1A1A' : '#FFFFFF' }]}
          />
          <View style={[styles.avatarRing, { borderColor: themeColor.tint }]} />
        </View>

        <ThemedText style={styles.name}>Jake Estaño</ThemedText>
        <ThemedText style={[styles.title, { color: themeColor.tint }]}>
          Full-Stack Mobile Developer
        </ThemedText>

        <View style={styles.locationRow}>
          <IconSymbol size={13} name="mappin.and.ellipse" color={subtleText} />
          <ThemedText style={[styles.locationText, { color: subtleText }]}>
            Nasugbu, Batangas
          </ThemedText>
        </View>
      </ThemedView>

      {/* ── About ───────────────────────────────────── */}
      <ThemedView style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.cardHeaderDot, { backgroundColor: themeColor.tint }]} />
          <ThemedText style={styles.cardTitle}>About</ThemedText>
        </View>
        <ThemedText style={[styles.bodyText, { color: bodyText }]}>
          Aspiring Business Analytics professional and 3rd-year BS Information Technology student at
          Batangas State University. Passionate about data-driven solutions and mobile development
          with expertise in React Native and TypeScript.
        </ThemedText>
      </ThemedView>

      {/* ── Skills ──────────────────────────────────── */}
      <ThemedView style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.cardHeaderDot, { backgroundColor: themeColor.tint }]} />
          <ThemedText style={styles.cardTitle}>Skills</ThemedText>
        </View>
        <View style={styles.skillsGrid}>
          {SKILLS.map((skill) => (
            <View
              key={skill.id}
              style={[
                styles.skillChip,
                {
                  backgroundColor: isDark
                    ? 'rgba(255,255,255,0.06)'
                    : `${themeColor.tint}12`,
                  borderColor: isDark ? 'rgba(255,255,255,0.1)' : `${themeColor.tint}30`,
                },
              ]}>
              <IconSymbol size={14} name={skill.icon} color={themeColor.tint} />
              <ThemedText style={[styles.skillLabel, { color: isDark ? '#E8E8E8' : '#1A1A1A' }]}>
                {skill.name}
              </ThemedText>
            </View>
          ))}
        </View>
      </ThemedView>

      {/* ── Experience ──────────────────────────────── */}
      <ThemedView style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.cardHeaderDot, { backgroundColor: themeColor.tint }]} />
          <ThemedText style={styles.cardTitle}>Experience</ThemedText>
        </View>

        {EXPERIENCES.map((exp, index) => (
          <View key={exp.id} style={styles.expItem}>
            {/* Timeline spine */}
            <View style={styles.timelineColumn}>
              <View style={[styles.timelineDot, { backgroundColor: themeColor.tint }]} />
              {index < EXPERIENCES.length - 1 && (
                <View style={[styles.timelineLine, { backgroundColor: cardBorder }]} />
              )}
            </View>

            <View style={styles.expContent}>
              <ThemedText style={styles.expTitle}>{exp.title}</ThemedText>
              <ThemedText style={[styles.expDesc, { color: bodyText }]}>
                {exp.description}
              </ThemedText>
              <View style={styles.techRow}>
                {exp.tech.map((t) => (
                  <View
                    key={t}
                    style={[
                      styles.techPill,
                      { backgroundColor: isDark ? 'rgba(255,255,255,0.07)' : 'rgba(0,0,0,0.05)' },
                    ]}>
                    <ThemedText style={[styles.techPillText, { color: subtleText }]}>{t}</ThemedText>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ))}
      </ThemedView>

      {/* ── Contact ─────────────────────────────────── */}
      <ThemedView style={[styles.card, { backgroundColor: cardBg, borderColor: cardBorder }]}>
        <View style={styles.cardHeader}>
          <View style={[styles.cardHeaderDot, { backgroundColor: themeColor.tint }]} />
          <ThemedText style={styles.cardTitle}>Contact</ThemedText>
        </View>

        <View style={styles.contactLinks}>
          {CONTACT_LINKS.map((link) => (
            <TouchableOpacity
              key={link.label}
              style={[styles.contactRow, { borderColor: cardBorder }]}
              onPress={link.action}
              activeOpacity={0.7}>
              <View style={[styles.contactIconBox, { backgroundColor: `${themeColor.tint}18` }]}>
                <IconSymbol size={16} name={link.icon} color={themeColor.tint} />
              </View>
              <View style={styles.contactTextGroup}>
                <ThemedText style={[styles.contactLabel, { color: subtleText }]}>
                  {link.label}
                </ThemedText>
                <ThemedText style={styles.contactValue}>{link.value}</ThemedText>
              </View>
              <IconSymbol size={14} name="chevron.right" color={subtleText} />
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.connectButton, { backgroundColor: themeColor.tint }]}
          onPress={handleContactPress}
          activeOpacity={0.85}>
          <IconSymbol size={18} name="envelope.fill" color="#FFFFFF" />
          <ThemedText style={styles.connectButtonText}>Let's Connect</ThemedText>
        </TouchableOpacity>
      </ThemedView>

      {/* ── Footer ──────────────────────────────────── */}
      <ThemedView style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
        <ThemedText style={[styles.footerText, { color: subtleText }]}>
          © 2026 Jake Estaño · IT Student & Developer
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 8,
  },

  // ── Profile Card ──
  profileCard: {
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 24,
    paddingHorizontal: 20,
    paddingBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  avatarWrapper: {
    position: 'relative',
    marginBottom: 14,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
  },
  avatarRing: {
    position: 'absolute',
    top: -5,
    left: -5,
    width: 106,
    height: 106,
    borderRadius: 53,
    borderWidth: 1.5,
    opacity: 0.4,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: -0.5,
    lineHeight: 32,
    marginBottom: 4,
    textAlign: 'center',
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 0.2,
    marginBottom: 10,
    textAlign: 'center',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginBottom: 0,
  },
  locationText: {
    fontSize: 13,
    fontWeight: '500',
  },

  // ── Generic Card ──
  card: {
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 16,
    borderWidth: 1,
    paddingHorizontal: 18,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 14,
  },
  cardHeaderDot: {
    width: 4,
    height: 18,
    borderRadius: 2,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  bodyText: {
    fontSize: 14,
    lineHeight: 22,
  },

  // ── Skills ──
  skillsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  skillChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 30,
    borderWidth: 1,
  },
  skillLabel: {
    fontSize: 13,
    fontWeight: '500',
  },

  // ── Experience Timeline ──
  expItem: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 20,
  },
  timelineColumn: {
    alignItems: 'center',
    width: 12,
    paddingTop: 5,
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  timelineLine: {
    width: 1.5,
    flex: 1,
    marginTop: 4,
    minHeight: 20,
  },
  expContent: {
    flex: 1,
    paddingBottom: 4,
  },
  expTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
    letterSpacing: -0.1,
  },
  expDesc: {
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 8,
  },
  techRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  techPill: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 6,
  },
  techPillText: {
    fontSize: 11,
    fontWeight: '500',
  },

  // ── Contact ──
  contactLinks: {
    gap: 2,
    marginBottom: 18,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    gap: 12,
  },
  contactIconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contactTextGroup: {
    flex: 1,
  },
  contactLabel: {
    fontSize: 11,
    fontWeight: '500',
    marginBottom: 1,
  },
  contactValue: {
    fontSize: 13,
    fontWeight: '500',
  },
  connectButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 14,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  connectButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.2,
  },

  // ── Footer ──
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    paddingHorizontal: 20,
  },
  footerText: {
    fontSize: 12,
    textAlign: 'center',
  },
});