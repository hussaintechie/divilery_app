import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Linking,
  StatusBar,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import {
  Phone,
  Navigation,
  CheckCircle,
  MapPin,
  ChevronLeft,
} from "lucide-react-native";

export default function DeliveryScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const parsedOrder = id ? JSON.parse(id as string ) : null;
 
const orderData = id ? JSON.parse(id as string) : null;

if (!orderData) {
  return (
    <View className="flex-1 justify-center items-center">
      <Text>Loading...</Text>
    </View>
  );
}


  // ================= HELPERS =================
  const callClient = () =>
    Linking.openURL(`tel:${orderData.phone}`);

  const openGoogleMaps = () => {
  if (!orderData?.address) return;

  const encodedAddress = encodeURIComponent(orderData.address);

  const url = Platform.select({
    ios: `http://maps.apple.com/?q=${encodedAddress}`,
    android: `google.navigation:q=${encodedAddress}`,
  });

  Linking.openURL(url as string).catch(err =>
    console.error("Failed to open map", err)
  );
};

  const handleComplete = () => {
    router.push("/otp");
  };

  // ================= UI =================
  return (
  <View className="flex-1 bg-slate-100">

    {/* HEADER */}
    <View className="bg-white px-5 pt-12 pb-4 shadow-sm flex-row items-center justify-between">
      <TouchableOpacity
        onPress={() => router.back()}
        className="w-10 h-10 bg-gray-100 rounded-full items-center justify-center"
      >
        <ChevronLeft size={22} />
      </TouchableOpacity>

      <Text className="text-lg font-bold">Delivery Details</Text>

      <View className="w-10" />
    </View>

    {/* CONTENT */}
    <View className="flex-1 px-5 pt-6">

      {/* ORDER CARD */}
      <View className="bg-white rounded-2xl p-5 shadow-sm mb-5">
        <Text className="text-xs text-gray-400 font-semibold">
          ORDER ID
        </Text>
        <Text className="text-2xl font-bold mt-1">
          #{orderData.order_code}
        </Text>

        <View className="mt-4 flex-row items-center justify-between">
          <Text className="text-gray-500">Status</Text>
          <Text className="text-emerald-600 font-semibold">
            Ready for Delivery
          </Text>
        </View>
      </View>

      {/* CUSTOMER CARD */}
      <View className="bg-white rounded-2xl p-5 shadow-sm mb-5">
        <Text className="text-sm text-gray-400 mb-3">
          CUSTOMER DETAILS
        </Text>

        <View className="flex-row items-center mb-4">
          <View className="w-12 h-12 bg-emerald-100 rounded-full items-center justify-center mr-4">
            <MapPin size={22} color="#059669" />
          </View>

          <View className="flex-1">
            <Text className="text-lg font-semibold">
              {orderData.customer_name}
            </Text>
            <Text className="text-gray-500 mt-1">
              {orderData.address}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          onPress={callClient}
          className="flex-row items-center justify-center bg-gray-100 py-3 rounded-xl"
        >
          <Phone size={18} color="#059669" />
          <Text className="ml-2 font-semibold text-gray-700">
            Call Customer
          </Text>
        </TouchableOpacity>
      </View>

      {/* ACTIONS */}
      <View className="bg-white rounded-2xl p-5 shadow-sm">
        <TouchableOpacity
          onPress={openGoogleMaps}
          className="bg-blue-600 py-4 rounded-xl flex-row justify-center items-center mb-4"
        >
          <Navigation color="white" size={22} />
          <Text className="text-white font-bold ml-2">
            Navigate to Location
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={handleComplete}
          className="bg-emerald-600 py-4 rounded-xl flex-row justify-center items-center"
        >
          <CheckCircle color="white" size={22} />
          <Text className="text-white font-bold ml-2">
            Mark as Delivered
          </Text>
        </TouchableOpacity>
      </View>

    </View>
  </View>
);
}
