import React from 'react';
import { View, Text, StyleSheet, Image, FlatList } from 'react-native';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';

const Dropdown = (props) => {
  const { Images, Layout } = useTheme();
  const [selectedData, setSelectedData] = React.useState({ name: '🇮🇳', countryCode: '+91' });
  const [isClicked, setIsClicked] = React.useState(false);

  const countries = [
    { name: '🇦🇫', countryCode: '+93', stdCode: '93' },
    { name: '🇦🇱', countryCode: '+355', stdCode: '355' },
    { name: '🇩🇿', countryCode: '+213', stdCode: '213' },
    { name: '🇦🇩', countryCode: '+376', stdCode: '376' },
    { name: '🇦🇴', countryCode: '+244', stdCode: '244' },
    { name: '🇦🇬', countryCode: '+1-268', stdCode: '268' },
    { name: '🇦🇷', countryCode: '+54', stdCode: '54' },
    { name: '🇦🇲', countryCode: '+374', stdCode: '374' },
    { name: '🇦🇺', countryCode: '+61', stdCode: '61' },
    { name: '🇦🇹', countryCode: '+43', stdCode: '43' },
    { name: '🇦🇿', countryCode: '+994', stdCode: '994' },
    { name: '🇧🇸', countryCode: '+1-242', stdCode: '242' },
    { name: '🇧🇭', countryCode: '+973', stdCode: '973' },
    { name: '🇧🇩', countryCode: '+880', stdCode: '880' },
    { name: '🇧🇧', countryCode: '+1-246', stdCode: '246' },
    { name: '🇧🇾', countryCode: '+375', stdCode: '375' },
    { name: '🇧🇪', countryCode: '+32', stdCode: '32' },
    { name: '🇧🇿', countryCode: '+501', stdCode: '501' },
    { name: '🇧🇯', countryCode: '+229', stdCode: '229' },
    { name: '🇧🇹', countryCode: '+975', stdCode: '975' },
    { name: '🇧🇴', countryCode: '+591', stdCode: '591' },
    { name: '🇧🇦', countryCode: '+387', stdCode: '387' },
    { name: '🇧🇼', countryCode: '+267', stdCode: '267' },
    { name: '🇧🇷', countryCode: '+55', stdCode: '55' },
    { name: '🇧🇳', countryCode: '+673', stdCode: '673' },
    { name: '🇧🇬', countryCode: '+359', stdCode: '359' },
    { name: '🇧🇫', countryCode: '+226', stdCode: '226' },
    { name: '🇧🇮', countryCode: '+257', stdCode: '257' },
    { name: '🇰🇭', countryCode: '+855', stdCode: '855' },
    { name: '🇨🇲', countryCode: '+237', stdCode: '237' },
    { name: '🇨🇦', countryCode: '+1', stdCode: '1' },
    { name: '🇨🇻', countryCode: '+238', stdCode: '238' },
    { name: '🇨🇫', countryCode: '+236', stdCode: '236' },
    { name: '🇹🇩', countryCode: '+235', stdCode: '235' },
    { name: '🇨🇱', countryCode: '+56', stdCode: '56' },
    { name: '🇨🇳', countryCode: '+86', stdCode: '86' },
    { name: '🇨🇴', countryCode: '+57', stdCode: '57' },
    { name: '🇰🇲', countryCode: '+269', stdCode: '269' },
    { name: '🇨🇬', countryCode: '+242', stdCode: '242' },
    { name: '🇨🇷', countryCode: '+506', stdCode: '506' },
    { name: '🇭🇷', countryCode: '+385', stdCode: '385' },
    { name: '🇨🇺', countryCode: '+53', stdCode: '53' },
    { name: '🇨🇾', countryCode: '+357', stdCode: '357' },
    { name: '🇨🇿', countryCode: '+420', stdCode: '420' },
    { name: '🇩🇰', countryCode: '+45', stdCode: '45' },
    { name: '🇩🇯', countryCode: '+253', stdCode: '253' },
    { name: '🇩🇲', countryCode: '+1-767', stdCode: '767' },
    { name: '🇩🇴', countryCode: '+1-809, +1-829, +1-849', stdCode: '809, 829, 849' },
    { name: '🇹🇱', countryCode: '+670', stdCode: '670' },
    { name: '🇪🇨', countryCode: '+593', stdCode: '593' },
    { name: '🇪🇬', countryCode: '+20', stdCode: '20' },
    { name: '🇸🇻', countryCode: '+503', stdCode: '503' },
    { name: '🇬🇶', countryCode: '+240', stdCode: '240' },
    { name: '🇪🇷', countryCode: '+291', stdCode: '291' },
    { name: '🇪🇪', countryCode: '+372', stdCode: '372' },
    { name: '🇸🇿', countryCode: '+268', stdCode: '268' },
    { name: '🇪🇹', countryCode: '+251', stdCode: '251' },
    { name: '🇫🇯', countryCode: '+679', stdCode: '679' },
    { name: '🇫🇮', countryCode: '+358', stdCode: '358' },
    { name: '🇫🇷', countryCode: '+33', stdCode: '33' },
    { name: '🇬🇦', countryCode: '+241', stdCode: '241' },
    { name: '🇬🇲', countryCode: '+220', stdCode: '220' },
    { name: '🇬🇪', countryCode: '+995', stdCode: '995' },
    { name: '🇩🇪', countryCode: '+49', stdCode: '49' },
    { name: '🇬🇭', countryCode: '+233', stdCode: '233' },
    { name: '🇬🇷', countryCode: '+30', stdCode: '30' },
    { name: '🇬🇩', countryCode: '+1-473', stdCode: '473' },
    { name: '🇬🇹', countryCode: '+502', stdCode: '502' },
    { name: '🇬🇳', countryCode: '+224', stdCode: '224' },
    { name: '🇬🇼', countryCode: '+245', stdCode: '245' },
    { name: '🇬🇾', countryCode: '+592', stdCode: '592' },
    { name: '🇭🇹', countryCode: '+509', stdCode: '509' },
    { name: '🇭🇳', countryCode: '+504', stdCode: '504' },
    { name: '🇭🇺', countryCode: '+36', stdCode: '36' },
    { name: '🇮🇸', countryCode: '+354', stdCode: '354' },
    { name: '🇮🇳', countryCode: '+91', stdCode: '91' },
    { name: '🇮🇩', countryCode: '+62', stdCode: '62' },
    { name: '🇮🇷', countryCode: '+98', stdCode: '98' },
    { name: '🇮🇶', countryCode: '+964', stdCode: '964' },
    { name: '🇮🇪', countryCode: '+353', stdCode: '353' },
    { name: '🇮🇱', countryCode: '+972', stdCode: '972' },
    { name: '🇮🇹', countryCode: '+39', stdCode: '39' },
    { name: '🇯🇲', countryCode: '+1-876', stdCode: '876' },
    { name: '🇯🇵', countryCode: '+81', stdCode: '81' },
    { name: '🇯🇴', countryCode: '+962', stdCode: '962' },
    { name: '🇰🇿', countryCode: '+7', stdCode: '7' },
    { name: '🇰🇪', countryCode: '+254', stdCode: '254' },
    { name: '🇰🇮', countryCode: '+686', stdCode: '686' },
    { name: '🇰🇵', countryCode: '+850', stdCode: '850' },
    { name: '🇰🇷', countryCode: '+82', stdCode: '82' },
    { name: '🇽🇰', countryCode: '+383', stdCode: '383' },
    { name: '🇰🇼', countryCode: '+965', stdCode: '965' },
    { name: '🇰🇬', countryCode: '+996', stdCode: '996' },
    { name: '🇱🇦', countryCode: '+856', stdCode: '856' },
    { name: '🇱🇻', countryCode: '+371', stdCode: '371' },
    { name: '🇱🇧', countryCode: '+961', stdCode: '961' },
    { name: '🇱🇸', countryCode: '+266', stdCode: '266' },
    { name: '🇱🇷', countryCode: '+231', stdCode: '231' },
    { name: '🇱🇾', countryCode: '+218', stdCode: '218' },
    { name: '🇱🇮', countryCode: '+423', stdCode: '423' },
    { name: '🇱🇹', countryCode: '+370', stdCode: '370' },
    { name: '🇱🇺', countryCode: '+352', stdCode: '352' },
    { name: '🇲🇬', countryCode: '+261', stdCode: '261' },
    { name: '🇲🇼', countryCode: '+265', stdCode: '265' },
    { name: '🇲🇾', countryCode: '+60', stdCode: '60' },
    { name: '🇲🇻', countryCode: '+960', stdCode: '960' },
    { name: '🇲🇱', countryCode: '+223', stdCode: '223' },
    { name: '🇲🇹', countryCode: '+356', stdCode: '356' },
    { name: '🇲🇭', countryCode: '+692', stdCode: '692' },
    { name: '🇲🇷', countryCode: '+222', stdCode: '222' },
    { name: '🇲🇺', countryCode: '+230', stdCode: '230' },
    { name: '🇲🇽', countryCode: '+52', stdCode: '52' },
    { name: '🇫🇲', countryCode: '+691', stdCode: '691' },
    { name: '🇲🇩', countryCode: '+373', stdCode: '373' },
    { name: '🇲🇩', countryCode: '+377', stdCode: '377' },
    { name: '🇲🇳', countryCode: '+976', stdCode: '976' },
    { name: '🇲🇪', countryCode: '+382', stdCode: '382' },
    { name: '🇲🇦', countryCode: '+212', stdCode: '212' },
    { name: '🇲🇿', countryCode: '+258', stdCode: '258' },
    { name: '🇲🇲', countryCode: '+95', stdCode: '95' },
    { name: '🇳🇦', countryCode: '+264', stdCode: '264' },
    { name: '🇳🇷', countryCode: '+674', stdCode: '674' },
    { name: '🇳🇵', countryCode: '+977', stdCode: '977' },
    { name: '🇳🇱', countryCode: '+31', stdCode: '31' },
    { name: '🇳🇿', countryCode: '+64', stdCode: '64' },
    { name: '🇳🇮', countryCode: '+505', stdCode: '505' },
    { name: '🇳🇪', countryCode: '+227', stdCode: '227' },
    { name: '🇳🇬', countryCode: '+234', stdCode: '234' },
    { name: '🇲🇰', countryCode: '+389', stdCode: '389' },
    { name: '🇳🇴', countryCode: '+47', stdCode: '47' },
    { name: '🇴🇲', countryCode: '+968', stdCode: '968' },
    { name: '🇵🇰', countryCode: '+92', stdCode: '92' },
    { name: '🇵🇼', countryCode: '+680', stdCode: '680' },
    { name: '🇵🇦', countryCode: '+507', stdCode: '507' },
    { name: '🇵🇬', countryCode: '+675', stdCode: '675' },
    { name: '🇵🇾', countryCode: '+595', stdCode: '595' },
    { name: '🇵🇪', countryCode: '+51', stdCode: '51' },
    { name: '🇵🇭', countryCode: '+63', stdCode: '63' },
    { name: '🇵🇱', countryCode: '+48', stdCode: '48' },
    { name: '🇵🇹', countryCode: '+351', stdCode: '351' },
    { name: '🇶🇦', countryCode: '+974', stdCode: '974' },
    { name: '🇷🇴', countryCode: '+40', stdCode: '40' },
    { name: '🇷🇺', countryCode: '+7', stdCode: '7' },
    { name: '🇷🇼', countryCode: '+250', stdCode: '250' },
    { name: '🇰🇳', countryCode: '+1-869', stdCode: '869' },
    { name: '🇱🇨', countryCode: '+1-758', stdCode: '758' },
    { name: '🇻🇨', countryCode: '+1-784', stdCode: '784' },
    { name: '🇼🇸', countryCode: '+685', stdCode: '685' },
    { name: '🇸🇲', countryCode: '+378', stdCode: '378' },
    { name: '🇸🇹', countryCode: '+239', stdCode: '239' },
    { name: '🇸🇦', countryCode: '+966', stdCode: '966' },
    { name: '🇸🇳', countryCode: '+221', stdCode: '221' },
    { name: '🇷🇸', countryCode: '+381', stdCode: '381' },
    { name: '🇸🇨', countryCode: '+248', stdCode: '248' },
    { name: '🇸🇱', countryCode: '+232', stdCode: '232' },
    { name: '🇸🇬', countryCode: '+65', stdCode: '65' },
    { name: '🇸🇰', countryCode: '+421', stdCode: '421' },
    { name: '🇸🇮', countryCode: '+386', stdCode: '386' },
    { name: '🇸🇧', countryCode: '+677', stdCode: '677' },
    { name: '🇸🇴', countryCode: '+252', stdCode: '252' },
    { name: '🇿🇦', countryCode: '+27', stdCode: '27' },
    { name: '🇸🇸', countryCode: '+211', stdCode: '211' },
    { name: '🇪🇸', countryCode: '+34', stdCode: '34' },
    { name: '🇱🇰', countryCode: '+94', stdCode: '94' },
    { name: '🇸🇩', countryCode: '+249', stdCode: '249' },
    { name: '🇸🇷', countryCode: '+597', stdCode: '597' },
    { name: '🇸🇪', countryCode: '+46', stdCode: '46' },
    { name: '🇨🇭', countryCode: '+41', stdCode: '41' },
    { name: '🇸🇾', countryCode: '+963', stdCode: '963' },
    { name: '🇹🇼', countryCode: '+886', stdCode: '886' },
    { name: '🇹🇯', countryCode: '+992', stdCode: '992' },
    { name: '🇹🇿', countryCode: '+255', stdCode: '255' },
    { name: '🇹🇭', countryCode: '+66', stdCode: '66' },
    { name: '🇹🇬', countryCode: '+228', stdCode: '228' },
    { name: '🇹🇴', countryCode: '+676', stdCode: '676' },
    { name: '🇹🇹', countryCode: '+1-868', stdCode: '868' },
    { name: '🇹🇳', countryCode: '+216', stdCode: '216' },
    { name: '🇹🇷', countryCode: '+90', stdCode: '90' },
    { name: '🇹🇲', countryCode: '+993', stdCode: '993' },
    { name: '🇹🇻', countryCode: '+688', stdCode: '688' },
    { name: '🇺🇬', countryCode: '+256', stdCode: '256' },
    { name: '🇺🇦', countryCode: '+380', stdCode: '380' },
    { name: '🇦🇪', countryCode: '+971', stdCode: '971' },
    { name: '🇬🇧', countryCode: '+44', stdCode: '44' },
    { name: '🇺🇸', countryCode: '+1', stdCode: '1' },
    { name: '🇺🇾', countryCode: '+598', stdCode: '598' },
    { name: '🇺🇿', countryCode: '+998', stdCode: '998' },
    { name: '🇻🇺', countryCode: '+678', stdCode: '678' },
    { name: '🇻🇦', countryCode: '+379', stdCode: '379' },
    { name: '🇻🇪', countryCode: '+58', stdCode: '58' },
    { name: '🇻🇳', countryCode: '+84', stdCode: '84' },
    { name: '🇾🇪', countryCode: '+967', stdCode: '967' },
    { name: '🇿🇲', countryCode: '+260', stdCode: '260' },
    { name: '🇿🇼', countryCode: '+263', stdCode: '263' },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.dropdownmainview}>
        <View>
          <TouchableOpacity
            style={[styles.dropdown, isClicked ? styles.bottomradius : null]}
            onPress={() => {
              setIsClicked(!isClicked);
            }}
          >
            <Text style={{ color: 'white', fontSize: 16 }}>
              {selectedData.name} {selectedData.countryCode}
            </Text>
            <Image
              style={styles.image1}
              source={Images.loginScreenImage.dropdown}
              resizeMode={'contain'}
            />
          </TouchableOpacity>
          <View>
            {isClicked ? (
              <View style={styles.dropdownarea}>
                <FlatList
                  data={countries}
                  renderItem={({ item }) => {
                    return (
                      <TouchableOpacity
                        style={styles.userDataList}
                        onPress={() => {
                          setSelectedData({ name: item.name, countryCode: item.countryCode });
                          setIsClicked(false);
                        }}
                      >
                        <Text>{item.name}</Text>
                        <Text>{item.countryCode}</Text>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            ) : null}
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBackgroundColor,
  },
  dropdown: {
    height: 48,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: '10%',
    paddingLeft: '10%',
  },
  dropdownarea: {
    width: '100%',
    height: 150,
    borderWidth: 1,
    borderColor: '#69788C',
    zIndex: 5,
    position: 'absolute',
    backgroundColor: '#fff',
  },
  userDataList: {
    width: '90%',
    height: 50,
    borderBottomWidth: 1,
    borderBottomColor: '#8e8e8e',
    alignSelf: 'center',
    justifyContent: 'center',
  },
  bottomradius: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
  },
  item: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Poppins-Medium',
    fontStyle: 'normal',
    lineHeight: 24,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#69788C',
    borderRadius: 3,
    color: '#3A3A3A',
    margin: 5,
    padding: '5',
    width: 40,
    height: 40,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  number: {
    fontSize: 16,
    fontWeight: '700',
    fontFamily: 'Poppins-Medium',
    fontStyle: 'normal',
    lineHeight: 24,
    color: '#3A3A3A',
    margin: 5,
    padding: '5',
    width: 40,
    height: 40,
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  optionText: {
    position: 'absolute',
    left: 0,
    right: '8%',
  },
  image1: {
    width: 15,
    height: 10,
    marginLeft: '4%',
    // marginTop: '20%'
  },
});

export default Dropdown;
