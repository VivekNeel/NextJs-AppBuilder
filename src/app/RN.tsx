"use client";

import { View } from "react-native";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import {
  PaperProvider,
  Card,
  Text,
  Button,
  DefaultTheme,
  Avatar,
} from "react-native-paper";

const theme = {
  ...DefaultTheme,
  dark: false,
};
export default function RN() {
  const LeftContent = (props: any) => <Avatar.Icon {...props} icon="folder" />;

  return (
    <PaperProvider theme={theme}>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          padding: 40,
          maxWidth: 800,
        }}
      >
        <Text style={{ fontSize: 24, marginBottom: 20 }}>
          Hello from React Native!
        </Text>
        <Card>
        <Card.Cover source={{ uri: "https://picsum.photos/700" }} />
       
          <Card.Title
            title="Card Title"
            subtitle="Card Subtitle"
            left={LeftContent}
          />
         
          <Card.Content>
            <Text>Card content</Text>
          </Card.Content>
          <Card.Actions>
            <Button>Cancel</Button>
            <Button>Ok</Button>
          </Card.Actions>
        </Card>
      </View>
    </PaperProvider>
  );
}
