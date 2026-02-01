// app/job/[id].tsx
import React from 'react';
import { View, Text, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { jobs } from '../../data/jobs';

export default function JobDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const job = jobs.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 items-center justify-center">
          <Text className="text-lg text-gray-500">❌ ไม่พบข้อมูลงาน</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER WITH BACK BUTTON */}
        <LinearGradient
          colors={['#6366f1', '#8b5cf6', '#d946ef']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingHorizontal: 20,
            paddingTop: 16,
            paddingBottom: 40,
          }}
        >
          <TouchableOpacity 
            onPress={() => router.back()}
            className="mb-6 w-10 h-10 rounded-full bg-white/20 items-start justify-start"
          >
            <Text className="text-white text-xl">←</Text>
          </TouchableOpacity>

          <Text className="text-3xl font-bold text-white mb-3 leading-tight">
            {job.title}
          </Text>
          
          <View className="flex-row items-center mb-3">
            <Text className="text-white text-lg">🏢 {job.company}</Text>
          </View>

          <View className="flex-row flex-wrap gap-2">
            <View className="bg-white/25 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <Text className="text-sm font-semibold text-white">
                📍 {job.location}
              </Text>
            </View>
            <View className="bg-white/25 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30">
              <Text className="text-sm font-semibold text-white">
                ⏰ {job.type}
              </Text>
            </View>
          </View>
        </LinearGradient>

        {/* CONTENT */}
        <View className="px-5 -mt-6">
          {/* SALARY CARD */}
          <View className="mb-5 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-sm text-gray-500 mb-1">💰 เงินเดือน</Text>
                <Text className="text-2xl font-bold text-gray-900">
                  {job.salary}
                </Text>
              </View>
              <View className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 items-center justify-center">
                <Text className="text-3xl">💵</Text>
              </View>
            </View>
          </View>

          {/* DESCRIPTION CARD */}
          <View className="mb-5 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <View className="flex-row items-center mb-4">
              <View className="w-10 h-10 rounded-full bg-indigo-100 items-center justify-center mr-3">
                <Text className="text-xl">📝</Text>
              </View>
              <Text className="text-xl font-bold text-gray-900">
                รายละเอียดงาน
              </Text>
            </View>
            <Text className="text-base text-gray-700 leading-7">
              {job.description}
            </Text>
          </View>

          {/* REQUIREMENTS CARD */}
          <View className="mb-8 rounded-2xl bg-white p-6 shadow-sm border border-gray-100">
            <View className="flex-row items-center mb-5">
              <View className="w-10 h-10 rounded-full bg-purple-100 items-center justify-center mr-3">
                <Text className="text-xl">✅</Text>
              </View>
              <Text className="text-xl font-bold text-gray-900">
                คุณสมบัติที่ต้องการ
              </Text>
            </View>

            {job.requirements.map((req, index) => (
              <View
                key={index}
                className="mb-3 flex-row items-start"
              >
                <View className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 items-center justify-center mr-3 mt-0.5">
                  <Text className="text-white text-xs font-bold">{index + 1}</Text>
                </View>
                <Text className="flex-1 text-base text-gray-700 leading-6">
                  {req}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* APPLY BUTTON */}
        <View className="px-5 pb-8">
          <TouchableOpacity>
            <LinearGradient
              colors={['#6366f1', '#8b5cf6']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={{
                paddingVertical: 18,
                borderRadius: 16,
                alignItems: 'center',
                shadowColor: '#6366f1',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 8,
                elevation: 8,
              }}
            >
              <Text className="text-white text-lg font-bold">
                สมัครงานตำแหน่งนี้
              </Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}