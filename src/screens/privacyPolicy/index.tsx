import React from 'react';
import {ScrollView, Text, View, StyleSheet, Linking} from 'react-native';
import Colors from '../../constants/Colors';

const PrivacyPolicy = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>EdooSmart Privacy Policy</Text>
        <Text style={styles.subtitle}>Last updated: January 31, 2025</Text>
        <Text style={styles.text}>
          This Privacy Policy describes Our policies and procedures on the
          collection, use and disclosure of Your information when You use the
          Service and tells You about Your privacy rights and how the law
          protects You.
        </Text>
        <Text style={styles.text}>
          We use Your Personal data to provide and improve the Service. By using
          the Service, You agree to the collection and use of information in
          accordance with this Privacy Policy.
        </Text>
        {/* Our Privacy Principles */}
        <Text style={styles.heading}>Our Privacy Principles</Text>
        <Text style={styles.text}>At EdooSmart, we are committed to:</Text>
        <Text style={styles.listItem}>
          • Protecting your privacy and ensuring your data is handled securely.
        </Text>
        <Text style={styles.listItem}>
          • Not selling your personal data to third parties.
        </Text>
        <Text style={styles.listItem}>
          • Providing you control over your personal information through account
          settings.
        </Text>
        <Text style={styles.listItem}>
          • Taking extra precautions for children’s data protection.
        </Text>
        <Text style={styles.listItem}>
          • Being transparent about how we use and share data.
        </Text>
        {/* Interpretation and Definitions */}
        <Text style={styles.heading}>Interpretation and Definitions</Text>
        <Text style={styles.subheading}>Interpretation</Text>
        <Text style={styles.text}>
          The words of which the initial letter is capitalized have meanings
          defined under the following conditions. The following definitions
          shall have the same meaning regardless of whether they appear in
          singular or in plural.
        </Text>
        <Text style={styles.subheading}>Definitions</Text>
        <Text style={styles.text}>
          For the purposes of this Privacy Policy:
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Account</Text> means a unique account
          created for You to access our Service or parts of our Service.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Affiliate</Text> means an entity that
          controls, is controlled by or is under common control with a party,
          where "control" means ownership of 50% or more of the shares,
          equityinterest or other securities entitled to vote for election of
          directors or other managing authority.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Application</Text> refers to
          EdooSmart, the software program provided by the Company.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Company</Text> (referred to as either
          "the Company", "We", "Us" or "Our" in this Agreement) refers to
          EdooSmart Pty Ltd, U33, 37 Campbell Street, Parramatta, NSW 2150.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Country</Text> refers to: New South
          Wales, Australia
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Device</Text> means any device that
          can access the Service such as a computer, a cellphone or a digital
          tablet.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Personal Data</Text> is any
          information that relates to an identified or identifiable individual.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Service</Text> refers to the
          Application.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Service Provider</Text> means any
          natural or legal person who processes the data on behalf of the
          Company. It refers to third-party companies or individuals employed by
          the Company to facilitate the Service, to provide the Service on
          behalf of the Company, to perform services related to the Service or
          to assist the Company in analyzing how the Service is used.
        </Text>
        <Text style={styles.listItem}>
          •{' '}
          <Text style={styles.textBold}>Third-party Social Media Service</Text>{' '}
          refers to any website or any social network website through which a
          User can log in or create an account to use the Service.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>Usage Data</Text> refers to data
          collected automatically, either generated by the use of theService or
          from the Service infrastructure itself (for example, the duration of a
          page visit).
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>You</Text> means the individual
          accessing or using the Service, or the company, or other legal entity
          on behalf of which such individual is accessing or using the Service,
          as applicable.
        </Text>
        {/* Collecting and Using Your Personal Data */}
        <Text style={styles.heading}>
          Collecting and Using Your Personal Data
        </Text>
        <Text style={styles.subheading}>Types of Data Collected</Text>
        <Text style={styles.subheading}>Personal Data</Text>
        <Text style={styles.text}>
          While using Our Service, We may ask You to provide Us with certain
          personally identifiable information that can be used to contact or
          identify You. Personally identifiable information may include, but is
          not limited to:
        </Text>
        <Text style={styles.listItem}>• Email address</Text>
        <Text style={styles.listItem}>• First name and last name</Text>
        <Text style={styles.listItem}>• Phone number</Text>
        <Text style={styles.listItem}>
          • Address, State, Province, ZIP/Postal code, City
        </Text>
        <Text style={styles.listItem}>• Usage Data</Text>
        {/* Usage Data */}
        <Text style={styles.subheading}>Usage Data</Text>
        <Text style={styles.text}>
          Usage Data is collected automatically when using the Service.
        </Text>
        <Text style={styles.text}>
          Usage Data may include information such as Your Device's Internet
          Protocol address (e.g. IPaddress), browser type, browser version, the
          pages of our Service that You visit, the time and date of Your visit,
          the time spent on those pages, unique device identifiers and other
          diagnostic data.
        </Text>
        <Text style={styles.text}>
          When You access the Service by or through a mobile device, We may
          collect certain information automatically, including, but not limited
          to, the type of mobile device You use, Your mobile device unique ID,
          the IP address of Your mobile device, Your mobile operating system,
          the type of mobile Internet browser You use, unique device identifiers
          and other diagnostic data.
        </Text>
        <Text style={styles.text}>
          We may also collect information that Your browser sends whenever You
          visit our Service orwhen You access the Service by or through a mobile
          device.
        </Text>
        {/* Information from Third-Party Social Media Services */}
        <Text style={styles.subheading}>
          Information from Third-Party Social Media Services
        </Text>
        <Text style={styles.text}>
          The Company allows You to create an account and log in to use the
          Service through the following Third-party Social Media Services:
        </Text>
        <Text style={styles.listItem}>• Google</Text>
        <Text style={styles.listItem}>• Facebook</Text>
        <Text style={styles.listItem}>• Instagram</Text>
        <Text style={styles.listItem}>• Twitter</Text>
        <Text style={styles.listItem}>• LinkedIn</Text>
        <Text style={styles.text}>
          If You decide to register through or otherwise grant us access to a
          Third-Party Social Media Service, We may collect Personal data that is
          already associated with Your Third-Party Social Media Service's
          account, such as Your name, Your email address, Your activities or
          Your contact list associated with that account.
        </Text>
        <Text style={styles.text}>
          You may also have the option of sharing additional information with
          the Company through Your Third-Party Social Media Service's account.
          If You choose to provide such information and Personal Data, during
          registration or otherwise, You are giving the Company permission to
          use, share, and store it in a manner consistent with this Privacy
          Policy.
        </Text>
        {/* Use of Your Personal Data */}
        <Text style={styles.subheading}>Use of Your Personal Data</Text>
        <Text style={styles.text}>
          The Company may use Personal Data for the following purposes:
        </Text>
        <Text style={styles.listItem}>
          •{' '}
          <Text style={styles.textBold}>
            To provide and maintain our Service,
          </Text>{' '}
          including to monitor the usage of our Service.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>To manage Your Account:</Text> to
          manage Your registration as a user of the Service. ThePersonal Data
          You provide can give You access to different functionalities of the
          Service that are available to You as a registered user.
        </Text>
        <Text style={styles.listItem}>
          •{' '}
          <Text style={styles.textBold}>
            For the performance of a contract:
          </Text>{' '}
          the development, compliance and undertaking of the purchase contract
          for the products, items or services You have purchased or of any other
          contract with Us through the Service.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>To contact You:</Text> To contact You
          by email, telephone calls, SMS, or other equivalent forms of
          electronic communication, such as a mobile application's push
          notificationsregarding updates or informative communications related
          to the functionalities, products or contracted services, including the
          security updates, when necessary or reasonable for their
          implementation.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>To provide You</Text> with news,
          special offers and general information about other goods, services and
          events which we offer that are similar to those that you have already
          purchased or enquired about unless You have opted not to receive such
          information.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>To manage Your requests:</Text> To
          attend and manage Your requests to Us.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>For business transfers:</Text> We may
          use Your information to evaluate or conduct a merger, divestiture,
          restructuring, reorganization, dissolution, or other sale or transfer
          of some or all of Our assets, whether as a going concern or as part of
          bankruptcy, liquidation, or similar proceeding, in which Personal Data
          held by Us about our Service users is among the assets transferred.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>For other purposes:</Text> We may use
          Your information for other purposes, such as dataanalysis, identifying
          usage trends, determining the effectiveness of our promotional
          campaigns and to evaluate and improve our Service, products, services,
          marketing and your experience.
        </Text>

        <Text style={styles.text}>
          We may share Your personal information in the following situations:
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>With Service Providers:</Text> We may
          share Your personal information with Service Providers to monitor and
          analyze the use of our Service, to contact You.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>For business transfers:</Text> We may
          share or transfer Your personal information in connection with, or
          during negotiations of, any merger, sale of Company assets, financing,
          or acquisition of all or a portion of Our business to another company.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>With Affiliates:</Text> We may share
          Your information with Our affiliates, in which case we will require
          those affiliates to honor this Privacy Policy. Affiliates include Our
          parent company and any other subsidiaries, joint venture partners or
          other companies that We control or that are under common control with
          Us.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>With business partners:</Text> We may
          share Your information with Our business partners to offer You certain
          products, services or promotions.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>With other users:</Text> when You
          share personal information or otherwise interact in the public areas
          with other users, such information may be viewed by all users and may
          be publicly distributed outside. If You interact with other users or
          register through a Third-Party Social Media Service, Your contacts on
          the Third-Party Social Media Service may see Your name, profile,
          pictures and description of Your activity. Similarly, other users will
          be able to view descriptions of Your activity, communicate with You
          and view Your profile.
        </Text>
        <Text style={styles.listItem}>
          • <Text style={styles.textBold}>With Your consent:</Text> We may
          disclose Your personal information for any other purpose with Your
          consent.
        </Text>
        {/* Retention of Your Personal Data */}
        <Text style={styles.subheading}>Retention of Your Personal Data</Text>
        <Text style={styles.text}>
          The Company will retain Your Personal Data only for as long as is
          necessary for the purposes set out in this Privacy Policy. We will
          retain and use Your Personal Data to the extent necessary to comply
          with our legal obligations (for example, if we are required to retain
          your data to comply with applicable laws), resolve disputes, and
          enforce our legal agreements and policies.
        </Text>
        <Text style={styles.text}>
          The Company will also retain Usage Data for internal analysis
          purposes. Usage Data is generally retained for a shorter period of
          time, except when this data is used to strengthen the security or to
          improve the functionality of Our Service, or We are legally obligated
          to retain this data for longer time periods.
        </Text>
        {/* Transfer of Your Personal Data */}
        <Text style={styles.subheading}>Transfer of Your Personal Data</Text>
        <Text style={styles.text}>
          Your information, including Personal Data, is processed at the
          Company's operating offices and in any other places where the parties
          involved in the processing are located. It means that this information
          may be transferred to — and maintained on — computers located outside
          of Your state, province, country or other governmental jurisdiction
          where the data protection laws may differ than those from Your
          jurisdiction.
        </Text>
        <Text style={styles.text}>
          Your consent to this Privacy Policy followed by Your submission of
          such information represents Your agreement to that transfer.
        </Text>
        <Text style={styles.text}>
          The Company will take all steps reasonably necessary to ensure that
          Your data is treated securely and in accordance with this Privacy
          Policy and no transfer of Your Personal Data will take place to an
          organization or a country unless there are adequate controls in place
          including the security of Your data and other personal information.
        </Text>
        {/* Delete Your Personal Data */}
        <Text style={styles.subheading}>Delete Your Personal Data</Text>
        <Text style={styles.text}>
          You have the right to delete your account and request the removal of
          your personal data from our servers. You can do this through one of
          the following methods:
        </Text>

        <Text style={[styles.text, styles.textBold]}>
          1. Delete via Website
        </Text>
        <Text style={styles.listItem}>
          • Log in to your EdooSmart account on our website.
        </Text>
        <Text style={styles.listItem}>
          • Click on your avatar/profile picture in the top-right corner.
        </Text>
        <Text style={styles.listItem}>
          • Select "Remove Account" from the menu.
        </Text>
        <Text style={styles.listItem}>
          • Enter a reason for account deletion and confirm your request.
        </Text>

        <Text style={[styles.text, styles.textBold]}>
          2. Delete via Direct Link
        </Text>
        <Text style={styles.listItem}>
          • If you are already logged in, visit the account deletion page:{' '}
          <Text
            style={{color: '#588CC0'}}
            onPress={() =>
              Linking.openURL(
                'https://practice.edoosmart.com/members/cpaadmin/remove-account/',
              )
            }>
            https://practice.edoosmart.com/members/cpaadmin/remove-account/
          </Text>
        </Text>
        <Text style={styles.listItem}>
          • Enter a reason for account deletion and confirm
        </Text>

        <Text style={[styles.text, styles.textBold]}>
          3. Delete via Mobile App
        </Text>
        <Text style={styles.listItem}>• Open the EdooSmart mobile app.</Text>
        <Text style={styles.listItem}>
          • Go to Settings {'>'} Delete Account
        </Text>
        <Text style={styles.listItem}>
          • Follow the on-screen instructions to confirm your request.
        </Text>

        <Text style={[styles.text, styles.textBold]}>
          What Happens After Deletion?
        </Text>
        <Text style={styles.listItem}>
          • Your personal data and account information will be permanently
          removed from our servers within 30 days.
        </Text>
        <Text style={styles.listItem}>
          • Any purchases, subscriptions, or learning progress associated with
          your account will be lost.
        </Text>
        <Text style={styles.listItem}>
          • You will no longer be able to access your account or restore deleted
          data.
        </Text>

        <Text style={[styles.text, styles.textBold]}>Important Notes</Text>
        <Text style={styles.listItem}>
          • If you have an active subscription, please cancel it before deleting
          your account.
        </Text>
        <Text style={styles.listItem}>
          • Some legal or financial records may be retained if required by law.
        </Text>
        <Text style={styles.listItem}>
          • If you experience issues, you can contact our support team at
          info@edoosmart.com.
        </Text>

        <Text style={styles.text}>
          By proceeding with account deletion, you acknowledge that this action
          is irreversible.
        </Text>
        {/* Disclosure of Your Personal Data */}
        <Text style={styles.subheading}>Disclosure of Your Personal Data</Text>
        <Text style={styles.subheading}>Business Transactions</Text>
        <Text style={styles.text}>
          If the Company is involved in a merger, acquisition or asset sale,
          Your Personal Data may be transferred. We will provide notice before
          Your Personal Data is transferred and becomes subject to a different
          Privacy Policy.
        </Text>

        <Text style={styles.subheading}>Law enforcement</Text>
        <Text style={styles.text}>
          Under certain circumstances, the Company may be required to disclose
          Your Personal Data if required to do so by law or in response to valid
          requests by public authorities (e.g. a court or a government agency).
        </Text>

        <Text style={styles.subheading}>Other legal requirements</Text>
        <Text style={styles.text}>
          The Company may disclose Your Personal Data in the good faith belief
          that such action is necessary to:
        </Text>
        <Text style={styles.listItem}>• Comply with a legal obligation</Text>
        <Text style={styles.listItem}>
          • Protect and defend the rights or property of the Company
        </Text>
        <Text style={styles.listItem}>
          • Prevent or investigate possible wrongdoing in connection with the
          Service
        </Text>
        <Text style={styles.listItem}>
          • Protect the personal safety of Users of the Service or the public
        </Text>
        <Text style={styles.listItem}>• Protect against legal liability</Text>

        <Text style={styles.subheading}>Security of Your Personal Data</Text>
        <Text style={styles.text}>
          The security of Your Personal Data is important to Us. We implement
          industry-standard encryption (SSL/TLS) and secure storage to protect
          Your data. However, no method of transmission over the Internet or
          electronic storage is 100% secure, and while we strive to use
          commercially acceptable means to protect Your Personal Data, we cannot
          guarantee absolute security.
        </Text>
        {/* Children's Privacy */}
        <Text style={styles.heading}>Children's Privacy</Text>
        <Text style={styles.text}>
          Our Service does not address anyone under the age of 13. We do not
          knowingly collect personally identifiable information from anyone
          under the age of 13. If You are a parent or guardian and You are aware
          that Your child has provided Us with Personal Data, please contact Us.
          If We become aware that We have collected Personal Data from anyone
          under the age of 13 without verification of parental consent, We take
          steps to remove that information from Our servers.
        </Text>
        <Text style={styles.text}>
          If We need to rely on consent as a legal basis for processing Your
          information and Your country requires consent from a parent, We may
          require Your parent's consent before We collect and use that
          information.
        </Text>

        {/* Links to Other Websites */}
        <Text style={styles.heading}>Links to Other Websites</Text>
        <Text style={styles.text}>
          Our Service may contain links to other websites that are not operated
          by Us. If You click on athird party link, You will be directed to that
          third party's site. We strongly advise You to review the Privacy
          Policy of every site You visit.
        </Text>
        <Text style={styles.text}>
          We have no control over and assume no responsibility for the content,
          privacy policies or practices of any third party sites or services.
        </Text>

        {/* Changes to this Privacy Policy */}
        <Text style={styles.heading}>Changes to this Privacy Policy</Text>
        <Text style={styles.text}>
          We may update Our Privacy Policy from time to time. We will notify You
          of any changes by posting the new Privacy Policy on this page.
        </Text>
        <Text style={styles.text}>
          We will let You know via email and/or a prominent notice on Our
          Service, prior to the change becoming effective and update the "Last
          updated" date at the top of this Privacy Policy.
        </Text>
        <Text style={styles.text}>
          You are advised to review this Privacy Policy periodically for any
          changes. Changes to this Privacy Policy are effective when they are
          posted on this page.
        </Text>

        <Text style={styles.heading}>Contact Us</Text>

        <Text style={styles.text}>
          If you have any questions about this Privacy Policy, You can contact
          us:
        </Text>
        <Text style={styles.listItem}>• By email: info@edoosmart.com</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 8,
    color: '#588CC0',
  },
  subtitle: {
    fontSize: 12,
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '500',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 16,
    color: '#588CC0',
  },
  subheading: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
    color: '#588CC0',
  },
  text: {
    marginTop: 8,
    lineHeight: 20,
    color: Colors.black,
  },
  listItem: {
    marginLeft: 10,
    marginTop: 6,
    lineHeight: 20,
    color: Colors.black,
  },
  textBold: {
    fontWeight: 'bold',
  },
});

export default PrivacyPolicy;
