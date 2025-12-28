import React, { useState,useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import {
  Search,
  LogOut,
  ChevronRight,
  Check,
} from 'lucide-react-native';
import { getOrderById,getDriversAPI } from "../src/api/deliveryApi";

export default function Dashboard() {
  const router = useRouter();
  const [manualId, setManualId] = useState('');
  const [scannedData, setScannedData] = useState(null);
  const [driverName, setDriverName] = useState("");

useEffect(() => {
  const fetchDriver = async () => {
    try {
      const res = await getDriversAPI();
      if (res.data.status === 1) {
        setDriverName(res.data.data[0].full_name);
      }
    } catch (error) {
      console.log("Driver fetch error", error);
    }
  };

  fetchDriver();
}, []);

  const handleManualSubmit = async () => {
    try {
      const res = await getOrderById(manualId);
      if (res.data.status === 1) {
        setScannedData(manualId);
      } else {
        alert("Invalid Order ID");
      }
    } catch {
      alert("Order not found");
    }
  };

  const handleOpenOrder = async () => {
    const res = await getOrderById(scannedData);
    router.push({
      pathname: "/order/[id]",
      params: {
        id: scannedData,
        order: JSON.stringify(res.data.data),
      },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-100">
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View className="px-6 pt-5 pb-4 flex-row justify-between items-center">
        <View>
          <Text className="text-xs text-slate-400 font-semibold">WELCOME BACK</Text>
          <Text className="text-2xl font-extrabold text-slate-900">
           {driverName || "Driver"}
          </Text>
        </View>

        <TouchableOpacity className="bg-white p-3 rounded-full shadow-md">
          <LogOut size={20} color="#475569" />
        </TouchableOpacity>
      </View>

      {/* MAIN CARD */}
      <View className="flex-1 px-6 justify-center">
        <View className="bg-white rounded-[28px] p-6 shadow-xl border border-slate-100">

          {scannedData ? (
            <>
              <View className="items-center mb-6">
                <View className="bg-emerald-500/10 p-5 rounded-full mb-3">
                  <Check size={42} color="#10B981" />
                </View>
                <Text className="text-lg font-bold text-slate-800">
                  Order Found
                </Text>
                <Text className="text-slate-400 text-sm mt-1">
                  Order ID
                </Text>
                <Text className="text-3xl font-black text-slate-900 mt-1">
                  {scannedData}
                </Text>
              </View>

              <TouchableOpacity
                onPress={handleOpenOrder}
                className="bg-slate-900 py-4 rounded-xl flex-row justify-center items-center shadow-lg"
              >
                <Text className="text-white font-bold text-lg mr-2">
                  View Order
                </Text>
                <ChevronRight color="white" />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => setScannedData(null)}
                className="mt-4"
              >
                <Text className="text-center text-slate-400 font-medium">
                  Search Another Order
                </Text>
              </TouchableOpacity>
            </>
          ) : (
            <>
              <Text className="text-center text-slate-500 font-semibold mb-6">
                Enter Order ID to continue
              </Text>

              <View className="flex-row items-center bg-slate-100 rounded-2xl px-4 py-3">
                <Search size={22} color="#94A3B8" />
                <TextInput
                  className="flex-1 ml-3 text-lg text-slate-800"
                  placeholder="Enter Order ID"
                  placeholderTextColor="#94A3B8"
                  value={manualId}
                  onChangeText={setManualId}
                />
                {manualId.length > 0 && (
                  <TouchableOpacity
                    onPress={handleManualSubmit}
                    className="bg-emerald-600 p-3 rounded-xl ml-2"
                  >
                    <ChevronRight color="white" size={22} />
                  </TouchableOpacity>
                )}
              </View>
            </>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}
