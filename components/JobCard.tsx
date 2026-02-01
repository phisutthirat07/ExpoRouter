import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

const JobCard = ({ job, onPress }: any) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      className="mb-4 rounded-2xl bg-white p-5 shadow-md"
    >
      {/* Top accent */}
      <View className="absolute left-0 top-0 h-full w-1 rounded-l-2xl bg-gradient-to-b from-purple-500 to-pink-500" />

      {/* Header */}
      <View className="mb-3 pl-2">
        <Text className="text-xl font-extrabold text-gray-900">
          {job.title}
        </Text>
        <Text className="mt-1 text-sm font-medium text-indigo-500">
          {job.company}
        </Text>
      </View>

      {/* Tags */}
      <View className="mb-4 flex-row flex-wrap gap-2 pl-2">
        <View className="rounded-full bg-sky-100 px-3 py-1.5">
          <Text className="text-xs font-semibold text-sky-700">
            📍 {job.location}
          </Text>
        </View>

        <View className="rounded-full bg-emerald-100 px-3 py-1.5">
          <Text className="text-xs font-semibold text-emerald-700">
            💼 {job.type}
          </Text>
        </View>

        <View className="rounded-full bg-violet-100 px-3 py-1.5">
          <Text className="text-xs font-semibold text-violet-700">
            🚀 New
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View className="flex-row items-center justify-between pl-2">
        <View>
          <Text className="text-xs text-gray-400">Salary</Text>
          <Text className="text-lg font-extrabold text-orange-500">
            💰 {job.salary}
          </Text>
        </View>

        <View className="rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 px-4 py-2">
          <Text className="text-xs font-semibold text-white">
            ดูรายละเอียด →
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default JobCard;
