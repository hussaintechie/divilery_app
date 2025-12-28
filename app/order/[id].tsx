import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { MapPin, Phone, Package, ArrowRight, User, Clock, ChevronLeft } from "lucide-react-native";

export default function OrderDetails() {
  const { order } = useLocalSearchParams();
  const router = useRouter();

  if (!order) {
    return <Text>Loading...</Text>;
  }



  const parsed = JSON.parse(order as string);

  const orderData = {
    order_code: parsed.order_no,
    customer_name: parsed.customer?.name,
    phone: parsed.customer?.phone,
    address: parsed.address,
    items: parsed.itmdetails || [],
    total: parsed.billdetails?.total_amount,
  };
  const startDelivery = () => {
  router.push({
    pathname: "/delivery/[id]",
    params: {
      id: JSON.stringify(orderData),
    },
  });
};

  return (
    <View className="flex-1 bg-slate-50">
      {/* HEADER */}
      <SafeAreaView className="bg-white shadow-sm">
        <View className="px-4 py-4 flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()}>
            <ChevronLeft size={24} color="#334155" />
          </TouchableOpacity>
          <Text className="text-lg font-bold">Order Details</Text>
          <View style={{ width: 24 }} />
        </View>
      </SafeAreaView>

      <ScrollView className="px-6 pt-6 pb-32">

        {/* ORDER HEADER */}
        <View className="bg-white p-5 rounded-3xl shadow-sm mb-6">
          <Text className="text-xs uppercase text-slate-400 font-bold">Order ID</Text>
          <Text className="text-3xl font-black text-slate-800">
            {orderData.order_code}
          </Text>

          {/* <View className="mt-3 flex-row items-center">
            <Clock size={14} color="#F97316" />
            <Text className="ml-2 text-orange-600 font-semibold">
              {orderData.status}
            </Text>
          </View> */}
        </View>

        {/* CUSTOMER */}
        <Text className="text-lg font-bold mb-2">Customer</Text>
        <View className="bg-white p-5 rounded-3xl mb-6">
          <View className="flex-row items-center mb-3">
            <User size={20} color="#059669" />
            <Text className="ml-3 text-lg font-semibold">{orderData.customer_name}</Text>
          </View>

          <View className="flex-row items-start">
            <MapPin size={20} color="#64748B" />
            <Text className="ml-3 text-slate-600">{orderData.address}</Text>
          </View>
        </View>

        {/* ITEMS */}
        <Text className="text-lg font-bold mb-2">Items</Text>
        <View className="bg-white rounded-3xl shadow-sm">
          {orderData.items.map((item: any, index: number) => (
            <View key={index} className="flex-row items-center p-4 border-b border-slate-100">
              <Package size={20} color="#64748B" />
              <Text className="ml-3 flex-1">
                {item.itmname} × {item.qty}
              </Text>
            </View>
          ))}
        </View>

        {/* TOTAL */}
        <View className="mt-6 p-5 bg-white rounded-3xl">
          <Text className="text-lg font-bold">
            Total: ₹{orderData.total}
          </Text>
        </View>

      </ScrollView>

      {/* ACTION BUTTON */}
      <View className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t">
        <TouchableOpacity 
        onPress={startDelivery}
        className="bg-emerald-600 py-4 rounded-xl" >
          <Text className="text-white text-center font-bold text-lg">
            Confirm Pickup
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
