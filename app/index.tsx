import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  KeyboardAvoidingView, 
  Platform, 
  StatusBar,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
// Assuming you are using Expo, these icons are built-in. 
// If not, you can remove the Icon component or install @expo/vector-icons
import { Feather } from '@expo/vector-icons'; 

export default function LoginScreen() {
  const [mobile, setMobile] = useState('');
  const router = useRouter();

  const handleLogin = () => {
    if (mobile.length === 10) {
      router.replace('./dashboard');
    } else {
      Alert.alert('Invalid Number', 'Please enter a valid 10-digit mobile number.');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAFC" />
      
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1 px-8 justify-center"
      >
        
        {/* --- Header Section --- */}
        <View className="items-center mb-12">
          {/* Optional: You can place a real Logo Image here if you have one */}
          <View className="w-20 h-20 bg-emerald-100 rounded-full items-center justify-center mb-4">
             <Feather name="box" size={32} color="#059669" />
          </View>

          <Text className="text-4xl font-extrabold text-slate-800 tracking-tight">
            SBS
          </Text>
          <View className="bg-emerald-100 px-3 py-1 rounded-full mt-2">
            <Text className="text-emerald-700 text-xs font-bold uppercase tracking-widest">
              Partner App
            </Text>
          </View>
          <Text className="text-slate-400 text-base mt-4 text-center">
            Log in to start managing deliveries
          </Text>
        </View>

        {/* --- Form Section --- */}
        <View className="space-y-6">
          
          <View>
            <Text className="text-slate-700 font-semibold mb-2 ml-1">Mobile Number</Text>
            <View className="flex-row items-center bg-white border border-slate-200 rounded-2xl px-4 py-4 shadow-sm focus:border-emerald-500">
              <Feather name="smartphone" size={20} color="#94A3B8" style={{ marginRight: 10 }} />
              <TextInput
                className="flex-1 text-lg text-slate-800 font-medium"
                placeholder="95002 00537"
                placeholderTextColor="#CBD5E1"
                keyboardType="numeric"
                maxLength={10}
                value={mobile}
                onChangeText={setMobile}
                cursorColor="#059669"
              />
            </View>
          </View>

          <TouchableOpacity 
            onPress={handleLogin}
            activeOpacity={0.8}
            className="bg-emerald-600 py-4 rounded-2xl shadow-lg shadow-emerald-200 mt-2 items-center flex-row justify-center space-x-2"
          >
            <Text className="text-white font-bold text-lg">Continue</Text>
            <Feather name="arrow-right" size={20} color="white" />
          </TouchableOpacity>

        </View>

        {/* --- Footer / Help --- */}
        <View className="mt-12 items-center">
          <Text className="text-slate-400 text-sm">
            Having trouble? <Text className="text-emerald-600 font-semibold">Contact Support</Text>
          </Text>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}