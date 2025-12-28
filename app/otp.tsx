import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  TouchableWithoutFeedback, 
  Keyboard, 
  Linking,
  StatusBar
} from 'react-native';
import { useRouter } from 'expo-router';
import { CheckCircle, X, MapPin, Home, ArrowRight, ShieldCheck } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function OtpVerify() {
  const router = useRouter();
  const [otp, setOtp] = useState('');
  const [isVerified, setIsVerified] = useState(false); // Controls the Success View

  // 🏪 SHOP LOCATION (Base)
  const SHOP_LAT = 13.0827; 
  const SHOP_LNG = 80.2707; 

  const handleVerify = () => {
    Keyboard.dismiss();
    if (otp === '1234') {
      // Switch to Success View instead of Alert
      setIsVerified(true);
    } else {
      // Shake animation could go here
      alert('Wrong OTP. Please ask customer for the code.');
    }
  };

  const navigateToShop = () => {
    const url = `google.navigation:q=${SHOP_LAT},${SHOP_LNG}`;
    Linking.openURL(url);
    // After opening maps, reset app
    setTimeout(() => {
        router.dismissAll();
        router.replace('/dashboard');
    }, 1000);
  };

  const goToDashboard = () => {
    router.dismissAll();
    router.replace('/dashboard');
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <View className="flex-1 bg-slate-50">
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
        
        {/* ==========================================
            STATE 1: SUCCESS / JOB COMPLETE VIEW
           ========================================== */}
        {isVerified ? (
          <SafeAreaView className="flex-1 justify-center items-center px-6 bg-emerald-600">
            
            <View className="bg-white p-8 rounded-[32px] w-full items-center shadow-2xl">
              <View className="bg-emerald-100 p-6 rounded-full mb-6">
                <CheckCircle size={64} color="#059669" fill="#059669" stroke="white" />
              </View>
              
              <Text className="text-3xl font-black text-slate-900 text-center mb-2">
                Delivered!
              </Text>
              <Text className="text-slate-500 text-center mb-8">
                Great job, Vinod. Order #8821 has been successfully completed.
              </Text>

              {/* ACTION: NAVIGATE TO SHOP */}
              <TouchableOpacity 
                onPress={navigateToShop}
                className="w-full bg-blue-600 py-4 rounded-2xl flex-row justify-center items-center shadow-lg shadow-blue-200 mb-4"
              >
                <MapPin color="white" size={24} className="mr-2" />
                <Text className="text-white font-bold text-lg">Navigate to Shop</Text>
              </TouchableOpacity>

              {/* ACTION: DASHBOARD */}
              <TouchableOpacity 
                onPress={goToDashboard}
                className="w-full bg-slate-100 py-4 rounded-2xl flex-row justify-center items-center"
              >
                <Home color="#475569" size={24} className="mr-2" />
                <Text className="text-slate-700 font-bold text-lg">Back to Dashboard</Text>
              </TouchableOpacity>
            </View>

          </SafeAreaView>
        ) : (
        
        /* ==========================================
            STATE 2: OTP INPUT FORM
           ========================================== */
          <KeyboardAvoidingView 
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1 justify-center px-6"
          >
            {/* Close Button */}
            <TouchableOpacity 
              onPress={() => router.back()} 
              className="absolute top-12 right-6 z-10 bg-white p-2 rounded-full shadow-sm"
            >
              <X size={24} color="#64748B" />
            </TouchableOpacity>

            <View className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200">
                <View className="items-center mb-8">
                    <View className="bg-emerald-50 p-4 rounded-2xl mb-4">
                        <ShieldCheck size={40} color="#059669" />
                    </View>
                    <Text className="text-2xl font-bold text-slate-800">Verify Customer</Text>
                    <Text className="text-slate-400 text-center mt-2 px-4">
                        Ask the customer for the 4-digit PIN to complete this order.
                    </Text>
                </View>

                {/* Styled Input */}
                <View className="mb-8">
                    <Text className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-2 ml-1">
                        Enter PIN
                    </Text>
                    <TextInput
                        className="bg-slate-50 border border-slate-200 rounded-2xl py-4 text-center text-4xl font-black text-slate-800 tracking-[10px]"
                        placeholder="----"
                        placeholderTextColor="#CBD5E1"
                        keyboardType="number-pad"
                        maxLength={4}
                        value={otp}
                        onChangeText={setOtp}
                        autoFocus={true}
                        selectionColor="#059669"
                    />
                </View>

                <TouchableOpacity 
                    onPress={handleVerify}
                    className={`w-full py-4 rounded-2xl flex-row justify-center items-center shadow-lg ${
                        otp.length === 4 ? 'bg-emerald-600 shadow-emerald-200' : 'bg-slate-200 shadow-none'
                    }`}
                    disabled={otp.length !== 4}
                >
                    <Text className={`font-bold text-lg mr-2 ${otp.length === 4 ? 'text-white' : 'text-slate-400'}`}>
                        Complete Delivery
                    </Text>
                    {otp.length === 4 && <ArrowRight color="white" size={20} />}
                </TouchableOpacity>
            </View>

            {/* Helper Text */}
            <View className="items-center mt-8">
                <Text className="text-slate-400 text-sm">Can't find the code?</Text>
                <TouchableOpacity className="mt-1">
                    <Text className="text-emerald-600 font-bold">Resend to Customer</Text>
                </TouchableOpacity>
            </View>

          </KeyboardAvoidingView>
        )}
      </View>
    </TouchableWithoutFeedback>
  );
}