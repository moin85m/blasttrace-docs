// Sample React Native Mobile Screen (Dummy Demo App)
import React from "react";
import { View, Text } from "react-native";

export function WalletScreen({ user }: { user: { balance: number } }) {
  fetch("/api/v1/user");
  return <View><Text>{user.balance}</Text></View>;
}
