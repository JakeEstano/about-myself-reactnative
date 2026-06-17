import {
  ScrollView,
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { useState } from 'react';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface ProjectDetail {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  features: string[];
  role: string;
  duration: string;
  icon: string;
  image: ImageSourcePropType;
  category: string;
}

const DETAILED_PROJECTS: ProjectDetail[] = [
  {
    id: '1',
    title: 'Nicolites Montessori School — Library System',
    shortDescription: 'Digital library management & book tracking system',
    fullDescription:
      'A comprehensive library book tracking system designed for Nicolites Montessori School. Features user authentication, dashboard access, and a complete inventory management system for tracking library books and user borrowing records.',
    technologies: ['Web Application', 'Authentication', 'Database', 'Dashboard UI'],
    features: [
      'User login and authentication',
      'Book inventory tracking',
      'Borrowing records management',
      'Admin dashboard',
      'Search and filter functionality',
    ],
    role: 'Full-Stack Developer',
    duration: '3 months',
    icon: 'book.fill',
    image: require('@/assets/images/nicolites.png'),
    category: 'Web App',
  },
  {
    id: '2',
    title: 'Tuklas Nasugbu',
    shortDescription: 'Tourism & travel guide website for Nasugbu',
    fullDescription:
      'A beautiful and responsive tourism website showcasing the attractions and activities in Nasugbu, Batangas. Features a modern design with hero section, attraction listings, and a "Plan Your Visit" booking interface for tourists.',
    technologies: ['Web Design', 'Responsive UI', 'Tourism Platform', 'Booking System'],
    features: [
      'Hero section with destination highlights',
      'Tourist attraction listings',
      'Activity browsing and discovery',
      'Visit planning interface',
      'Mobile responsive design',
    ],
    role: 'UI/UX Designer & Developer',
    duration: '2 months',
    icon: 'map.fill',
    image: require('@/assets/images/tuklas.png'),
    category: 'Web Design',
  },
  {
    id: '3',
    title: 'EGGonomics — Egg Delivery Service',
    shortDescription: 'Farm-fresh egg delivery platform for customers',
    fullDescription:
      'An e-commerce platform connecting local farms with customers for farm-fresh egg delivery. Features a product catalog showcasing different egg types, quality assurance information, and a home delivery service for fresh products.',
    technologies: ['E-Commerce', 'Product Management', 'UI/UX Design', 'Web Platform'],
    features: [
      'Farm-fresh product catalog',
      'Quality and freshness information',
      'Product filtering and search',
      'Home delivery booking',
      'Customer testimonials section',
    ],
    role: 'Full-Stack Developer',
    duration: '2.5 months',
    icon: 'bag.fill',
    image: require('@/assets/images/eggonomics.png'),
    category: 'E-Commerce',
  },
];

export default function ProjectsScreen(): JSX.Element {
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';
  const themeColor = Colors[colorScheme ?? 'light'];
  const insets = useSafeAreaInsets();

  const [selectedProject, setSelectedProject] = useState<ProjectDetail | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [imageViewerVisible, setImageViewerVisible] = useState(false);
  const [selectedImageProjectId, setSelectedImageProjectId] = useState<string | null>(null);

  const cardBg = isDark ? 'rgba(255,255,255,0.05)' : '#FFFFFF';
  const cardBorder = isDark ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.07)';
  const subtleText = isDark ? 'rgba(255,255,255,0.5)' : 'rgba(0,0,0,0.45)';
  const bodyText = isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.72)';

  const handleProjectPress = (project: ProjectDetail): void => {
    setSelectedProject(project);
    setModalVisible(true);
  };

  const handleImagePress = (projectId: string): void => {
    setSelectedImageProjectId(projectId);
    setModalVisible(false);
    setImageViewerVisible(true);
  };

  const getSelectedImageProject = (): ProjectDetail | undefined =>
    DETAILED_PROJECTS.find((p) => p.id === selectedImageProjectId);

  const selectedImage = getSelectedImageProject()?.image;

  return (
    <>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.contentContainer, { paddingTop: insets.top + 16 }]}
        showsVerticalScrollIndicator={false}>

        {/* ── Section Header ──────────────────────────── */}
        <ThemedView style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Projects</ThemedText>
          <ThemedText style={[styles.sectionSubtitle, { color: subtleText }]}>
            A selection of my recent development work
          </ThemedText>
        </ThemedView>

        {/* ── Project Cards ───────────────────────────── */}
        <View style={styles.projectList}>
          {DETAILED_PROJECTS.map((project) => (
            <TouchableOpacity
              key={project.id}
              onPress={() => handleProjectPress(project)}
              activeOpacity={0.88}
              style={[styles.projectCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
              {/* Thumbnail */}
              <View style={styles.thumbnailContainer}>
                <Image source={project.image} style={styles.thumbnail} />
                {/* Category badge */}
                <View style={[styles.categoryBadge, { backgroundColor: themeColor.tint }]}>
                  <ThemedText style={styles.categoryBadgeText}>{project.category}</ThemedText>
                </View>
              </View>

              {/* Card body */}
              <View style={styles.projectCardBody}>
                <View style={styles.projectMeta}>
                  <View style={[styles.projectIconBox, { backgroundColor: `${themeColor.tint}15` }]}>
                    <IconSymbol size={18} name={project.icon} color={themeColor.tint} />
                  </View>
                  <View style={styles.projectMetaText}>
                    <ThemedText style={[styles.projectDuration, { color: subtleText }]}>
                      {project.duration} · {project.role}
                    </ThemedText>
                  </View>
                </View>

                <ThemedText style={styles.projectTitle}>{project.title}</ThemedText>
                <ThemedText style={[styles.projectDesc, { color: bodyText }]}>
                  {project.shortDescription}
                </ThemedText>

                <View style={styles.projectFooter}>
                  <View style={styles.techPreview}>
                    {project.technologies.slice(0, 2).map((tech) => (
                      <View
                        key={tech}
                        style={[
                          styles.techPill,
                          {
                            backgroundColor: isDark
                              ? 'rgba(255,255,255,0.07)'
                              : 'rgba(0,0,0,0.05)',
                          },
                        ]}>
                        <ThemedText style={[styles.techPillText, { color: subtleText }]}>
                          {tech}
                        </ThemedText>
                      </View>
                    ))}
                    {project.technologies.length > 2 && (
                      <ThemedText style={[styles.techMore, { color: subtleText }]}>
                        +{project.technologies.length - 2}
                      </ThemedText>
                    )}
                  </View>
                  <IconSymbol size={14} name="arrow.right" color={themeColor.tint} />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* ── Stats ───────────────────────────────────── */}
        <View style={styles.statsRow}>
          {[
            { icon: 'folder.fill', value: '8+', label: 'Projects' },
            { icon: 'calendar', value: '3', label: 'Years' },
            { icon: 'person.2.fill', value: '3', label: 'Clients' },
          ].map((stat) => (
            <View
              key={stat.label}
              style={[styles.statCard, { backgroundColor: cardBg, borderColor: cardBorder }]}>
              <View style={[styles.statIconBox, { backgroundColor: `${themeColor.tint}18` }]}>
                <IconSymbol size={20} name={stat.icon} color={themeColor.tint} />
              </View>
              <ThemedText style={[styles.statValue, { color: themeColor.tint }]}>
                {stat.value}
              </ThemedText>
              <ThemedText style={[styles.statLabel, { color: subtleText }]}>{stat.label}</ThemedText>
            </View>
          ))}
        </View>

        {/* ── Footer ──────────────────────────────────── */}
        <ThemedView style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
          <ThemedText style={[styles.footerText, { color: subtleText }]}>© 2026 Portfolio.</ThemedText>
        </ThemedView>
      </ScrollView>

      {/* ── Project Details Modal ────────────────────── */}
      <Modal
        visible={modalVisible}
        transparent
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalSheet, { backgroundColor: isDark ? '#1A1A1A' : '#FFFFFF' }]}>
            {/* Drag handle */}
            <View style={[styles.dragHandle, { backgroundColor: isDark ? 'rgba(255,255,255,0.15)' : 'rgba(0,0,0,0.12)' }]} />

            {selectedProject && (
              <ScrollView showsVerticalScrollIndicator={false} bounces={false}>
                {/* Modal Image */}
                <View style={styles.modalImageWrapper}>
                  <TouchableOpacity
                    onPress={() => handleImagePress(selectedProject.id)}
                    activeOpacity={0.92}>
                    <Image source={selectedProject.image} style={styles.modalHeroImage} />
                    <View style={styles.imageHint}>
                      <IconSymbol size={14} name="magnifyingglass" color="#FFFFFF" />
                      <ThemedText style={styles.imageHintText}>Tap to enlarge</ThemedText>
                    </View>
                    {/* Category badge on modal */}
                    <View style={[styles.modalCategoryBadge, { backgroundColor: themeColor.tint }]}>
                      <ThemedText style={styles.categoryBadgeText}>
                        {selectedProject.category}
                      </ThemedText>
                    </View>
                  </TouchableOpacity>

                  {/* Close — mirrors the category badge on the opposite corner */}
                  <TouchableOpacity
                    style={styles.closeBtn}
                    onPress={() => setModalVisible(false)}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                    <IconSymbol size={24} name="xmark.circle.fill" color="rgba(255,255,255,0.95)" />
                  </TouchableOpacity>
                </View>

                <View style={styles.modalBody}>
                  <ThemedText style={styles.modalTitle}>{selectedProject.title}</ThemedText>

                  {/* Role & Duration chips */}
                  <View style={styles.metaChips}>
                    <View style={[styles.metaChip, { backgroundColor: `${themeColor.tint}18` }]}>
                      <IconSymbol size={13} name="briefcase.fill" color={themeColor.tint} />
                      <ThemedText style={[styles.metaChipText, { color: themeColor.tint }]}>
                        {selectedProject.role}
                      </ThemedText>
                    </View>
                    <View style={[styles.metaChip, { backgroundColor: `${themeColor.tint}18` }]}>
                      <IconSymbol size={13} name="calendar" color={themeColor.tint} />
                      <ThemedText style={[styles.metaChipText, { color: themeColor.tint }]}>
                        {selectedProject.duration}
                      </ThemedText>
                    </View>
                  </View>

                  <ThemedText style={[styles.modalDesc, { color: bodyText }]}>
                    {selectedProject.fullDescription}
                  </ThemedText>

                  {/* Features */}
                  <ThemedText style={styles.modalSectionLabel}>Key Features</ThemedText>
                  {selectedProject.features.map((feature, i) => (
                    <View key={i} style={styles.featureRow}>
                      <View style={[styles.featureDot, { backgroundColor: themeColor.tint }]} />
                      <ThemedText style={[styles.featureText, { color: bodyText }]}>
                        {feature}
                      </ThemedText>
                    </View>
                  ))}

                  {/* Technologies */}
                  <ThemedText style={styles.modalSectionLabel}>Technologies</ThemedText>
                  <View style={styles.techGrid}>
                    {selectedProject.technologies.map((tech, i) => (
                      <View
                        key={i}
                        style={[
                          styles.techTag,
                          {
                            backgroundColor: isDark
                              ? 'rgba(255,255,255,0.08)'
                              : 'rgba(0,0,0,0.05)',
                            borderColor: cardBorder,
                          },
                        ]}>
                        <ThemedText style={[styles.techTagText, { color: bodyText }]}>
                          {tech}
                        </ThemedText>
                      </View>
                    ))}
                  </View>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>

      {/* ── Full-Screen Image Viewer ─────────────────── */}
      <Modal
        visible={imageViewerVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setImageViewerVisible(false)}>
        <View style={styles.imageViewerBg}>
          <TouchableOpacity
            style={styles.imageViewerTouchable}
            activeOpacity={1}
            onPress={() => {
              setImageViewerVisible(false);
              if (selectedProject) setModalVisible(true);
            }}>
            {selectedImage && (
              <Image source={selectedImage} style={styles.fullScreenImage} />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.imageViewerCloseBtn}
            onPress={() => {
              setImageViewerVisible(false);
              if (selectedProject) setModalVisible(true);
            }}>
            <IconSymbol size={26} name="xmark.circle.fill" color="rgba(255,255,255,0.85)" />
          </TouchableOpacity>

          <ThemedText style={styles.imageViewerHint}>Tap anywhere to go back</ThemedText>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingBottom: 8,
  },

  // ── Section Header ──
  sectionHeader: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 4,
  },
  sectionTitle: {
    fontSize: 28,
    fontWeight: '700',
    letterSpacing: -0.6,
    lineHeight: 34,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    marginBottom: 4,
  },

  // ── Project Cards ──
  projectList: {
    paddingHorizontal: 16,
    paddingTop: 16,
    gap: 14,
  },
  projectCard: {
    borderRadius: 16,
    borderWidth: 1,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.07,
    shadowRadius: 10,
    elevation: 3,
  },
  thumbnailContainer: {
    position: 'relative',
    height: 180,
  },
  thumbnail: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  categoryBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  projectCardBody: {
    padding: 16,
  },
  projectMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
  },
  projectIconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  projectMetaText: {
    flex: 1,
  },
  projectDuration: {
    fontSize: 12,
    fontWeight: '500',
  },
  projectTitle: {
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: -0.2,
    marginBottom: 5,
  },
  projectDesc: {
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 12,
  },
  projectFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  techPreview: {
    flexDirection: 'row',
    alignItems: 'center',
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
  techMore: {
    fontSize: 11,
    fontWeight: '600',
  },

  // ── Stats ──
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 20,
    gap: 10,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 18,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  statIconBox: {
    width: 42,
    height: 42,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: -0.5,
    lineHeight: 28,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 11,
    fontWeight: '500',
  },

  // ── Footer ──
  footer: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  footerText: {
    fontSize: 12,
    fontWeight: '500',
  },

  // ── Modal ──
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'flex-end',
  },
  modalSheet: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '92%',
    overflow: 'hidden',
    paddingBottom: 32,
  },
  dragHandle: {
    width: 36,
    height: 4,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: 12,
    marginBottom: 4,
  },
  modalImageWrapper: {
    position: 'relative',
  },
  modalHeroImage: {
    width: '100%',
    height: 220,
    resizeMode: 'cover',
  },
  imageHint: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingVertical: 10,
  },
  imageHintText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  modalCategoryBadge: {
    position: 'absolute',
    top: 14,
    left: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  modalBody: {
    padding: 20,
    paddingTop: 16,
  },
  closeBtn: {
    position: 'absolute',
    top: 14,
    right: 14,
    zIndex: 10,
    padding: 4,
  },
  modalTitle: {
    fontSize: 21,
    fontWeight: '700',
    letterSpacing: -0.4,
    marginBottom: 14,
    lineHeight: 28,
  },
  metaChips: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  metaChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  metaChipText: {
    fontSize: 12,
    fontWeight: '600',
  },
  modalDesc: {
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 20,
  },
  modalSectionLabel: {
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    opacity: 0.5,
    marginBottom: 10,
    marginTop: 4,
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  featureDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginTop: 7,
  },
  featureText: {
    fontSize: 13,
    lineHeight: 20,
    flex: 1,
  },
  techGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },
  techTag: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
  },
  techTagText: {
    fontSize: 12,
    fontWeight: '500',
  },

  // ── Image Viewer ──
  imageViewerBg: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.96)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageViewerTouchable: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  fullScreenImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
  },
  imageViewerCloseBtn: {
    position: 'absolute',
    top: 48,
    right: 20,
    zIndex: 10,
    padding: 6,
  },
  imageViewerHint: {
    position: 'absolute',
    bottom: 36,
    fontSize: 12,
    color: 'rgba(255,255,255,0.5)',
  },
});