import { StyleSheet, Text, View, Image, TextInput } from 'react-native';
import React, { useState } from 'react';
import { ScrollView, TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '../../hooks';
import { Colors } from '../../theme/Variables';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';

const ForgotPassword = () => {
  const { Layout, Images, Fonts } = useTheme();
  const navigation = useNavigation();
  const [email, setEmail] = useState('');

  const handleEmailChange = (text) => {
    setEmail(text);
  };
  const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };
  const handleGetOTP = () => {
    if (isValidEmail(email)) {
      console.log('Email:', email);
    } else {
      console.log('Invalid Email');
    }
  };

  return (
    <View style={[Layout.container]}>
      <View style={[Layout.paddingForFullScreen, { flex: 1, justifyContent: 'flex-end' }]}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={{ color: 'white' }}>Back</Text>
        </TouchableOpacity>
        <View style={{}}>
          <Image style={{ width: 171, height: 133 }} source={Images.logo} resizeMode={'contain'} />
          <View style={{ width: '50%' }}>
            <Text style={[Fonts.fontSizeRegular, Fonts.fontWeightLarge, { color: Colors.white }]}>
              Forgot password? Login through OTP
            </Text>
          </View>
          <Text
            style={[
              Fonts.fontSizeRegular,
              Fonts.fontWeightSmall,
              { color: Colors.textGray, marginTop: '2%' },
            ]}
          >
            Please enter your email address to get the one time password
          </Text>

          <View
            style={[
              Layout.display,
              Layout.row,
              Layout.alignItemsCenter,
              styles.inputField,
              { paddingHorizontal: 12, marginTop: '5%' },
            ]}
          >
            <TextInput
              // ref={emailInputRef}
              style={[
                Layout.fullWidth,
                Layout.justifyContentCenter,
                Fonts.textCenter,
                Fonts.fontSizeExtraSmall,
                {
                  color: Colors.inputFieldTextColor,
                  textAlign: 'left',
                  paddingLeft: '0%',
                  top: '.6%',
                },
              ]}
              placeholder="Email"
              placeholderTextColor="#94939B"
              value={email}
              onChangeText={handleEmailChange}
            />
          </View>
          <View style={[{ marginTop: '10%' }]}>
            <TouchableOpacity
              style={[
                styles.button,
                !isValidEmail(email) ? { backgroundColor: 'lightblue' } : null,
              ]}
              onPress={handleGetOTP}
              disabled={!isValidEmail(email)}
            >
              <View style={[Layout.row, Layout.alignItemsCenter]}>
                <Text
                  style={[
                    Fonts.fontSizeRegular,
                    Fonts.fontWeightLarge,
                    { color: Colors.homeScreenSmallBtnText },
                  ]}
                >
                  GET OTP
                </Text>
                <AntDesign name="arrowright" size={20} style={{ marginLeft: '2%', top: -1 }} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </View>
  );
};

export default ForgotPassword;

const styles = StyleSheet.create({
  inputField: {
    height: 48,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 12,
  },
  smallBtn: {
    backgroundColor: Colors.buttonBackgroundColor,
    paddingLeft: 20,
    paddingRight: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: Colors.buttonBackgroundColor,
    padding: 10,
    paddingTop: 11,
    borderRadius: 15,
    alignItems: 'center',
  },
});

// import { StyleSheet, Text, View, Image, TextInput, TouchableOpacity } from 'react-native'
// import React, { useState, useRef } from 'react' // Import useState and useRef
// import { useTheme } from '../../hooks';
// import { Colors } from '../../theme/Variables';
// import AntDesign from 'react-native-vector-icons/AntDesign';

// const ForgotPassword = () => {
//     const { Layout, Images, Fonts } = useTheme();

//     // State to manage the email input value
//     const [email, setEmail] = useState('');

//     // Function to handle changes in the email input
//     const handleEmailChange = (text) => {
//         setEmail(text);
//     };

//     // Function to check if the email is valid
//     const isValidEmail = (email) => {
//         // You can use a regular expression to validate the email format
//         // This is a simple check, and you may use a more robust validation as needed.
//         return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
//     };

//     // Function to handle the button click
//     const handleGetOTP = () => {
//         if (isValidEmail(email)) {
//             console.log('Email:', email); // Log the input field value to the console
//             // You can add your logic here to proceed with getting the OTP
//         } else {
//             console.log('Invalid Email'); // Handle the case when the email is not valid
//         }
//     };

//     return (
//         <View style={[Layout.container]}>
//             <View style={[Layout.paddingForFullScreen]}>
//                 <View style={{}}>
//                     {/* ...Your existing content... */}
//                     <View style={[Layout.display, Layout.row, Layout.alignItemsCenter, styles.inputField, { paddingHorizontal: 12, marginTop: '5%' }]}>
//                         <TextInput
//                             // ref={emailInputRef}
//                             style={[
//                                 Layout.fullWidth,
//                                 Layout.justifyContentCenter,
//                                 Fonts.textCenter,
//                                 Fonts.fontSizeExtraSmall,
//                                 {
//                                     color: Colors.inputFieldTextColor,
//                                     textAlign: 'left',
//                                     paddingLeft: '0%',
//                                     top: '.6%'
//                                 },
//                             ]}
//                             placeholder="Email"
//                             placeholderTextColor="#94939B"
//                             value={email}
//                             onChangeText={handleEmailChange}
//                         />
//                     </View>
//                     <View style={{ marginTop: '10%', marginBottom: '10%' }}>
//                         <TouchableOpacity
//                             style={[styles.button, !isValidEmail(email) ? { backgroundColor: 'lightblue' } : null]}
//                             onPress={handleGetOTP}
//                             disabled={!isValidEmail(email)}
//                         >
//                             <Text style={[Fonts.fontSizeTiny, Fonts.fontWeightLarge, { color: Colors.homeScreenSmallBtnText }]}>VERIFY</Text>
//                         </TouchableOpacity>
//                     </View>

//                 </View>
//             </View>
//         </View>
//     )
// }

// export default ForgotPassword

// const styles = StyleSheet.create({
//     inputField: {
//         height: 48,
//         borderWidth: 1,
//         borderColor: 'rgba(255, 255, 255, 0.3)',
//         borderRadius: 12,
//     },
//     smallBtn: {
//         backgroundColor: Colors.buttonBackgroundColor,
//         paddingLeft: 20,
//         paddingRight: 20,
//         alignItems: 'center',
//         justifyContent: 'center',
//     },
//     button: {
//         backgroundColor: Colors.buttonBackgroundColor,
//         padding: 10,
//         paddingTop: 11,
//         borderRadius: 15,
//         alignItems: 'center',
//     },
// });
