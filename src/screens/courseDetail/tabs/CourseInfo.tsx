import {decode} from 'html-entities';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import HtmlView from '../../../components/HtmlView';
import Colors from '../../../constants/Colors';
import FontSizes from '../../../constants/FontSizes';

function CourseInfo({course}: any) {
  return (
    <View style={styles.container}>
      <ScrollView style={{flex: 1}} showsVerticalScrollIndicator={false}>
        <View style={{flex: 1, minHeight: '100%'}}>
          <View style={styles.aboutSection}>
            <Text style={styles.courseMainTitle}>
              {decode(course?.title.rendered)}
            </Text>

            <HtmlView value={course?.content.rendered} />
          </View>
          {/* <View style={styles.feedbackSection}>
            <View style={styles.feedbackHeader}>
              <Text style={styles.feedbackTitle}>Student Feedback</Text>
            </View>
            <View style={{marginBottom: 16, gap: 16}}>
              <FeedbackCard />
              <TouchableOpacity onPress={() => {}}>
                <Text
                  style={{
                    color: Colors.primary,
                    alignSelf: 'center',
                    fontWeight: '500',
                  }}>
                  View All Feedback
                </Text>
              </TouchableOpacity>
            </View>
          </View> */}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 16,
  },
  aboutSection: {
    gap: 16,
    padding: 16,
  },
  courseMainTitle: {
    fontSize: FontSizes.xlarge,
    color: Colors.black,
    fontWeight: '500',
    textAlign: 'center',
  },
  aboutTitle: {
    fontSize: FontSizes.medium,
    fontWeight: 'bold',
  },
  contentSection: {
    flex: 1,
  },
  contentTitleHeader: {
    fontSize: FontSizes.large,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  contentItem: {
    backgroundColor: Colors.white,
    padding: 16,
    borderWidth: 1,
    borderColor: Colors.ghostWhite,
    borderRadius: 8,
    marginBottom: 10,
    gap: 8,
  },
  contentNumber: {
    fontSize: FontSizes.medium,
    fontWeight: 'bold',
    marginRight: 10,
    color: Colors.black,
  },
  contentTitle: {
    flex: 1,
    fontSize: FontSizes.medium,
    fontWeight: '500',
    color: Colors.black,
  },
  feedbackSection: {
    flex: 1,
    backgroundColor: Colors.cloudNormal,
    paddingVertical: 24,
    paddingHorizontal: 16,
    gap: 12,
  },
  feedbackHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  feedbackTitle: {
    fontSize: FontSizes.medium,
    fontWeight: '700',
    color: Colors.primary,
  },
  rating: {
    fontSize: FontSizes.medium,
    fontWeight: '700',
    color: '#ECAB14',
  },
});

export default CourseInfo;
